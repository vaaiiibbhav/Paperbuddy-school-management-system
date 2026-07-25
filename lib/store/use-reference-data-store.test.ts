import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useReferenceDataStore } from './use-reference-data-store'
import type { School, SchoolClass, Student, Transaction } from '@/lib/types'

const schools: School[] = [{ id: 's1', name: 'Greenwood High' }]
const classes: SchoolClass[] = [{ id: 'c1', schoolId: 's1', name: '10', section: 'A' }]
const students: Student[] = [
  { id: 'st1', name: 'Asha Verma', classId: 'c1', schoolId: 's1', guardianContact: '+911234567890' },
]
const transactions: Transaction[] = [
  { id: 't1', studentId: 'st1', mode: 'upi', amount: 500, date: '2026-01-01', status: 'success', receiptId: 'r1' },
]

function bodyFor(url: string) {
  if (url === '/api/schools') return schools
  if (url === '/api/classes') return classes
  if (url === '/api/students') return students
  if (url === '/api/transactions') return transactions
  throw new Error(`unexpected url: ${url}`)
}

const INITIAL_STATE = {
  schools: [],
  classes: [],
  students: [],
  transactions: [],
  status: 'idle' as const,
  error: null,
}

describe('useReferenceDataStore', () => {
  beforeEach(() => {
    useReferenceDataStore.setState(INITIAL_STATE)
    vi.restoreAllMocks()
  })

  it('loadReferenceData resolves all four endpoints, populates state, and sets status to ready', async () => {
    global.fetch = vi.fn((url: string) =>
      Promise.resolve({ ok: true, status: 200, json: async () => bodyFor(url) })
    ) as unknown as typeof fetch

    await useReferenceDataStore.getState().loadReferenceData()

    const state = useReferenceDataStore.getState()
    expect(state.status).toBe('ready')
    expect(state.error).toBeNull()
    expect(state.schools).toEqual(schools)
    expect(state.classes).toEqual(classes)
    expect(state.students).toEqual(students)
    expect(state.transactions).toEqual(transactions)
  })

  it('loadReferenceData sets status to error and leaves arrays at their previous values when one fetch fails', async () => {
    global.fetch = vi.fn((url: string) => {
      if (url === '/api/students') {
        return Promise.resolve({
          ok: false,
          status: 500,
          json: async () => ({ error: 'Server error' }),
        })
      }
      return Promise.resolve({ ok: true, status: 200, json: async () => bodyFor(url) })
    }) as unknown as typeof fetch

    await useReferenceDataStore.getState().loadReferenceData()

    const state = useReferenceDataStore.getState()
    expect(state.status).toBe('error')
    expect(state.error).toBe('Server error')
    // Promise.all rejects as soon as one promise rejects, so the successful
    // responses' data must never be partially applied to state.
    expect(state.schools).toEqual([])
    expect(state.classes).toEqual([])
    expect(state.students).toEqual([])
    expect(state.transactions).toEqual([])
  })
})
