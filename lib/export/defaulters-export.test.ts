import { describe, it, expect } from 'vitest'
import { buildDefaulterExportRows, defaultersToCsv } from './defaulters-export'
import type { RiskAssessment } from '@/lib/selectors/risk-assessment'
import type { Student, SchoolClass } from '@/lib/types'

describe('buildDefaulterExportRows', () => {
  const students: Student[] = [{ id: 's1', name: 'Aarav Sharma', classId: 'c1', schoolId: 'sch1', guardianContact: '+91' }]
  const classes: SchoolClass[] = [{ id: 'c1', schoolId: 'sch1', name: 'Grade 5', section: 'A' }]
  const studentById = new Map(students.map((s) => [s.id, s]))
  const classById = new Map(classes.map((c) => [c.id, c]))

  const assessments: RiskAssessment[] = [
    {
      id: 'a1',
      studentId: 's1',
      feeType: 'tuition',
      outstandingAmount: 1500,
      daysOverdue: 45,
      riskLevel: 'MEDIUM',
      recommendation: '₹1,500 still pending — send a friendly WhatsApp reminder.',
    },
  ]

  it('resolves student name, class label, and readable fee category', () => {
    const rows = buildDefaulterExportRows(assessments, studentById, classById)
    expect(rows).toEqual([
      {
        studentName: 'Aarav Sharma',
        className: 'Grade 5 - A',
        feeCategory: 'Tuition',
        outstandingAmount: 1500,
        daysOverdue: 45,
        riskLevel: 'MEDIUM',
      },
    ])
  })

  it('falls back gracefully when the student or class cannot be found', () => {
    const rows = buildDefaulterExportRows(
      [{ ...assessments[0], studentId: 'missing' }],
      studentById,
      classById
    )
    expect(rows[0].studentName).toBe('Unknown student')
    expect(rows[0].className).toBe('—')
  })
})

describe('defaultersToCsv', () => {
  it('produces a CSV with a header row and one line per defaulter', () => {
    const csv = defaultersToCsv([
      {
        studentName: 'Aarav Sharma',
        className: 'Grade 5 - A',
        feeCategory: 'Tuition',
        outstandingAmount: 1500,
        daysOverdue: 45,
        riskLevel: 'MEDIUM',
      },
    ])
    expect(csv).toBe(
      'Student,Class,Fee Category,Outstanding Amount,Days Overdue,Risk Level\r\nAarav Sharma,Grade 5 - A,Tuition,1500,45,MEDIUM'
    )
  })
})
