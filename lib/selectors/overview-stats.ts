import { transactions, defaulters, alerts, attendanceSummary, students as allStudents } from '@/lib/mock-data'
import type { Student } from '@/lib/types'

export interface OverviewStats {
  revenueMTD: number
  pendingFees: number
  attendancePercent: number
  activeAlertsCount: number
}

export function studentsInScope(schoolId: string, classId: string | null): Student[] {
  return allStudents.filter(
    (student) => student.schoolId === schoolId && (classId ? student.classId === classId : true)
  )
}

export function computeOverviewStats(scopedStudents: Student[]): OverviewStats {
  const scopedStudentIds = new Set(scopedStudents.map((student) => student.id))
  const scopedTransactions = transactions.filter((txn) => scopedStudentIds.has(txn.studentId))
  const scopedDefaulters = defaulters.filter((defaulter) => scopedStudentIds.has(defaulter.studentId))

  return {
    revenueMTD: scopedTransactions.reduce((sum, txn) => sum + txn.amount, 0),
    pendingFees: scopedDefaulters.reduce((sum, defaulter) => sum + defaulter.amountDue, 0),
    attendancePercent: attendanceSummary.overallPercent,
    activeAlertsCount: alerts.length,
  }
}
