import type { Student } from '@/lib/types'
import { classes } from './classes'

const FIRST_NAMES = [
  'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan',
  'Krishna', 'Ishaan', 'Ananya', 'Diya', 'Saanvi', 'Aadhya', 'Kiara',
  'Myra', 'Anika', 'Navya', 'Riya', 'Prisha',
]

const LAST_NAMES = [
  'Sharma', 'Verma', 'Gupta', 'Kumar', 'Singh', 'Patel', 'Reddy', 'Nair', 'Iyer', 'Menon',
]

export const students: Student[] = classes.flatMap((schoolClass, classIndex) =>
  Array.from({ length: 10 }, (_, seatIndex) => {
    const globalIndex = classIndex * 10 + seatIndex
    const firstName = FIRST_NAMES[globalIndex % FIRST_NAMES.length]
    const lastName = LAST_NAMES[globalIndex % LAST_NAMES.length]
    return {
      id: `stu-${globalIndex}`,
      name: `${firstName} ${lastName}`,
      classId: schoolClass.id,
      schoolId: schoolClass.schoolId,
      guardianContact: `+91 9${(100000000 + globalIndex * 137).toString().slice(0, 9)}`,
    }
  })
)
