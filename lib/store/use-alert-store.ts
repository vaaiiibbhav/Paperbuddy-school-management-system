import { create } from 'zustand'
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
    const response = await fetch('/api/alerts')
    const body = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(body.error ?? `Request failed with status ${response.status}`)
    set({ alerts: body })
  },
  dismissAlert: async (id) => {
    if (get().dismissedIds.includes(id)) return
    const response = await fetch(`/api/alerts/${id}/dismiss`, { method: 'PATCH' })
    if (!response.ok) {
      const body = await response.json().catch(() => ({}))
      throw new Error(body.error ?? `Request failed with status ${response.status}`)
    }
    set((state) => ({ dismissedIds: [...state.dismissedIds, id] }))
  },
  resetDismissed: () => set({ dismissedIds: [] }),
}))

export function visibleAlerts(alerts: Alert[], dismissedIds: string[]): Alert[] {
  return alerts.filter((alert) => !dismissedIds.includes(alert.id))
}
