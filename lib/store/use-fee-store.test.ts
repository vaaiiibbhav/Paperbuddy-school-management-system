import { describe, it, expect, beforeEach } from 'vitest'
import { useFeeStore } from './use-fee-store'

describe('useFeeStore', () => {
  beforeEach(() => {
    useFeeStore.setState({ feeCategories: [] })
  })

  it('adds a fee category with a generated id', () => {
    useFeeStore.getState().addFee({
      name: 'Lab Fee',
      type: 'custom',
      amount: 750,
      appliesTo: 'all',
      targetIds: [],
      dueDate: '2026-09-01',
    })
    const { feeCategories } = useFeeStore.getState()
    expect(feeCategories).toHaveLength(1)
    expect(feeCategories[0].name).toBe('Lab Fee')
    expect(feeCategories[0].id).toMatch(/^fee-/)
  })

  it('updates an existing fee category', () => {
    useFeeStore.setState({
      feeCategories: [
        { id: 'fee-1', name: 'Old Name', type: 'custom', amount: 100, appliesTo: 'all', targetIds: [], dueDate: '2026-09-01' },
      ],
    })
    useFeeStore.getState().updateFee('fee-1', { name: 'New Name', amount: 200 })
    const [category] = useFeeStore.getState().feeCategories
    expect(category.name).toBe('New Name')
    expect(category.amount).toBe(200)
  })

  it('deletes a fee category', () => {
    useFeeStore.setState({
      feeCategories: [
        { id: 'fee-1', name: 'To Delete', type: 'custom', amount: 100, appliesTo: 'all', targetIds: [], dueDate: '2026-09-01' },
      ],
    })
    useFeeStore.getState().deleteFee('fee-1')
    expect(useFeeStore.getState().feeCategories).toHaveLength(0)
  })
})
