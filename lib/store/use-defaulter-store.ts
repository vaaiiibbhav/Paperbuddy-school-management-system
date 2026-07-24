import { create } from 'zustand'
import { defaulters as seedDefaulters } from '@/lib/mock-data'
import type { Defaulter, UrgencyTier } from '@/lib/types'

interface DefaulterState {
  defaulters: Defaulter[]
}

export const useDefaulterStore = create<DefaulterState>(() => ({
  defaulters: seedDefaulters,
}))

export function defaultersByTier(defaulters: Defaulter[], tier: UrgencyTier) {
  return defaulters.filter((defaulter) => defaulter.urgency === tier)
}
