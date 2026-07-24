import { describe, it, expect } from 'vitest'
import { schools, classes, students, defaulters, transactions } from './index'

describe('mock data seeds', () => {
  it('every class references an existing school', () => {
    const schoolIds = new Set(schools.map((s) => s.id))
    expect(classes.every((c) => schoolIds.has(c.schoolId))).toBe(true)
  })

  it('every student references an existing class', () => {
    const classIds = new Set(classes.map((c) => c.id))
    expect(students.every((s) => classIds.has(s.classId))).toBe(true)
  })

  it('every defaulter references an existing student and has a consistent urgency tier', () => {
    const studentIds = new Set(students.map((s) => s.id))
    for (const defaulter of defaulters) {
      expect(studentIds.has(defaulter.studentId)).toBe(true)
      if (defaulter.daysOverdue > 90) expect(defaulter.urgency).toBe('high')
      else if (defaulter.daysOverdue > 30) expect(defaulter.urgency).toBe('medium')
      else expect(defaulter.urgency).toBe('low')
    }
  })

  it('every transaction references an existing student', () => {
    const studentIds = new Set(students.map((s) => s.id))
    expect(transactions.every((t) => studentIds.has(t.studentId))).toBe(true)
  })

  it('has a realistic-scale dataset', () => {
    expect(students.length).toBeGreaterThanOrEqual(100)
    expect(defaulters.length).toBeGreaterThanOrEqual(20)
    expect(transactions.length).toBeGreaterThanOrEqual(40)
  })
})
