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
