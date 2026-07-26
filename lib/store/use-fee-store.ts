import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import { shallow } from 'zustand/shallow'
import { fetchJson, fetchNoBody } from '@/lib/api/fetch-json'
import type { FeeCategory, PaymentMode, Transaction } from '@/lib/types'

// Write-side payload: unlike FeeCategory (read-side, where an absent
// discount/penalty is represented as `undefined`), the API needs an
// explicit `null` to be sent over the wire in order to clear a
// previously-set discount/penalty — `undefined` fields are dropped
// entirely by JSON.stringify and never reach the server.
export type FeeWritePayload = Omit<FeeCategory, 'id' | 'discountPercent' | 'penaltyPercent'> & {
  discountPercent?: number | null
  penaltyPercent?: number | null
}

export interface RecordPaymentInput {
  studentId: string
  amount: number
  mode: PaymentMode
  feeAssignmentId?: string
}

export type CollectionRiskLevel = 'HIGH' | 'MEDIUM' | 'LOW'

interface FeeState {
  feeCategories: FeeCategory[]
  transactions: Transaction[]
  isReconciling: boolean

  // Derived/reactive fields. These are never set directly by an action below —
  // the subscribeWithSelector listener at the bottom of this file recomputes
  // them from feeCategories/transactions on every change, so any component
  // reading them always reflects current state without recomputing on render.
  totalFeeCatalogValue: number
  totalCollected: number
  collectionRiskScore: CollectionRiskLevel

  loadFees: () => Promise<void>
  loadTransactions: () => Promise<void>
  addFee: (fee: FeeWritePayload) => Promise<void>
  updateFee: (id: string, updates: Partial<FeeWritePayload>) => Promise<void>
  deleteFee: (id: string) => Promise<void>
  /** Waivers are a fee-category discount adjustment, not a payment — this just names that intent. */
  applyWaiver: (feeId: string, waiverPercent: number) => Promise<void>
  recordPayment: (payment: RecordPaymentInput) => Promise<void>
}

function computeAggregates(feeCategories: FeeCategory[], transactions: Transaction[]) {
  const totalFeeCatalogValue = feeCategories.reduce((sum, fee) => {
    const discount = fee.discountPercent ?? 0
    return sum + fee.amount * (1 - discount / 100)
  }, 0)

  const totalCollected = transactions
    .filter((txn) => txn.status === 'success')
    .reduce((sum, txn) => sum + txn.amount, 0)

  const collectionRate = totalFeeCatalogValue > 0 ? totalCollected / totalFeeCatalogValue : 1
  const collectionRiskScore: CollectionRiskLevel =
    collectionRate < 0.5 ? 'HIGH' : collectionRate < 0.8 ? 'MEDIUM' : 'LOW'

  return { totalFeeCatalogValue, totalCollected, collectionRiskScore }
}

export const useFeeStore = create<FeeState>()(
  subscribeWithSelector((set, get) => ({
    feeCategories: [],
    transactions: [],
    isReconciling: false,
    totalFeeCatalogValue: 0,
    totalCollected: 0,
    collectionRiskScore: 'LOW',

    loadFees: async () => {
      const feeCategories = await fetchJson<FeeCategory[]>('/api/fees')
      set({ feeCategories })
    },
    loadTransactions: async () => {
      const transactions = await fetchJson<Transaction[]>('/api/transactions')
      set({ transactions })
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
    applyWaiver: async (feeId, waiverPercent) => {
      await get().updateFee(feeId, { discountPercent: waiverPercent })
    },
    recordPayment: async ({ studentId, amount, mode, feeAssignmentId }) => {
      // Optimistic update: the reconciliation appears instantly with a
      // 'pending' status so the UI never blocks on the round trip, then gets
      // reconciled with the server's response — or rolled back on failure.
      const optimisticId = `optimistic-${crypto.randomUUID()}`
      const optimisticTxn: Transaction = {
        id: optimisticId,
        studentId,
        mode,
        amount,
        date: new Date().toISOString().slice(0, 10),
        status: 'pending',
        receiptId: 'PENDING',
      }

      set((state) => ({ isReconciling: true, transactions: [optimisticTxn, ...state.transactions] }))

      try {
        const created = await fetchJson<Transaction>('/api/transactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId, amount, mode, feeAssignmentId }),
        })
        set((state) => ({
          isReconciling: false,
          transactions: state.transactions.map((txn) => (txn.id === optimisticId ? created : txn)),
        }))
      } catch (error) {
        set((state) => ({
          isReconciling: false,
          transactions: state.transactions.filter((txn) => txn.id !== optimisticId),
        }))
        throw error
      }
    },
  }))
)

// Reactive listener: recompute the derived financial-health fields whenever
// the fee catalog or transaction ledger actually changes (shallow-compared,
// so unrelated updates like isReconciling don't trigger a redundant pass),
// instead of leaving every consumer to recompute the same aggregate on every render.
useFeeStore.subscribe(
  (state) => [state.feeCategories, state.transactions] as const,
  ([feeCategories, transactions]) => {
    useFeeStore.setState(computeAggregates(feeCategories, transactions))
  },
  { equalityFn: shallow, fireImmediately: true }
)
