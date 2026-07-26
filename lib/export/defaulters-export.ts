import { toCsv } from './csv'
import type { CsvColumn } from './csv'
import type { RiskAssessment } from '@/lib/selectors/risk-assessment'
import type { Student, SchoolClass, FeeType } from '@/lib/types'

export interface DefaulterExportRow {
  studentName: string
  className: string
  feeCategory: string
  outstandingAmount: number
  daysOverdue: number
  riskLevel: string
}

const FEE_TYPE_LABEL: Record<FeeType, string> = {
  tuition: 'Tuition',
  transport: 'Transport',
  late: 'Late Fee',
  custom: 'Custom',
}

export const DEFAULTER_EXPORT_COLUMNS: CsvColumn<DefaulterExportRow>[] = [
  { key: 'studentName', label: 'Student' },
  { key: 'className', label: 'Class' },
  { key: 'feeCategory', label: 'Fee Category' },
  { key: 'outstandingAmount', label: 'Outstanding Amount' },
  { key: 'daysOverdue', label: 'Days Overdue' },
  { key: 'riskLevel', label: 'Risk Level' },
]

export function buildDefaulterExportRows(
  assessments: RiskAssessment[],
  studentById: Map<string, Student>,
  classById: Map<string, SchoolClass>
): DefaulterExportRow[] {
  return assessments.map((assessment) => {
    const student = studentById.get(assessment.studentId)
    const schoolClass = student ? classById.get(student.classId) : undefined
    return {
      studentName: student?.name ?? 'Unknown student',
      className: schoolClass ? `${schoolClass.name} - ${schoolClass.section}` : '—',
      feeCategory: FEE_TYPE_LABEL[assessment.feeType],
      outstandingAmount: assessment.outstandingAmount,
      daysOverdue: assessment.daysOverdue,
      riskLevel: assessment.riskLevel,
    }
  })
}

export function defaultersToCsv(rows: DefaulterExportRow[]): string {
  return toCsv(rows, DEFAULTER_EXPORT_COLUMNS)
}
