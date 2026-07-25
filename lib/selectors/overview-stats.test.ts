import { describe, it, expect } from 'vitest'
import { computeOverviewStats, studentsInScope } from './overview-stats'
import type { Student, Transaction, Defaulter } from '@/lib/types'

const testStudents: Student[] = [
  { id: 's1', schoolId: 'sch-1', classId: 'c1', name: 'A', guardianContact: '+91' },
  { id: 's2', schoolId: 'sch-1', classId: 'c2', name: 'B', guardianContact: '+91' },
  { id: 's3', schoolId: 'sch-2', classId: 'c3', name: 'C', guardianContact: '+91' },
]

describe('studentsInScope', () => {
  it('filters students by school', () => {
    const result = studentsInScope(testStudents, 'sch-1', null)
    expect(result).toHaveLength(2)
    expect(result.every((student) => student.schoolId === 'sch-1')).toBe(true)
  })

  it('further filters by class when provided', () => {
    expect(studentsInScope(testStudents, 'sch-1', 'c1')).toEqual([testStudents[0]])
  })
})

describe('computeOverviewStats', () => {
  const transactions: Transaction[] = [
    { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-01', status: 'success', receiptId: 'R1' },
    { id: 't2', studentId: 's3', mode: 'cash', amount: 500, date: '2026-07-02', status: 'success', receiptId: 'R2' },
  ]
  const defaulters: Defaulter[] = [
    { id: 'd1', studentId: 's1', amountDue: 200, daysOverdue: 10, urgency: 'low' },
    { id: 'd2', studentId: 's3', amountDue: 300, daysOverdue: 40, urgency: 'medium' },
  ]

  it('sums revenue and pending fees only for the scoped students', () => {
    const scoped = studentsInScope(testStudents, 'sch-1', null)
    const stats = computeOverviewStats(scoped, transactions, defaulters)
    expect(stats.revenueMTD).toBe(1000)
    expect(stats.pendingFees).toBe(200)
  })

  it('excludes transactions and defaulters outside the scope', () => {
    const scoped = studentsInScope(testStudents, 'sch-2', null)
    const stats = computeOverviewStats(scoped, transactions, defaulters)
    expect(stats.revenueMTD).toBe(500)
    expect(stats.pendingFees).toBe(300)
  })

  it('uses the provided activeAlerts length for the alert count', () => {
    const scoped = studentsInScope(testStudents, 'sch-1', null)
    const stats = computeOverviewStats(scoped, transactions, defaulters, [
      { id: 'a1', message: 'test', severity: 'high' },
    ])
    expect(stats.activeAlertsCount).toBe(1)
  })
})
