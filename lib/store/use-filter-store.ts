import { create } from 'zustand'
import { schools, classes } from '@/lib/mock-data'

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

const DEFAULT_SCHOOL_ID = schools[0].id

export const useFilterStore = create<FilterState>((set) => ({
  schoolId: DEFAULT_SCHOOL_ID,
  classId: null,
  dateRange: { from: null, to: null },
  setSchool: (schoolId) => set({ schoolId, classId: null }),
  setClass: (classId) => set({ classId }),
  setDateRange: (dateRange) => set({ dateRange }),
  resetFilters: () => set({ schoolId: DEFAULT_SCHOOL_ID, classId: null, dateRange: { from: null, to: null } }),
}))

export function classesForSchool(schoolId: string) {
  return classes.filter((c) => c.schoolId === schoolId)
}
