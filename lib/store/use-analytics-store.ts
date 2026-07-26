import { create } from 'zustand'
import { fetchJson } from '@/lib/api/fetch-json'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'

interface AnalyticsState {
  analytics: DashboardAnalytics | null
  status: 'idle' | 'loading' | 'error' | 'ready'
  error: string | null
  loadAnalytics: (schoolId: string, classId: string | null) => Promise<void>
}

export const useAnalyticsStore = create<AnalyticsState>((set) => ({
  analytics: null,
  status: 'idle',
  error: null,
  loadAnalytics: async (schoolId, classId) => {
    set({ status: 'loading', error: null })
    try {
      const params = new URLSearchParams({ schoolId })
      if (classId) params.set('classId', classId)
      const analytics = await fetchJson<DashboardAnalytics>(`/api/analytics/dashboard?${params.toString()}`)
      set({ analytics, status: 'ready' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : 'Failed to load analytics' })
    }
  },
}))
