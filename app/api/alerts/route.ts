import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('ai_alerts')
    .select('id, message, severity')
    .is('dismissed_at', null)
    .order('created_at', { ascending: false })

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return Response.json(data)
}
