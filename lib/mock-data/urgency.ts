import type { UrgencyTier } from '@/lib/types'

export function deriveUrgency(daysOverdue: number): UrgencyTier {
  if (daysOverdue > 90) return 'high'
  if (daysOverdue > 30) return 'medium'
  return 'low'
}
