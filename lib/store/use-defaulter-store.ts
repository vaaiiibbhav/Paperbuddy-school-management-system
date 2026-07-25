import { create } from 'zustand'
import { fetchJson } from '@/lib/api/fetch-json'
import type { Defaulter, UrgencyTier } from '@/lib/types'

interface DefaulterState {
  defaulters: Defaulter[]
  loadDefaulters: () => Promise<void>
}

export const useDefaulterStore = create<DefaulterState>((set) => ({
  defaulters: [],
  loadDefaulters: async () => {
    const defaulters = await fetchJson<Defaulter[]>('/api/defaulters')
    set({ defaulters })
  },
}))

export function defaultersByTier(defaulters: Defaulter[], tier: UrgencyTier) {
  return defaulters.filter((defaulter) => defaulter.urgency === tier)
}
