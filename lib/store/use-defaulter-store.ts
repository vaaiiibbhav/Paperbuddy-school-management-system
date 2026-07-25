import { create } from 'zustand'
import type { Defaulter, UrgencyTier } from '@/lib/types'

interface DefaulterState {
  defaulters: Defaulter[]
  loadDefaulters: () => Promise<void>
}

export const useDefaulterStore = create<DefaulterState>((set) => ({
  defaulters: [],
  loadDefaulters: async () => {
    const response = await fetch('/api/defaulters')
    const body = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(body.error ?? `Request failed with status ${response.status}`)
    set({ defaulters: body })
  },
}))

export function defaultersByTier(defaulters: Defaulter[], tier: UrgencyTier) {
  return defaulters.filter((defaulter) => defaulter.urgency === tier)
}
