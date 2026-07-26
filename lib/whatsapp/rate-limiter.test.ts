import { describe, it, expect } from 'vitest'
import { SlidingWindowRateLimiter } from './rate-limiter'

describe('SlidingWindowRateLimiter', () => {
  it('allows up to maxPerWindow reservations with no delay', () => {
    const limiter = new SlidingWindowRateLimiter(3, 10000)
    expect(limiter.reserve(0)).toBe(0)
    expect(limiter.reserve(0)).toBe(0)
    expect(limiter.reserve(0)).toBe(0)
  })

  it('delays a reservation beyond capacity until the earliest slot frees up', () => {
    const limiter = new SlidingWindowRateLimiter(2, 10000)
    limiter.reserve(0)
    limiter.reserve(0)
    expect(limiter.reserve(0)).toBe(10000)
  })

  it('allows a new reservation with no delay once enough real time has passed', () => {
    const limiter = new SlidingWindowRateLimiter(1, 10000)
    limiter.reserve(0)
    expect(limiter.reserve(10000)).toBe(0)
  })

  it('staggers a burst of overflow reservations across the reopened window instead of colliding', () => {
    const limiter = new SlidingWindowRateLimiter(2, 10000)
    limiter.reserve(0)
    limiter.reserve(0)
    expect(limiter.reserve(0)).toBe(10000)
    expect(limiter.reserve(0)).toBe(10000)
  })

  it('accounts for elapsed time between reservations rather than always measuring from 0', () => {
    const limiter = new SlidingWindowRateLimiter(1, 10000)
    limiter.reserve(0)
    expect(limiter.reserve(4000)).toBe(6000)
  })
})
