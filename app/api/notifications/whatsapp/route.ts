import type { SupabaseClient } from '@supabase/supabase-js'
import { createServiceClient } from '@/lib/supabase/service-client'
import { parseRequestJson, toRouteError, toRouteErrorFromUnknown } from '@/lib/api/route-error'
import { toWhatsAppLogEntry } from '@/app/api/whatsapp/mapper'
import { renderTemplate, DEFAULT_FEE_REMINDER_TEMPLATE } from '@/lib/whatsapp/templates'
import { SlidingWindowRateLimiter } from '@/lib/whatsapp/rate-limiter'
import { shouldSendFail, shouldMarkRead } from '@/lib/whatsapp/lifecycle'
import { SimulatedWhatsAppProvider } from '@/lib/whatsapp/provider'
import { formatCurrency, formatDate } from '@/lib/format'

// Module-level singleton: at most 5 sends dispatched per 10-second window,
// shared across requests while the server process is alive — consistent
// with the rest of the WhatsApp system's simulated, single-process approach.
const rateLimiter = new SlidingWindowRateLimiter(5, 10000)
const provider = new SimulatedWhatsAppProvider()

function scheduleProgression(supabase: SupabaseClient, logId: string, delayMs: number) {
  setTimeout(() => {
    void (async () => {
      if (shouldSendFail()) {
        await supabase.from('whatsapp_logs').update({ status: 'failed' }).eq('id', logId)
        return
      }
      await supabase.from('whatsapp_logs').update({ status: 'sent', sent_at: new Date().toISOString() }).eq('id', logId)

      setTimeout(() => {
        void (async () => {
          await supabase
            .from('whatsapp_logs')
            .update({ status: 'delivered', delivered_at: new Date().toISOString() })
            .eq('id', logId)

          setTimeout(() => {
            void (async () => {
              if (shouldMarkRead()) {
                await supabase
                  .from('whatsapp_logs')
                  .update({ status: 'read', read_at: new Date().toISOString() })
                  .eq('id', logId)
              }
            })()
          }, 5000)
        })()
      }, 2000)
    })()
  }, delayMs)
}

export async function POST(request: Request) {
  const parsed = await parseRequestJson(request)
  if (!parsed.ok) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }
  const body = parsed.data

  if (!Array.isArray(body.studentIds) || body.studentIds.length === 0) {
    return Response.json({ error: 'studentIds (non-empty array) is required.' }, { status: 400 })
  }
  const template: string =
    typeof body.template === 'string' && body.template.trim() ? body.template : DEFAULT_FEE_REMINDER_TEMPLATE

  const supabase = createServiceClient()

  const { data: students, error: studentsError } = await supabase
    .from('students')
    .select('id, name, guardian_contact')
    .in('id', body.studentIds)

  if (studentsError) {
    const { body: errorBody, status } = toRouteError(studentsError)
    return Response.json(errorBody, { status })
  }

  const { data: assignmentRows, error: assignmentsError } = await supabase
    .from('fee_assignments')
    .select('student_id, amount_due, amount_paid, due_date')
    .in('student_id', body.studentIds)

  if (assignmentsError) {
    const { body: errorBody, status } = toRouteError(assignmentsError)
    return Response.json(errorBody, { status })
  }

  // For each student, pick their soonest-due outstanding fee assignment (if
  // any) to fill in {{amount_due}}/{{due_date}}.
  const outstandingByStudent = new Map<string, { amountDue: number; dueDate: string }>()
  for (const row of assignmentRows) {
    const outstanding = row.amount_due - row.amount_paid
    if (outstanding <= 0) continue
    const existing = outstandingByStudent.get(row.student_id)
    if (!existing || row.due_date < existing.dueDate) {
      outstandingByStudent.set(row.student_id, { amountDue: outstanding, dueDate: row.due_date })
    }
  }

  try {
    const logs = []
    for (const student of students) {
      const outstanding = outstandingByStudent.get(student.id)
      const message = renderTemplate(template, {
        student_name: student.name,
        amount_due: outstanding ? formatCurrency(outstanding.amountDue) : 'nothing currently pending',
        due_date: outstanding ? formatDate(outstanding.dueDate) : 'N/A',
        payment_link: `https://pay.feeflow.dev/${crypto.randomUUID()}`,
      })

      await provider.send(student.guardian_contact, message)

      const { data: inserted, error: insertError } = await supabase
        .from('whatsapp_logs')
        .insert({ recipient_student_id: student.id, message_type: 'fee_reminder', status: 'queued' })
        .select('*')
        .single()

      if (insertError) throw insertError

      const delayMs = rateLimiter.reserve(Date.now())
      scheduleProgression(supabase, inserted.id, delayMs)

      logs.push(toWhatsAppLogEntry(inserted, student.name))
    }

    return Response.json({ queued: logs.length, logs }, { status: 201 })
  } catch (error) {
    const { body: errorBody, status } = toRouteErrorFromUnknown(error, 'Failed to queue notifications.')
    return Response.json(errorBody, { status })
  }
}
