import { describe, it, expect } from 'vitest'
import { useDefaulterStore, defaultersByTier } from './use-defaulter-store'

describe('defaultersByTier', () => {
  it('partitions the store defaulters into the three urgency tiers without loss', () => {
    const { defaulters } = useDefaulterStore.getState()
    const high = defaultersByTier(defaulters, 'high')
    const medium = defaultersByTier(defaulters, 'medium')
    const low = defaultersByTier(defaulters, 'low')
    expect(high.length + medium.length + low.length).toBe(defaulters.length)
    expect(high.every((d) => d.urgency === 'high')).toBe(true)
    expect(medium.every((d) => d.urgency === 'medium')).toBe(true)
    expect(low.every((d) => d.urgency === 'low')).toBe(true)
  })
})
