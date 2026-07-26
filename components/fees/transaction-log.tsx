'use client'

import { useMemo, useState } from 'react'
import { ReceiptText, Download } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { StatusBadge } from '@/components/shared/status-badge'
import { EmptyState } from '@/components/shared/empty-state'
import { Button } from '@/components/ui/button'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { formatCurrency, formatDate } from '@/lib/format'
import { downloadCsv } from '@/lib/export/csv'
import { buildReceiptExportRows, receiptsToCsv } from '@/lib/export/receipts-export'
import type { Transaction, PaymentMode } from '@/lib/types'
import { ReceiptPreviewModal } from './receipt-preview-modal'

const MODE_LABEL: Record<PaymentMode, string> = { upi: 'UPI', cash: 'Cash', cheque: 'Cheque' }

interface TransactionLogProps {
  transactions: Transaction[]
}

export function TransactionLog({ transactions }: TransactionLogProps) {
  const students = useReferenceDataStore((state) => state.students)
  const [selected, setSelected] = useState<Transaction | null>(null)
  const studentById = useMemo(() => new Map(students.map((s) => [s.id, s])), [students])

  function handleExport() {
    const rows = buildReceiptExportRows(transactions, studentById)
    downloadCsv(`receipts-${new Date().toISOString().slice(0, 10)}.csv`, receiptsToCsv(rows))
  }

  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No transactions for this selection"
        description="Try a different school or class in the filters above."
        icon={ReceiptText}
      />
    )
  }

  return (
    <>
      <div className="mb-3 flex justify-end">
        <Button variant="outline" size="sm" onClick={handleExport} className="gap-1.5">
          <Download className="h-3.5 w-3.5" /> Export Receipts CSV
        </Button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-slate-400">Student</TableHead>
              <TableHead className="text-slate-400">Mode</TableHead>
              <TableHead className="text-slate-400">Amount</TableHead>
              <TableHead className="text-slate-400">Date</TableHead>
              <TableHead className="text-slate-400">Receipt</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.slice(0, 20).map((txn) => {
              const student = students.find((s) => s.id === txn.studentId)
              return (
                <TableRow key={txn.id} className="border-white/5">
                  <TableCell className="text-slate-200">{student?.name ?? 'Unknown'}</TableCell>
                  <TableCell><StatusBadge label={MODE_LABEL[txn.mode]} tone="info" /></TableCell>
                  <TableCell className="text-slate-200">{formatCurrency(txn.amount)}</TableCell>
                  <TableCell className="text-slate-400">{formatDate(txn.date)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={() => setSelected(txn)}>
                      {txn.receiptId}
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
      <ReceiptPreviewModal transaction={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </>
  )
}
