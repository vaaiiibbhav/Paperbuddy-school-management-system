import { describe, it, expect } from 'vitest'
import { toFeeCategory } from './mapper'

describe('toFeeCategory', () => {
  it('maps a full row to a FeeCategory DTO', () => {
    const row = {
      id: 'fee-1',
      name: 'Tuition',
      type: 'tuition' as const,
      amount: 5000,
      applies_to: 'all' as const,
      target_ids: [] as string[],
      discount_percent: 10,
      penalty_percent: 5,
      due_date: '2026-09-01',
    }

    expect(toFeeCategory(row)).toEqual({
      id: 'fee-1',
      name: 'Tuition',
      type: 'tuition',
      amount: 5000,
      appliesTo: 'all',
      targetIds: [],
      discountPercent: 10,
      penaltyPercent: 5,
      dueDate: '2026-09-01',
    })
  })

  it('maps discount_percent: null to discountPercent: undefined (and same for penalty)', () => {
    const row = {
      id: 'fee-2',
      name: 'Lab Fee',
      type: 'custom' as const,
      amount: 750,
      applies_to: 'all' as const,
      target_ids: [] as string[],
      discount_percent: null,
      penalty_percent: null,
      due_date: '2026-09-01',
    }

    const result = toFeeCategory(row)
    expect(result.discountPercent).toBeUndefined()
    expect(result.penaltyPercent).toBeUndefined()
  })
})
