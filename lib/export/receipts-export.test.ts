import { describe, it, expect } from 'vitest'
import { buildReceiptExportRows, receiptsToCsv } from './receipts-export'
import type { Transaction, Student } from '@/lib/types'

describe('buildReceiptExportRows', () => {
  const students: Student[] = [{ id: 's1', name: 'Aarav Sharma', classId: 'c1', schoolId: 'sch1', guardianContact: '+91' }]
  const studentById = new Map(students.map((s) => [s.id, s]))

  const transactions: Transaction[] = [
    { id: 't1', studentId: 's1', mode: 'upi', amount: 1000, date: '2026-07-25', status: 'success', receiptId: 'RCPT-1001' },
  ]

  it('resolves the student name and a human-readable payment mode', () => {
    const rows = buildReceiptExportRows(transactions, studentById)
    expect(rows[0].studentName).toBe('Aarav Sharma')
    expect(rows[0].mode).toBe('UPI')
    expect(rows[0].receiptId).toBe('RCPT-1001')
    expect(rows[0].amount).toBe(1000)
    expect(rows[0].status).toBe('success')
  })

  it('falls back to "Unknown student" when the student cannot be found', () => {
    const rows = buildReceiptExportRows([{ ...transactions[0], studentId: 'missing' }], studentById)
    expect(rows[0].studentName).toBe('Unknown student')
  })
})

describe('receiptsToCsv', () => {
  it('produces a CSV with a header row and one line per receipt', () => {
    const csv = receiptsToCsv([
      {
        receiptId: 'RCPT-1001',
        studentName: 'Aarav Sharma',
        amount: 1000,
        mode: 'UPI',
        date: '25 Jul 2026',
        status: 'success',
      },
    ])
    expect(csv).toBe(
      'Receipt ID,Student,Amount,Mode,Date,Status\r\nRCPT-1001,Aarav Sharma,1000,UPI,25 Jul 2026,success'
    )
  })
})
