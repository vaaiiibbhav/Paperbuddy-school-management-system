import { create } from 'zustand'
import { fetchJson } from '@/lib/api/fetch-json'
import type { School, SchoolClass, Student, Transaction } from '@/lib/types'

interface ReferenceDataState {
  schools: School[]
  classes: SchoolClass[]
  students: Student[]
  transactions: Transaction[]
  status: 'idle' | 'loading' | 'error' | 'ready'
  error: string | null
  loadReferenceData: () => Promise<void>
}

export const useReferenceDataStore = create<ReferenceDataState>((set) => ({
  schools: [],
  classes: [],
  students: [],
  transactions: [],
  status: 'idle',
  error: null,
  loadReferenceData: async () => {
    set({ status: 'loading', error: null })
    try {
      const [schools, classes, students, transactions] = await Promise.all([
        fetchJson<School[]>('/api/schools'),
        fetchJson<SchoolClass[]>('/api/classes'),
        fetchJson<Student[]>('/api/students'),
        fetchJson<Transaction[]>('/api/transactions'),
      ])
      set({ schools, classes, students, transactions, status: 'ready' })
    } catch (error) {
      set({ status: 'error', error: error instanceof Error ? error.message : 'Failed to load data' })
    }
  },
}))
