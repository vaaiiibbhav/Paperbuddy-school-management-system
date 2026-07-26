/**
 * N independent per-slot cool-down timers (equivalent to a leaky bucket with
 * `maxPerWindow` servers, each reusable only `windowMs` after its last use).
 * A burst of reservations beyond capacity is staggered across the next
 * window instead of colliding on a single reopening timestamp.
 */
export class SlidingWindowRateLimiter {
  private laneFreeAt: number[]

  constructor(
    private readonly maxPerWindow: number,
    private readonly windowMs: number
  ) {
    this.laneFreeAt = new Array(maxPerWindow).fill(-Infinity)
  }

  /** Reserves the next available send slot and returns how many ms from `now` it must wait. */
  reserve(now: number): number {
    let laneIndex = 0
    for (let i = 1; i < this.laneFreeAt.length; i++) {
      if (this.laneFreeAt[i] < this.laneFreeAt[laneIndex]) laneIndex = i
    }
    const startAt = Math.max(now, this.laneFreeAt[laneIndex])
    this.laneFreeAt[laneIndex] = startAt + this.windowMs
    return startAt - now
  }
}
