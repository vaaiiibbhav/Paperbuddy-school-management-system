import { describe, it, expect } from 'vitest'
import { assessRisk } from './risk-assessment'
import type { RiskAssessmentRow } from './risk-assessment'

const today = new Date('2026-07-25')

describe('assessRisk', () => {
  it('excludes assignments that are fully paid', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 1000, dueDate: '2026-01-01' },
    ]
    expect(assessRisk(rows, today)).toHaveLength(0)
  })

  it('assigns HIGH when more than 60 days overdue', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-04-01' },
    ]
    expect(assessRisk(rows, today)[0].riskLevel).toBe('HIGH')
  })

  it('assigns HIGH when outstanding balance exceeds 75% of the assigned fee, even if not overdue by much', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 100, dueDate: '2026-07-20' },
    ]
    const result = assessRisk(rows, today)[0]
    expect(result.riskLevel).toBe('HIGH')
    expect(result.outstandingAmount).toBe(900)
  })

  it('assigns HIGH for a partial payment that is still overdue, even under the 60-day / 75% thresholds', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 400, dueDate: '2026-07-15' },
    ]
    const result = assessRisk(rows, today)[0]
    expect(result.riskLevel).toBe('HIGH')
    expect(result.daysOverdue).toBe(10)
  })

  it('assigns MEDIUM for 15-60 days overdue with no partial payment or high ratio', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-01' },
    ]
    const result = assessRisk(rows, today)[0]
    expect(result.riskLevel).toBe('MEDIUM')
    expect(result.daysOverdue).toBe(24)
  })

  it('assigns MEDIUM for a partial payment that is not yet overdue', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 300, dueDate: '2026-08-10' },
    ]
    const result = assessRisk(rows, today)[0]
    expect(result.riskLevel).toBe('MEDIUM')
    expect(result.daysOverdue).toBe(0)
  })

  it('assigns LOW for on-time, unpaid assignments less than 15 days overdue with no partial payment', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-20' },
    ]
    const result = assessRisk(rows, today)[0]
    expect(result.riskLevel).toBe('LOW')
    expect(result.daysOverdue).toBe(5)
  })

  it('gives HIGH and MEDIUM risk levels an actionable, amount-specific recommendation, and LOW a no-action message', () => {
    const rows: RiskAssessmentRow[] = [
      { id: 'a1', studentId: 's1', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-04-01' },
      { id: 'a2', studentId: 's2', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-01' },
      { id: 'a3', studentId: 's3', feeType: 'tuition', amountDue: 1000, amountPaid: 0, dueDate: '2026-07-20' },
    ]
    const results = assessRisk(rows, today)
    expect(results[0].recommendation).toMatch(/overdue/i)
    expect(results[1].recommendation).toMatch(/pending/i)
    expect(results[2].recommendation).toBe('On track — no action needed.')
  })
})
