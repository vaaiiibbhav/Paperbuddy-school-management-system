import { create } from 'zustand'
import type { FeeCategory } from '@/lib/types'

interface FeeState {
  feeCategories: FeeCategory[]
  loadFees: () => Promise<void>
  addFee: (fee: Omit<FeeCategory, 'id'>) => Promise<void>
  updateFee: (id: string, updates: Partial<Omit<FeeCategory, 'id'>>) => Promise<void>
  deleteFee: (id: string) => Promise<void>
}

async function parseJsonOrThrow(response: Response) {
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.error ?? `Request failed with status ${response.status}`)
  return body
}

export const useFeeStore = create<FeeState>((set) => ({
  feeCategories: [],
  loadFees: async () => {
    const feeCategories = await parseJsonOrThrow(await fetch('/api/fees'))
    set({ feeCategories })
  },
  addFee: async (fee) => {
    const created = await parseJsonOrThrow(
      await fetch('/api/fees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fee),
      })
    )
    set((state) => ({ feeCategories: [...state.feeCategories, created] }))
  },
  updateFee: async (id, updates) => {
    const updated = await parseJsonOrThrow(
      await fetch(`/api/fees/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
    )
    set((state) => ({
      feeCategories: state.feeCategories.map((category) => (category.id === id ? updated : category)),
    }))
  },
  deleteFee: async (id) => {
    const response = await fetch(`/api/fees/${id}`, { method: 'DELETE' })
    if (!response.ok) {
      const body = await response.json().catch(() => ({}))
      throw new Error(body.error ?? `Request failed with status ${response.status}`)
    }
    set((state) => ({ feeCategories: state.feeCategories.filter((category) => category.id !== id) }))
  },
}))
