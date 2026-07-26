export interface SimulatedLifecycle {
  deliveredAt: Date
  readAt: Date | null
}

export function simulateLifecycle(sentAt: Date, random: () => number = Math.random): SimulatedLifecycle {
  const deliveredAt = new Date(sentAt.getTime() + 2000)
  const wasRead = random() < 0.7
  const readAt = wasRead ? new Date(deliveredAt.getTime() + 5000) : null
  return { deliveredAt, readAt }
}

/** A queued send fails to actually dispatch (simulated) roughly 8% of the time. */
export function shouldSendFail(random: () => number = Math.random): boolean {
  return random() < 0.08
}

/** A delivered message is marked read (simulated) roughly 70% of the time. */
export function shouldMarkRead(random: () => number = Math.random): boolean {
  return random() < 0.7
}
