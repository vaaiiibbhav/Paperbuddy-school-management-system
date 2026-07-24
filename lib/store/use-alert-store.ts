import { create } from 'zustand'
import type { Alert } from '@/lib/mock-data/alerts'

interface AlertState {
  dismissedIds: string[]
  dismissAlert: (id: string) => void
  resetDismissed: () => void
}

export const useAlertStore = create<AlertState>((set) => ({
  dismissedIds: [],
  dismissAlert: (id) =>
    set((state) =>
      state.dismissedIds.includes(id) ? state : { dismissedIds: [...state.dismissedIds, id] }
    ),
  resetDismissed: () => set({ dismissedIds: [] }),
}))

export function visibleAlerts(alerts: Alert[], dismissedIds: string[]): Alert[] {
  return alerts.filter((alert) => !dismissedIds.includes(alert.id))
}
