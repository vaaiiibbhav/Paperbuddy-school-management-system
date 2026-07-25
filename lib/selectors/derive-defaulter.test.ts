import { describe, it, expect } from 'vitest'
import { deriveDefaulters } from './derive-defaulter'

describe('deriveDefaulters', () => {
  const today = new Date('2026-07-25')

  it('excludes assignments that are fully paid', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 1000, dueDate: '2026-06-01' }],
      today
    )
    expect(result).toHaveLength(0)
  })

  it('excludes assignments not yet due', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 0, dueDate: '2026-08-01' }],
      today
    )
    expect(result).toHaveLength(0)
  })

  it('computes outstanding amount as amountDue minus amountPaid', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 400, dueDate: '2026-06-01' }],
      today
    )
    expect(result[0].amountDue).toBe(600)
  })

  it('assigns high urgency for more than 90 days overdue', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 0, dueDate: '2026-01-01' }],
      today
    )
    expect(result[0].urgency).toBe('high')
  })

  it('assigns low urgency and the correct day count for a few days overdue', () => {
    const result = deriveDefaulters(
      [{ id: 'a1', studentId: 's1', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-20' }],
      today
    )
    expect(result[0].urgency).toBe('low')
    expect(result[0].daysOverdue).toBe(5)
  })
})
