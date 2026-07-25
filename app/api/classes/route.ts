import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const schoolId = searchParams.get('schoolId')

  const supabase = createServiceClient()
  let query = supabase.from('classes').select('id, school_id, name, section').order('name')
  if (schoolId) query = query.eq('school_id', schoolId)

  const { data, error } = await query
  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return Response.json(
    data.map((row) => ({ id: row.id, schoolId: row.school_id, name: row.name, section: row.section }))
  )
}
