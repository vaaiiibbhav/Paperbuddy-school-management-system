import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase.from('schools').select('id, name').order('name')

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return Response.json(data.map((row) => ({ id: row.id, name: row.name })))
}
