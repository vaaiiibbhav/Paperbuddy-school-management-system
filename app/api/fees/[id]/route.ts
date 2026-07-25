import { createServiceClient } from '@/lib/supabase/service-client'
import { toFeeCategory } from '../mapper'
import { parseRequestJson, toRouteError } from '@/lib/api/route-error'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const parsed = await parseRequestJson(request)
  if (!parsed.ok) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }
  const body = parsed.data

  if (body.name !== undefined && (typeof body.name !== 'string' || !body.name.trim())) {
    return Response.json({ error: 'Name must be a non-empty string.' }, { status: 400 })
  }
  if (body.amount !== undefined && (typeof body.amount !== 'number' || body.amount <= 0)) {
    return Response.json({ error: 'Amount must be a positive number.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('fee_categories')
    .update({
      ...(body.name !== undefined && { name: body.name }),
      ...(body.type !== undefined && { type: body.type }),
      ...(body.amount !== undefined && { amount: body.amount }),
      ...(body.appliesTo !== undefined && { applies_to: body.appliesTo }),
      ...(body.targetIds !== undefined && { target_ids: body.targetIds }),
      ...(body.discountPercent !== undefined && { discount_percent: body.discountPercent ?? null }),
      ...(body.penaltyPercent !== undefined && { penalty_percent: body.penaltyPercent ?? null }),
      ...(body.dueDate !== undefined && { due_date: body.dueDate }),
    })
    .eq('id', id)
    .select('*')
    .single()

  if (error) {
    const { body: errorBody, status } = toRouteError(error)
    return Response.json(errorBody, { status })
  }
  return Response.json(toFeeCategory(data))
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createServiceClient()
  const { error } = await supabase.from('fee_categories').delete().eq('id', id)

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return new Response(null, { status: 204 })
}
