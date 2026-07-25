import { describe, it, expect, vi } from 'vitest'
import { useDefaulterStore, defaultersByTier } from './use-defaulter-store'
import type { Defaulter } from '@/lib/types'

const testDefaulters: Defaulter[] = [
  { id: 'd1', studentId: 's1', amountDue: 500, daysOverdue: 95, urgency: 'high' },
  { id: 'd2', studentId: 's2', amountDue: 300, daysOverdue: 40, urgency: 'medium' },
  { id: 'd3', studentId: 's3', amountDue: 100, daysOverdue: 10, urgency: 'low' },
]

describe('defaultersByTier', () => {
  it('partitions defaulters into the three urgency tiers without loss', () => {
    const high = defaultersByTier(testDefaulters, 'high')
    const medium = defaultersByTier(testDefaulters, 'medium')
    const low = defaultersByTier(testDefaulters, 'low')
    expect(high.length + medium.length + low.length).toBe(testDefaulters.length)
    expect(high.every((d) => d.urgency === 'high')).toBe(true)
    expect(medium.every((d) => d.urgency === 'medium')).toBe(true)
    expect(low.every((d) => d.urgency === 'low')).toBe(true)
  })
})

describe('useDefaulterStore', () => {
  it('loadDefaulters populates defaulters from the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => testDefaulters }) as unknown as typeof fetch

    await useDefaulterStore.getState().loadDefaulters()
    expect(useDefaulterStore.getState().defaulters).toEqual(testDefaulters)
  })
})
