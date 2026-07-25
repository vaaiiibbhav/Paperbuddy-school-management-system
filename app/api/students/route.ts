import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const schoolId = searchParams.get('schoolId')
  const classId = searchParams.get('classId')

  const supabase = createServiceClient()
  let query = supabase.from('students').select('id, school_id, class_id, name, guardian_contact')
  if (schoolId) query = query.eq('school_id', schoolId)
  if (classId) query = query.eq('class_id', classId)

  const { data, error } = await query
  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return Response.json(
    data.map((row) => ({
      id: row.id,
      schoolId: row.school_id,
      classId: row.class_id,
      name: row.name,
      guardianContact: row.guardian_contact,
    }))
  )
}
