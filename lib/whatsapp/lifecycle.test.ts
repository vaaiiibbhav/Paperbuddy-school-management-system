import { describe, it, expect } from 'vitest'
import { simulateLifecycle, shouldSendFail, shouldMarkRead } from './lifecycle'

describe('simulateLifecycle', () => {
  const sentAt = new Date('2026-07-25T10:00:00.000Z')

  it('sets deliveredAt 2 seconds after sentAt', () => {
    const result = simulateLifecycle(sentAt, () => 0.5)
    expect(result.deliveredAt.getTime()).toBe(sentAt.getTime() + 2000)
  })

  it('sets readAt 5 seconds after deliveredAt when the random draw is below 0.7', () => {
    const result = simulateLifecycle(sentAt, () => 0.1)
    expect(result.readAt).not.toBeNull()
    expect(result.readAt!.getTime()).toBe(sentAt.getTime() + 2000 + 5000)
  })

  it('leaves readAt null when the random draw is 0.7 or above', () => {
    const result = simulateLifecycle(sentAt, () => 0.9)
    expect(result.readAt).toBeNull()
  })

  it('is deterministic for a fixed random function', () => {
    const a = simulateLifecycle(sentAt, () => 0.3)
    const b = simulateLifecycle(sentAt, () => 0.3)
    expect(a).toEqual(b)
  })
})

describe('shouldSendFail', () => {
  it('fails when the random draw is below 0.08', () => {
    expect(shouldSendFail(() => 0.05)).toBe(true)
  })

  it('succeeds when the random draw is 0.08 or above', () => {
    expect(shouldSendFail(() => 0.08)).toBe(false)
    expect(shouldSendFail(() => 0.5)).toBe(false)
  })
})

describe('shouldMarkRead', () => {
  it('marks read when the random draw is below 0.7', () => {
    expect(shouldMarkRead(() => 0.1)).toBe(true)
  })

  it('does not mark read when the random draw is 0.7 or above', () => {
    expect(shouldMarkRead(() => 0.7)).toBe(false)
    expect(shouldMarkRead(() => 0.9)).toBe(false)
  })
})
