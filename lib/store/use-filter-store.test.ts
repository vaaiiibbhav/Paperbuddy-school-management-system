import { describe, it, expect } from 'vitest'
import { useFilterStore, classesForSchool } from './use-filter-store'
import { schools } from '@/lib/mock-data'

describe('classesForSchool', () => {
  it('returns only classes belonging to the given school', () => {
    const result = classesForSchool(schools[0].id)
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((c) => c.schoolId === schools[0].id)).toBe(true)
  })
})

describe('useFilterStore', () => {
  it('resets classId when the school changes', () => {
    useFilterStore.getState().setClass('some-class-id')
    useFilterStore.getState().setSchool(schools[1].id)
    const state = useFilterStore.getState()
    expect(state.schoolId).toBe(schools[1].id)
    expect(state.classId).toBeNull()
  })

  it('resetFilters restores the default school and clears class/date range', () => {
    useFilterStore.getState().setSchool(schools[2].id)
    useFilterStore.getState().setDateRange({ from: '2026-01-01', to: '2026-01-31' })
    useFilterStore.getState().resetFilters()
    const state = useFilterStore.getState()
    expect(state.schoolId).toBe(schools[0].id)
    expect(state.classId).toBeNull()
    expect(state.dateRange).toEqual({ from: null, to: null })
  })
})
