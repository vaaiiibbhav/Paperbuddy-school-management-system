import { describe, it, expect } from 'vitest'
import { deriveUrgency } from './urgency'

describe('deriveUrgency', () => {
  it('returns high for more than 90 days overdue', () => {
    expect(deriveUrgency(91)).toBe('high')
    expect(deriveUrgency(120)).toBe('high')
  })

  it('returns medium for 31-90 days overdue', () => {
    expect(deriveUrgency(90)).toBe('medium')
    expect(deriveUrgency(31)).toBe('medium')
  })

  it('returns low for 30 days overdue or fewer', () => {
    expect(deriveUrgency(30)).toBe('low')
    expect(deriveUrgency(6)).toBe('low')
  })
})
