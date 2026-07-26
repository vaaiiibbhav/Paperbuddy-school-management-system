import { describe, it, expect } from 'vitest'
import { computeDashboardAnalytics } from './dashboard-analytics'
import type { AnalyticsFeeAssignmentRow, AnalyticsTransactionRow } from './dashboard-analytics'

const today = new Date('2026-07-25')

describe('computeDashboardAnalytics', () => {
  it('sums only successful transactions dated in the current month for collectedMTD', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'cash', amount: 500, date: '2026-07-15', status: 'pending' },
      { id: 't3', studentId: 's1', mode: 'cash', amount: 2000, date: '2026-06-15', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today)
    expect(result.collectedMTD).toBe(1000)
  })

  it('sums outstanding assignments due in the current month for pendingMTD, excluding fully paid ones', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 400, dueDate: '2026-07-05' },
      { id: 'a2', studentId: 's1', feeType: 'tuition', amountDue: 800, amountPaid: 800, dueDate: '2026-07-20' },
      { id: 'a3', studentId: 's1', feeType: 'tuition', amountDue: 500, amountPaid: 0, dueDate: '2026-08-01' },
    ]
    const result = computeDashboardAnalytics(assignments, [], today)
    expect(result.pendingMTD).toBe(600)
  })

  it('computes collectionRatePercent as collected / (collected + pending), and 0 when both are 0', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-05' },
    ]
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 3000, date: '2026-07-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics(assignments, transactions, today)
    expect(result.collectionRatePercent).toBeCloseTo(75, 5)
    expect(computeDashboardAnalytics([], [], today).collectionRatePercent).toBe(0)
  })

  it('computes momGrowthPercent against the previous calendar month, and null when the previous month collected 0', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1500, date: '2026-07-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-06-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today)
    expect(result.momGrowthPercent).toBeCloseTo(50, 5)
    expect(computeDashboardAnalytics([], [transactions[0]], today).momGrowthPercent).toBeNull()
  })

  it('scopes collectedAcademicYear/pendingAcademicYear to Apr 1 - Mar 31 and excludes dates outside it', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-05-01' },
      { id: 'a2', studentId: 's1', feeType: 'tuition', amountDue: 2000, amountPaid: 0, dueDate: '2026-02-01' },
    ]
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 500, date: '2026-04-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'upi', amount: 700, date: '2026-03-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics(assignments, transactions, today)
    expect(result.collectedAcademicYear).toBe(500)
    expect(result.pendingAcademicYear).toBe(1000)
  })

  it('returns paymentMethodBreakdown for all three modes, zero-filling modes with no transactions', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today)
    expect(result.paymentMethodBreakdown).toEqual(
      expect.arrayContaining([
        { mode: 'upi', amount: 1000 },
        { mode: 'cash', amount: 0 },
        { mode: 'cheque', amount: 0 },
      ])
    )
  })

  it('returns monthlyTrend for the requested number of trailing months in chronological order', () => {
    const transactions: AnalyticsTransactionRow[] = [
      { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-10', status: 'success' },
      { id: 't2', studentId: 's1', mode: 'upi', amount: 400, date: '2026-05-10', status: 'success' },
    ]
    const result = computeDashboardAnalytics([], transactions, today, 3)
    expect(result.monthlyTrend).toEqual([
      { month: '2026-05', collected: 400 },
      { month: '2026-06', collected: 0 },
      { month: '2026-07', collected: 1000 },
    ])
  })

  it('returns feeCategoryDistribution for all four fee types, zero-filling types with no assignments', () => {
    const assignments: AnalyticsFeeAssignmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-05' },
      { id: 'a2', studentId: 's1', feeType: 'transport', amountDue: 300, amountPaid: 300, dueDate: '2026-07-05' },
    ]
    const result = computeDashboardAnalytics(assignments, [], today)
    expect(result.feeCategoryDistribution).toEqual(
      expect.arrayContaining([
        { type: 'tuition', amount: 1000 },
        { type: 'transport', amount: 300 },
        { type: 'late', amount: 0 },
        { type: 'custom', amount: 0 },
      ])
    )
  })
})
