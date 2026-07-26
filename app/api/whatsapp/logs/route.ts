import { createServiceClient } from '@/lib/supabase/service-client'
import { toWhatsAppLogEntry } from '../mapper'
import { toRouteError } from '@/lib/api/route-error'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('whatsapp_logs')
    .select('id, message_type, status, sent_at, created_at, students(name)')
    .order('created_at', { ascending: false })

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }

  return Response.json(
    data.map((row) => {
      const student = Array.isArray(row.students) ? row.students[0] : row.students
      return toWhatsAppLogEntry(row, student?.name ?? 'Unknown')
    })
  )
}
