import { createServiceClient } from '@/lib/supabase/service-client'
import { sendAndLog } from '../send-and-log'
import { parseRequestJson, toRouteError, toRouteErrorFromUnknown } from '@/lib/api/route-error'

export async function POST(request: Request) {
  const parsed = await parseRequestJson(request)
  if (!parsed.ok) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }
  const body = parsed.data

  if (!Array.isArray(body.studentIds) || body.studentIds.length === 0 || !body.messageType) {
    return Response.json({ error: 'studentIds (non-empty array) and messageType are required.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data: students, error: studentsError } = await supabase
    .from('students')
    .select('id, name, guardian_contact')
    .in('id', body.studentIds)

  if (studentsError) {
    const { body: errorBody, status } = toRouteError(studentsError)
    return Response.json(errorBody, { status })
  }

  try {
    const logs = []
    for (const student of students) {
      logs.push(await sendAndLog(supabase, student, body.messageType))
    }
    return Response.json({ sent: logs.length, logs }, { status: 201 })
  } catch (error) {
    const { body: errorBody, status } = toRouteErrorFromUnknown(error, 'Bulk send failed.')
    return Response.json(errorBody, { status })
  }
}
