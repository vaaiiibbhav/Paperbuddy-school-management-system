import { describe, it, expect } from 'vitest'
import { buildCollectionSummaryRows, collectionSummaryToCsv } from './collection-summary-export'

describe('buildCollectionSummaryRows', () => {
  it('maps monthly trend points to export rows unchanged', () => {
    const rows = buildCollectionSummaryRows([
      { month: '2026-06', collected: 0 },
      { month: '2026-07', collected: 161486 },
    ])
    expect(rows).toEqual([
      { month: '2026-06', collected: 0 },
      { month: '2026-07', collected: 161486 },
    ])
  })
})

describe('collectionSummaryToCsv', () => {
  it('produces a CSV with a header row and one line per month', () => {
    const csv = collectionSummaryToCsv([
      { month: '2026-06', collected: 0 },
      { month: '2026-07', collected: 161486 },
    ])
    expect(csv).toBe('Month,Collected Amount\r\n2026-06,0\r\n2026-07,161486')
  })
})
