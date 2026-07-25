import { create } from 'zustand'
import type { SchoolClass } from '@/lib/types'

interface DateRange {
  from: string | null
  to: string | null
}

interface FilterState {
  schoolId: string
  classId: string | null
  dateRange: DateRange
  setSchool: (schoolId: string) => void
  setClass: (classId: string | null) => void
  setDateRange: (range: DateRange) => void
  resetFilters: () => void
}

export const useFilterStore = create<FilterState>((set) => ({
  schoolId: '',
  classId: null,
  dateRange: { from: null, to: null },
  setSchool: (schoolId) => set({ schoolId, classId: null }),
  setClass: (classId) => set({ classId }),
  setDateRange: (dateRange) => set({ dateRange }),
  resetFilters: () => set({ schoolId: '', classId: null, dateRange: { from: null, to: null } }),
}))

export function classesForSchool(classes: SchoolClass[], schoolId: string) {
  return classes.filter((c) => c.schoolId === schoolId)
}
