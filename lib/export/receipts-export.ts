import { toCsv } from './csv'
import type { CsvColumn } from './csv'
import { formatDate } from '@/lib/format'
import type { Transaction, Student, PaymentMode } from '@/lib/types'

export interface ReceiptExportRow {
  receiptId: string
  studentName: string
  amount: number
  mode: string
  date: string
  status: string
}

const MODE_LABEL: Record<PaymentMode, string> = {
  upi: 'UPI',
  cash: 'Cash',
  cheque: 'Cheque',
}

export const RECEIPT_EXPORT_COLUMNS: CsvColumn<ReceiptExportRow>[] = [
  { key: 'receiptId', label: 'Receipt ID' },
  { key: 'studentName', label: 'Student' },
  { key: 'amount', label: 'Amount' },
  { key: 'mode', label: 'Mode' },
  { key: 'date', label: 'Date' },
  { key: 'status', label: 'Status' },
]

export function buildReceiptExportRows(transactions: Transaction[], studentById: Map<string, Student>): ReceiptExportRow[] {
  return transactions.map((txn) => ({
    receiptId: txn.receiptId,
    studentName: studentById.get(txn.studentId)?.name ?? 'Unknown student',
    amount: txn.amount,
    mode: MODE_LABEL[txn.mode],
    date: formatDate(txn.date),
    status: txn.status,
  }))
}

export function receiptsToCsv(rows: ReceiptExportRow[]): string {
  return toCsv(rows, RECEIPT_EXPORT_COLUMNS)
}
