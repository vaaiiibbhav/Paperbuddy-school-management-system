import { createServiceClient } from '@/lib/supabase/service-client'
import { parseRequestJson, toRouteError } from '@/lib/api/route-error'

const VALID_MODES = ['upi', 'cash', 'cheque']

function toTransactionDto(row: {
  id: string
  student_id: string
  mode: string
  amount: number
  date: string
  status: string
  receipt_id: string
}) {
  return {
    id: row.id,
    studentId: row.student_id,
    mode: row.mode,
    amount: row.amount,
    date: row.date,
    status: row.status,
    receiptId: row.receipt_id,
  }
}

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('transactions')
    .select('id, student_id, mode, amount, date, status, receipt_id')
    .order('date', { ascending: false })

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return Response.json(data.map(toTransactionDto))
}

/**
 * Records a reconciled payment (cash/UPI/cheque) against a student — and, when a
 * `feeAssignmentId` is given, applies it to that assignment's amount_paid so
 * defaulter/risk derivations reflect the new balance immediately. Waivers are
 * not recorded here: they're a fee-category discount adjustment
 * (PATCH /api/fees/[id]), not a payment method, so they never touch this table.
 */
export async function POST(request: Request) {
  const parsed = await parseRequestJson(request)
  if (!parsed.ok) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }
  const body = parsed.data

  if (!body.studentId || typeof body.amount !== 'number' || body.amount <= 0 || !VALID_MODES.includes(body.mode)) {
    return Response.json(
      { error: 'studentId, a positive amount, and a valid mode (upi, cash, cheque) are required.' },
      { status: 400 }
    )
  }

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('transactions')
    .insert({
      student_id: body.studentId,
      fee_assignment_id: body.feeAssignmentId ?? null,
      mode: body.mode,
      amount: body.amount,
      date: new Date().toISOString().slice(0, 10),
      status: 'success',
      receipt_id: `RCPT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    })
    .select('id, student_id, mode, amount, date, status, receipt_id')
    .single()

  if (error) {
    const { body: errorBody, status } = toRouteError(error)
    return Response.json(errorBody, { status })
  }

  if (body.feeAssignmentId) {
    const { data: assignment } = await supabase
      .from('fee_assignments')
      .select('amount_due, amount_paid')
      .eq('id', body.feeAssignmentId)
      .single()
    if (assignment) {
      const newAmountPaid = Math.min(assignment.amount_due, assignment.amount_paid + body.amount)
      await supabase.from('fee_assignments').update({ amount_paid: newAmountPaid }).eq('id', body.feeAssignmentId)
    }
  }

  return Response.json(toTransactionDto(data), { status: 201 })
}
