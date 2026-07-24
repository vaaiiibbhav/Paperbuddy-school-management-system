import { describe, it, expect } from 'vitest'
import { formatCurrency, formatDateRangeLabel } from './format'

describe('formatCurrency', () => {
  it('formats a number as Indian Rupees with no decimals', () => {
    const result = formatCurrency(12400)
    expect(result).toContain('₹')
    expect(result).toContain('12,400')
  })
})

describe('formatDateRangeLabel', () => {
  it('returns "All time" when no range is set', () => {
    expect(formatDateRangeLabel(null, null)).toBe('All time')
  })

  it('formats a full range with both dates present', () => {
    const result = formatDateRangeLabel('2026-07-01T00:00:00Z', '2026-07-15T00:00:00Z')
    expect(result).toContain('-')
    expect(result.length).toBeGreaterThan(5)
  })
})
