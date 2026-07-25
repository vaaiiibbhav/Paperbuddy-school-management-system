'use client'

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { formatCurrency, formatDate } from '@/lib/format'
import type { Transaction, PaymentMode } from '@/lib/types'

const MODE_LABEL: Record<PaymentMode, string> = { upi: 'UPI', cash: 'Cash', cheque: 'Cheque' }

interface ReceiptPreviewModalProps {
  transaction: Transaction | null
  onOpenChange: (open: boolean) => void
}

export function ReceiptPreviewModal({ transaction, onOpenChange }: ReceiptPreviewModalProps) {
  const student = useReferenceDataStore((state) =>
    transaction ? state.students.find((s) => s.id === transaction.studentId) : undefined
  )

  return (
    <Dialog open={!!transaction} onOpenChange={onOpenChange}>
      <DialogContent className="border-white/10 bg-[#0B0F19] sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-slate-100">Payment Receipt</DialogTitle>
        </DialogHeader>
        {transaction && (
          <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Receipt ID</span><span className="text-slate-200">{transaction.receiptId}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Student</span><span className="text-slate-200">{student?.name}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Mode</span><span className="text-slate-200">{MODE_LABEL[transaction.mode]}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Date</span><span className="text-slate-200">{formatDate(transaction.date)}</span></div>
            <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold"><span className="text-slate-300">Amount</span><span className="text-slate-100">{formatCurrency(transaction.amount)}</span></div>
          </div>
        )}
        <DialogFooter>
          <Button className="gap-1.5" disabled>
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
