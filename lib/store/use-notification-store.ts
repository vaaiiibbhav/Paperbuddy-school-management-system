import { create } from 'zustand'
import { fetchJson } from '@/lib/api/fetch-json'
import type { WhatsAppLogEntry } from '@/lib/types'

interface SendResult {
  queued: number
  logs: WhatsAppLogEntry[]
}

interface NotificationState {
  logs: WhatsAppLogEntry[]
  sending: boolean
  loadLogs: () => Promise<void>
  sendNotifications: (studentIds: string[], template: string) => Promise<SendResult>
}

export const useNotificationStore = create<NotificationState>((set) => ({
  logs: [],
  sending: false,
  loadLogs: async () => {
    const logs = await fetchJson<WhatsAppLogEntry[]>('/api/whatsapp/logs')
    set({ logs })
  },
  sendNotifications: async (studentIds, template) => {
    set({ sending: true })
    try {
      const result = await fetchJson<SendResult>('/api/notifications/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentIds, template }),
      })
      set((state) => ({ logs: [...result.logs, ...state.logs] }))
      return result
    } finally {
      set({ sending: false })
    }
  },
}))
