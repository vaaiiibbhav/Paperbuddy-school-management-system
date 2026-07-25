import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase.from('schools').select('id, name').order('name')

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data.map((row) => ({ id: row.id, name: row.name })))
}
