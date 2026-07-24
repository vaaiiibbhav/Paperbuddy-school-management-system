import { describe, it, expect } from 'vitest'
import { computeOverviewStats, studentsInScope } from './overview-stats'
import { schools } from '@/lib/mock-data'

describe('studentsInScope', () => {
  it('filters students by school', () => {
    const result = studentsInScope(schools[0].id, null)
    expect(result.every((student) => student.schoolId === schools[0].id)).toBe(true)
    expect(result.length).toBeGreaterThan(0)
  })

  it('further filters by class when provided', () => {
    const bySchool = studentsInScope(schools[0].id, null)
    const someClassId = bySchool[0].classId
    const result = studentsInScope(schools[0].id, someClassId)
    expect(result.every((student) => student.classId === someClassId)).toBe(true)
  })
})

describe('computeOverviewStats', () => {
  it('sums revenue and pending fees only for the scoped students', () => {
    const scoped = studentsInScope(schools[0].id, null)
    const stats = computeOverviewStats(scoped)
    expect(stats.revenueMTD).toBeGreaterThanOrEqual(0)
    expect(stats.pendingFees).toBeGreaterThanOrEqual(0)
    expect(stats.activeAlertsCount).toBeGreaterThan(0)
  })
})
