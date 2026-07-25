import { createServiceClient } from '@/lib/supabase/service-client'
import { toFeeCategory } from './mapper'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase.from('fee_categories').select('*').order('due_date')

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data.map(toFeeCategory))
}

export async function POST(request: Request) {
  const body = await request.json()

  if (!body.name || typeof body.name !== 'string' || typeof body.amount !== 'number' || body.amount <= 0) {
    return Response.json({ error: 'Name and a positive amount are required.' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('fee_categories')
    .insert({
      name: body.name,
      type: body.type,
      amount: body.amount,
      applies_to: body.appliesTo,
      target_ids: body.targetIds ?? [],
      discount_percent: body.discountPercent ?? null,
      penalty_percent: body.penaltyPercent ?? null,
      due_date: body.dueDate,
    })
    .select('*')
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(toFeeCategory(data), { status: 201 })
}
