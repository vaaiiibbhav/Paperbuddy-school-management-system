import { create } from 'zustand'
import { feeCategories as seedFeeCategories } from '@/lib/mock-data'
import type { FeeCategory } from '@/lib/types'

interface FeeState {
  feeCategories: FeeCategory[]
  addFee: (fee: Omit<FeeCategory, 'id'>) => void
  updateFee: (id: string, updates: Partial<Omit<FeeCategory, 'id'>>) => void
  deleteFee: (id: string) => void
}

export const useFeeStore = create<FeeState>((set) => ({
  feeCategories: seedFeeCategories,
  addFee: (fee) =>
    set((state) => ({
      feeCategories: [...state.feeCategories, { ...fee, id: `fee-${crypto.randomUUID()}` }],
    })),
  updateFee: (id, updates) =>
    set((state) => ({
      feeCategories: state.feeCategories.map((category) =>
        category.id === id ? { ...category, ...updates } : category
      ),
    })),
  deleteFee: (id) =>
    set((state) => ({
      feeCategories: state.feeCategories.filter((category) => category.id !== id),
    })),
}))
