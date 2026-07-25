import { createServiceClient } from '@/lib/supabase/service-client'
import { sendAndLog } from '../send-and-log'
import { parseRequestJson, toRouteErrorFromUnknown } from '@/lib/api/route-error'

export async function POST(request: Request) {
  const parsed = await parseRequestJson(request)
  if (!parsed.ok) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }
  const body = parsed.data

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
    const { body: errorBody, status } = toRouteErrorFromUnknown(error, 'Send failed.')
    return Response.json(errorBody, { status })
  }
}
