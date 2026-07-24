import type { Transaction, PaymentMode } from '@/lib/types'
import { students } from './students'

const MODES: PaymentMode[] = ['upi', 'cash', 'cheque']

export const transactions: Transaction[] = Array.from({ length: 60 }, (_, i) => {
  const student = students[(i * 7) % students.length]
  const day = (i % 28) + 1
  return {
    id: `txn-${i}`,
    studentId: student.id,
    mode: MODES[i % MODES.length],
    amount: 1000 + ((i * 271) % 8000),
    date: `2026-07-${day.toString().padStart(2, '0')}`,
    status: 'success' as const,
    receiptId: `RCPT-2026-${(1000 + i).toString()}`,
  }
})
