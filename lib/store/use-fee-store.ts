import { create } from 'zustand'
import { fetchJson, fetchNoBody } from '@/lib/api/fetch-json'
import type { FeeCategory } from '@/lib/types'

// Write-side payload: unlike FeeCategory (read-side, where an absent
// discount/penalty is represented as `undefined`), the API needs an
// explicit `null` to be sent over the wire in order to clear a
// previously-set discount/penalty — `undefined` fields are dropped
// entirely by JSON.stringify and never reach the server.
export type FeeWritePayload = Omit<FeeCategory, 'id' | 'discountPercent' | 'penaltyPercent'> & {
  discountPercent?: number | null
  penaltyPercent?: number | null
}

interface FeeState {
  feeCategories: FeeCategory[]
  loadFees: () => Promise<void>
  addFee: (fee: FeeWritePayload) => Promise<void>
  updateFee: (id: string, updates: Partial<FeeWritePayload>) => Promise<void>
  deleteFee: (id: string) => Promise<void>
}

export const useFeeStore = create<FeeState>((set) => ({
  feeCategories: [],
  loadFees: async () => {
    const feeCategories = await fetchJson<FeeCategory[]>('/api/fees')
    set({ feeCategories })
  },
  addFee: async (fee) => {
    const created = await fetchJson<FeeCategory>('/api/fees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fee),
    })
    set((state) => ({ feeCategories: [...state.feeCategories, created] }))
  },
  updateFee: async (id, updates) => {
    const updated = await fetchJson<FeeCategory>(`/api/fees/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
    set((state) => ({
      feeCategories: state.feeCategories.map((category) => (category.id === id ? updated : category)),
    }))
  },
  deleteFee: async (id) => {
    await fetchNoBody(`/api/fees/${id}`, { method: 'DELETE' })
    set((state) => ({ feeCategories: state.feeCategories.filter((category) => category.id !== id) }))
  },
}))
