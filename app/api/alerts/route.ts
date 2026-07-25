import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('ai_alerts')
    .select('id, message, severity')
    .is('dismissed_at', null)
    .order('created_at', { ascending: false })

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}
