import { createServiceClient } from '@/lib/supabase/service-client'
import { toWhatsAppLogEntry } from '../mapper'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('whatsapp_logs')
    .select('id, message_type, status, sent_at, students(name)')
    .order('sent_at', { ascending: false })

  if (error) return Response.json({ error: error.message }, { status: 500 })

  return Response.json(
    data.map((row) => {
      const student = Array.isArray(row.students) ? row.students[0] : row.students
      return toWhatsAppLogEntry(row, student?.name ?? 'Unknown')
    })
  )
}
