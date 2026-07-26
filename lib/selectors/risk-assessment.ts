import { formatCurrency } from '@/lib/format'
import type { FeeType } from '@/lib/types'

export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW'

export interface RiskAssessmentRow {
  id: string
  studentId: string
  feeType: FeeType
  amountDue: number
  amountPaid: number
  dueDate: string
}

export interface RiskAssessment {
  id: string
  studentId: string
  feeType: FeeType
  outstandingAmount: number
  daysOverdue: number
  riskLevel: RiskLevel
  recommendation: string
}

function daysOverdueFor(dueDate: string, today: Date): number {
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const due = new Date(dueDate)
  const dueMidnight = new Date(due.getFullYear(), due.getMonth(), due.getDate())
  return Math.floor((todayMidnight.getTime() - dueMidnight.getTime()) / (1000 * 60 * 60 * 24))
}

function buildRecommendation(riskLevel: RiskLevel, daysOverdue: number, outstandingAmount: number): string {
  if (riskLevel === 'HIGH') {
    return `${daysOverdue} day(s) overdue with ${formatCurrency(outstandingAmount)} outstanding — send an automated WhatsApp payment reminder with a discount code for early settlement.`
  }
  if (riskLevel === 'MEDIUM') {
    return `${formatCurrency(outstandingAmount)} still pending — send a friendly WhatsApp reminder before this account escalates to high risk.`
  }
  return 'On track — no action needed.'
}

export function assessRisk(assignments: RiskAssessmentRow[], today: Date = new Date()): RiskAssessment[] {
  const results: RiskAssessment[] = []

  for (const assignment of assignments) {
    const outstandingAmount = assignment.amountDue - assignment.amountPaid
    if (outstandingAmount <= 0) continue

    const daysOverdue = Math.max(0, daysOverdueFor(assignment.dueDate, today))
    const outstandingRatio = outstandingAmount / assignment.amountDue
    const isPartial = assignment.amountPaid > 0 && assignment.amountPaid < assignment.amountDue

    // The ">75% pending" rule only applies when a partial payment has actually
    // been made: a wholly-unpaid balance is trivially 100% outstanding, so
    // gating on `isPartial` here keeps that rule meaningful (a large,
    // partially-chipped-away balance) instead of it firing for every unpaid
    // fee regardless of how overdue it is.
    let riskLevel: RiskLevel
    if (daysOverdue > 60 || (isPartial && (outstandingRatio > 0.75 || daysOverdue > 0))) {
      riskLevel = 'HIGH'
    } else if (daysOverdue >= 15 || isPartial) {
      riskLevel = 'MEDIUM'
    } else {
      riskLevel = 'LOW'
    }

    results.push({
      id: assignment.id,
      studentId: assignment.studentId,
      feeType: assignment.feeType,
      outstandingAmount,
      daysOverdue,
      riskLevel,
      recommendation: buildRecommendation(riskLevel, daysOverdue, outstandingAmount),
    })
  }

  return results
}
