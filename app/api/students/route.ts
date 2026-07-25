import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const schoolId = searchParams.get('schoolId')
  const classId = searchParams.get('classId')

  const supabase = createServiceClient()
  let query = supabase.from('students').select('id, school_id, class_id, name, guardian_contact')
  if (schoolId) query = query.eq('school_id', schoolId)
  if (classId) query = query.eq('class_id', classId)

  const { data, error } = await query
  if (error) return Response.json({ error: error.message }, { status: 500 })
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
