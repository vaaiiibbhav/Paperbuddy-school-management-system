import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useFeeStore } from './use-fee-store'
import type { FeeCategory, Transaction } from '@/lib/types'

const sampleFee: FeeCategory = {
  id: 'fee-1',
  name: 'Lab Fee',
  type: 'custom',
  amount: 750,
  appliesTo: 'all',
  targetIds: [],
  dueDate: '2026-09-01',
}

const sampleTransaction: Transaction = {
  id: 'txn-1',
  studentId: 's1',
  mode: 'upi',
  amount: 500,
  date: '2026-07-25',
  status: 'success',
  receiptId: 'RCPT-1',
}

describe('useFeeStore', () => {
  beforeEach(() => {
    useFeeStore.setState({ feeCategories: [], transactions: [] })
    vi.restoreAllMocks()
  })

  it('loadFees populates feeCategories from the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [sampleFee] }) as unknown as typeof fetch

    await useFeeStore.getState().loadFees()
    expect(useFeeStore.getState().feeCategories).toEqual([sampleFee])
  })

  it('addFee appends the created fee returned by the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => sampleFee }) as unknown as typeof fetch

    await useFeeStore.getState().addFee({
      name: 'Lab Fee',
      type: 'custom',
      amount: 750,
      appliesTo: 'all',
      targetIds: [],
      dueDate: '2026-09-01',
    })
    expect(useFeeStore.getState().feeCategories).toEqual([sampleFee])
  })

  it('updateFee replaces the matching fee with the API response', async () => {
    useFeeStore.setState({ feeCategories: [sampleFee] })
    const updated = { ...sampleFee, amount: 900 }
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => updated }) as unknown as typeof fetch

    await useFeeStore.getState().updateFee('fee-1', { amount: 900 })
    expect(useFeeStore.getState().feeCategories).toEqual([updated])
  })

  it('deleteFee removes the fee on a successful response', async () => {
    useFeeStore.setState({ feeCategories: [sampleFee] })
    global.fetch = vi.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch

    await useFeeStore.getState().deleteFee('fee-1')
    expect(useFeeStore.getState().feeCategories).toHaveLength(0)
  })

  it('addFee throws and leaves state unchanged when the API returns an error', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: 'Name and a positive amount are required.' }),
    }) as unknown as typeof fetch

    await expect(
      useFeeStore.getState().addFee({
        name: '',
        type: 'custom',
        amount: 0,
        appliesTo: 'all',
        targetIds: [],
        dueDate: '2026-09-01',
      })
    ).rejects.toThrow('Name and a positive amount are required.')
    expect(useFeeStore.getState().feeCategories).toHaveLength(0)
  })

  it('loadTransactions populates transactions from the API', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [sampleTransaction] }) as unknown as typeof fetch

    await useFeeStore.getState().loadTransactions()
    expect(useFeeStore.getState().transactions).toEqual([sampleTransaction])
  })

  it('applyWaiver delegates to updateFee with the given waiver percent', async () => {
    useFeeStore.setState({ feeCategories: [sampleFee] })
    const waived = { ...sampleFee, discountPercent: 20 }
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => waived }) as unknown as typeof fetch

    await useFeeStore.getState().applyWaiver('fee-1', 20)

    expect(useFeeStore.getState().feeCategories).toEqual([waived])
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/fees/fee-1',
      expect.objectContaining({ method: 'PATCH', body: JSON.stringify({ discountPercent: 20 }) })
    )
  })

  describe('recordPayment', () => {
    it('optimistically inserts a pending transaction before the API responds, then reconciles it with the server response', async () => {
      let resolveFetch: (value: unknown) => void
      const pendingFetch = new Promise((resolve) => {
        resolveFetch = resolve
      })
      global.fetch = vi.fn().mockReturnValue(pendingFetch) as unknown as typeof fetch

      const call = useFeeStore.getState().recordPayment({ studentId: 's1', amount: 500, mode: 'upi' })

      // Synchronous portion of recordPayment runs before the first await, so
      // the optimistic entry is already in state even though the "server"
      // response hasn't arrived yet.
      expect(useFeeStore.getState().isReconciling).toBe(true)
      expect(useFeeStore.getState().transactions).toHaveLength(1)
      expect(useFeeStore.getState().transactions[0].status).toBe('pending')

      resolveFetch!({ ok: true, json: async () => sampleTransaction })
      await call

      expect(useFeeStore.getState().isReconciling).toBe(false)
      expect(useFeeStore.getState().transactions).toEqual([sampleTransaction])
    })

    it('rolls back the optimistic transaction if the API call fails', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Something went wrong.' }),
      }) as unknown as typeof fetch

      await expect(
        useFeeStore.getState().recordPayment({ studentId: 's1', amount: 500, mode: 'cash' })
      ).rejects.toThrow('Something went wrong.')

      expect(useFeeStore.getState().isReconciling).toBe(false)
      expect(useFeeStore.getState().transactions).toHaveLength(0)
    })
  })

  describe('reactive derived aggregates', () => {
    it('recomputes totalFeeCatalogValue, totalCollected, and collectionRiskScore whenever feeCategories or transactions change', () => {
      useFeeStore.setState({
        feeCategories: [{ ...sampleFee, amount: 1000, discountPercent: undefined }],
        transactions: [{ ...sampleTransaction, amount: 200, status: 'success' }],
      })

      const state = useFeeStore.getState()
      expect(state.totalFeeCatalogValue).toBe(1000)
      expect(state.totalCollected).toBe(200)
      expect(state.collectionRiskScore).toBe('HIGH') // 200/1000 = 20% collected

      useFeeStore.setState({
        transactions: [{ ...sampleTransaction, amount: 900, status: 'success' }],
      })
      expect(useFeeStore.getState().collectionRiskScore).toBe('LOW') // 900/1000 = 90% collected
    })

    it('applies fee discounts to totalFeeCatalogValue and excludes non-success transactions from totalCollected', () => {
      useFeeStore.setState({
        feeCategories: [{ ...sampleFee, amount: 1000, discountPercent: 10 }],
        transactions: [
          { ...sampleTransaction, id: 't1', amount: 300, status: 'success' },
          { ...sampleTransaction, id: 't2', amount: 400, status: 'pending' },
        ],
      })

      const state = useFeeStore.getState()
      expect(state.totalFeeCatalogValue).toBe(900) // 1000 * (1 - 10%)
      expect(state.totalCollected).toBe(300) // pending transaction excluded
    })
  })
})
