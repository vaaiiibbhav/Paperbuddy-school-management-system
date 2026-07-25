import { createServiceClient } from '@/lib/supabase/service-client'
import { sendAndLog } from '../send-and-log'

export async function POST(request: Request) {
  const body = await request.json()

  if (!Array.isArray(body.studentIds) || body.studentIds.length === 0 || !body.messageType) {
    return Response.json({ error: 'studentIds (non-empty array) and messageType are required.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data: students, error: studentsError } = await supabase
    .from('students')
    .select('id, name, guardian_contact')
    .in('id', body.studentIds)

  if (studentsError) return Response.json({ error: studentsError.message }, { status: 500 })

  try {
    const logs = []
    for (const student of students) {
      logs.push(await sendAndLog(supabase, student, body.messageType))
    }
    return Response.json({ sent: logs.length, logs }, { status: 201 })
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Bulk send failed.' }, { status: 500 })
  }
}
