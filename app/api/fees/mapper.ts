import type { FeeCategory } from '@/lib/types'

export function toFeeCategory(row: {
  id: string
  name: string
  type: FeeCategory['type']
  amount: number
  applies_to: FeeCategory['appliesTo']
  target_ids: string[]
  discount_percent: number | null
  penalty_percent: number | null
  due_date: string
}): FeeCategory {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    amount: row.amount,
    appliesTo: row.applies_to,
    targetIds: row.target_ids,
    discountPercent: row.discount_percent ?? undefined,
    penaltyPercent: row.penalty_percent ?? undefined,
    dueDate: row.due_date,
  }
}
