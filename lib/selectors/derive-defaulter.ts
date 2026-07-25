import { deriveUrgency } from '@/lib/mock-data/urgency'
import type { UrgencyTier } from '@/lib/types'

export interface FeeAssignmentRow {
  id: string
  studentId: string
  amountDue: number
  amountPaid: number
  dueDate: string
}

export interface DerivedDefaulter {
  id: string
  studentId: string
  amountDue: number
  daysOverdue: number
  urgency: UrgencyTier
}

export function deriveDefaulters(assignments: FeeAssignmentRow[], today: Date = new Date()): DerivedDefaulter[] {
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const defaulters: DerivedDefaulter[] = []

  for (const assignment of assignments) {
    const outstanding = assignment.amountDue - assignment.amountPaid
    if (outstanding <= 0) continue

    const due = new Date(assignment.dueDate)
    const dueMidnight = new Date(due.getFullYear(), due.getMonth(), due.getDate())
    const daysOverdue = Math.floor((todayMidnight.getTime() - dueMidnight.getTime()) / (1000 * 60 * 60 * 24))
    if (daysOverdue <= 0) continue

    defaulters.push({
      id: assignment.id,
      studentId: assignment.studentId,
      amountDue: outstanding,
      daysOverdue,
      urgency: deriveUrgency(daysOverdue),
    })
  }

  return defaulters
}
