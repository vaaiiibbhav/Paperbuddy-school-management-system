import { create } from 'zustand'
import { fetchJson } from '@/lib/api/fetch-json'
import type { RiskAssessment } from '@/lib/selectors/risk-assessment'

interface RiskAssessmentState {
  assessments: RiskAssessment[]
  status: 'idle' | 'loading' | 'error' | 'ready'
  error: string | null
  loadRiskAssessments: (schoolId: string, classId: string | null) => Promise<void>
}

export const useRiskAssessmentStore = create<RiskAssessmentState>((set) => ({
  assessments: [],
  status: 'idle',
  error: null,
  loadRiskAssessments: async (schoolId, classId) => {
    set({ status: 'loading', error: null })
    try {
      const params = new URLSearchParams({ schoolId })
      if (classId) params.set('classId', classId)
      const assessments = await fetchJson<RiskAssessment[]>(`/api/risk-assessment?${params.toString()}`)
      set({ assessments, status: 'ready' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : 'Failed to load risk assessments' })
    }
  },
}))
