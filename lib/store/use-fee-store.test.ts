import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useFeeStore } from './use-fee-store'
import type { FeeCategory } from '@/lib/types'

const sampleFee: FeeCategory = {
  id: 'fee-1',
  name: 'Lab Fee',
  type: 'custom',
  amount: 750,
  appliesTo: 'all',
  targetIds: [],
  dueDate: '2026-09-01',
}

describe('useFeeStore', () => {
  beforeEach(() => {
    useFeeStore.setState({ feeCategories: [] })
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
})
