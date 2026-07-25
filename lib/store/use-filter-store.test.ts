import { describe, it, expect } from 'vitest'
import { useFilterStore, classesForSchool } from './use-filter-store'
import type { SchoolClass } from '@/lib/types'

const testClasses: SchoolClass[] = [
  { id: 'c1', schoolId: 'sch-1', name: 'Grade 1', section: 'A' },
  { id: 'c2', schoolId: 'sch-2', name: 'Grade 1', section: 'A' },
]

describe('classesForSchool', () => {
  it('returns only classes belonging to the given school', () => {
    expect(classesForSchool(testClasses, 'sch-1')).toEqual([testClasses[0]])
  })
})

describe('useFilterStore', () => {
  it('resets classId when the school changes', () => {
    useFilterStore.getState().setClass('some-class-id')
    useFilterStore.getState().setSchool('sch-2')
    const state = useFilterStore.getState()
    expect(state.schoolId).toBe('sch-2')
    expect(state.classId).toBeNull()
  })

  it('resetFilters clears school, class, and date range', () => {
    useFilterStore.getState().setSchool('sch-3')
    useFilterStore.getState().setDateRange({ from: '2026-01-01', to: '2026-01-31' })
    useFilterStore.getState().resetFilters()
    const state = useFilterStore.getState()
    expect(state.schoolId).toBe('')
    expect(state.classId).toBeNull()
    expect(state.dateRange).toEqual({ from: null, to: null })
  })
})
