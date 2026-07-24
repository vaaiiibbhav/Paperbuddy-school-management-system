import type { Defaulter } from '@/lib/types'
import { students } from './students'
import { deriveUrgency } from './urgency'

const DAYS_OVERDUE_CYCLE = [6, 15, 32, 45, 91, 120, 8, 35, 95, 20]

export const defaulters: Defaulter[] = students
  .filter((_, index) => index % 4 === 0)
  .map((student, i) => {
    const daysOverdue = DAYS_OVERDUE_CYCLE[i % DAYS_OVERDUE_CYCLE.length]
    return {
      id: `def-${student.id}`,
      studentId: student.id,
      amountDue: 1000 + ((i * 317) % 6000),
      daysOverdue,
      urgency: deriveUrgency(daysOverdue),
    }
  })
