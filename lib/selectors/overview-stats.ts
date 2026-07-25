import { attendanceSummary, alerts } from '@/lib/mock-data'
import type { Alert } from '@/lib/mock-data/alerts'
import type { Student, Transaction, Defaulter } from '@/lib/types'

export interface OverviewStats {
  revenueMTD: number
  pendingFees: number
  attendancePercent: number
  activeAlertsCount: number
}

export function studentsInScope(students: Student[], schoolId: string, classId: string | null): Student[] {
  return students.filter(
    (student) => student.schoolId === schoolId && (classId ? student.classId === classId : true)
  )
}

/**
 * `activeAlerts` defaults to the full seed list, but callers pass the alerts that are
 * still undismissed (see `useAlertStore`) so the "Active Alerts" stat card matches the
 * alert strip.
 */
export function computeOverviewStats(
  scopedStudents: Student[],
  transactions: Transaction[],
  defaulters: Defaulter[],
  activeAlerts: Alert[] = alerts
): OverviewStats {
  const scopedStudentIds = new Set(scopedStudents.map((student) => student.id))
  const scopedTransactions = transactions.filter((txn) => scopedStudentIds.has(txn.studentId))
  const scopedDefaulters = defaulters.filter((defaulter) => scopedStudentIds.has(defaulter.studentId))

  return {
    revenueMTD: scopedTransactions.reduce((sum, txn) => sum + txn.amount, 0),
    pendingFees: scopedDefaulters.reduce((sum, defaulter) => sum + defaulter.amountDue, 0),
    attendancePercent: attendanceSummary.overallPercent,
    activeAlertsCount: activeAlerts.length,
  }
}
