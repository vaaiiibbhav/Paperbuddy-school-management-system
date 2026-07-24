import type { SchoolClass } from '@/lib/types'
import { schools } from './schools'

const GRADES = ['1', '2', '3', '4', '5']

export const classes: SchoolClass[] = schools.flatMap((school, schoolIndex) =>
  GRADES.map((grade, gradeIndex) => ({
    id: `cls-${schoolIndex}-${gradeIndex}`,
    schoolId: school.id,
    name: `Grade ${grade}`,
    section: 'A',
  }))
)
