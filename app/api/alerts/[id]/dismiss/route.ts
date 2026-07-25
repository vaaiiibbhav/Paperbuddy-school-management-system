import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createServiceClient()
  const { error } = await supabase
    .from('ai_alerts')
    .update({ dismissed_at: new Date().toISOString() })
    .eq('id', id)

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return new Response(null, { status: 204 })
}
