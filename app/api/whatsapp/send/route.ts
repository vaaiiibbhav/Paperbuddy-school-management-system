import { createServiceClient } from '@/lib/supabase/service-client'
import { sendAndLog } from '../send-and-log'

export async function POST(request: Request) {
  const body = await request.json()

  if (!body.studentId || !body.messageType) {
    return Response.json({ error: 'studentId and messageType are required.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data: student, error: studentError } = await supabase
    .from('students')
    .select('id, name, guardian_contact')
    .eq('id', body.studentId)
    .single()

  if (studentError || !student) {
    return Response.json({ error: 'Student not found.' }, { status: 404 })
  }

  try {
    const log = await sendAndLog(supabase, student, body.messageType)
    return Response.json(log, { status: 201 })
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Send failed.' }, { status: 500 })
  }
}
