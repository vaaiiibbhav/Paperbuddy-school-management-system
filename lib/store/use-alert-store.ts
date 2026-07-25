import { create } from 'zustand'
import { fetchJson, fetchNoBody } from '@/lib/api/fetch-json'
import type { Alert } from '@/lib/mock-data/alerts'

interface AlertState {
  alerts: Alert[]
  dismissedIds: string[]
  loadAlerts: () => Promise<void>
  dismissAlert: (id: string) => Promise<void>
  resetDismissed: () => void
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: [],
  dismissedIds: [],
  loadAlerts: async () => {
    const alerts = await fetchJson<Alert[]>('/api/alerts')
    set({ alerts })
  },
  dismissAlert: async (id) => {
    if (get().dismissedIds.includes(id)) return
    await fetchNoBody(`/api/alerts/${id}/dismiss`, { method: 'PATCH' })
    set((state) => ({ dismissedIds: [...state.dismissedIds, id] }))
  },
  resetDismissed: () => set({ dismissedIds: [] }),
}))

export function visibleAlerts(alerts: Alert[], dismissedIds: string[]): Alert[] {
  return alerts.filter((alert) => !dismissedIds.includes(alert.id))
}
