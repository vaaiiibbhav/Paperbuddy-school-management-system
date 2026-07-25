'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useFeeStore } from '@/lib/store/use-fee-store'
import type { FeeCategory, FeeType, FeeAppliesTo } from '@/lib/types'

interface FeeCrudModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  fee: FeeCategory | null
}

interface FormState {
  name: string
  type: FeeType
  amount: string
  appliesTo: FeeAppliesTo
  discountPercent: string
  penaltyPercent: string
  dueDate: string
}

const EMPTY_FORM: FormState = {
  name: '',
  type: 'custom',
  amount: '',
  appliesTo: 'all',
  discountPercent: '',
  penaltyPercent: '',
  dueDate: '',
}

export function FeeCrudModal({ open, onOpenChange, fee }: FeeCrudModalProps) {
  const addFee = useFeeStore((state) => state.addFee)
  const updateFee = useFeeStore((state) => state.updateFee)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [error, setError] = useState<string | null>(null)
  // Track the previous `open` value so we can (re)initialize form state the
  // moment the modal transitions to open, without doing it in an Effect.
  // This mirrors React's recommended "adjusting state during render" pattern
  // for cases where an Effect would otherwise just re-derive state from props.
  const [prevOpen, setPrevOpen] = useState(open)

  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setForm(
        fee
          ? {
              name: fee.name,
              type: fee.type,
              amount: String(fee.amount),
              appliesTo: fee.appliesTo,
              discountPercent: fee.discountPercent ? String(fee.discountPercent) : '',
              penaltyPercent: fee.penaltyPercent ? String(fee.penaltyPercent) : '',
              dueDate: fee.dueDate,
            }
          : EMPTY_FORM
      )
      setError(null)
    }
  }

  async function handleSubmit() {
    if (!form.name.trim() || !form.amount || Number(form.amount) <= 0) {
      setError('Name and a positive amount are required.')
      return
    }

    const payload = {
      name: form.name.trim(),
      type: form.type,
      amount: Number(form.amount),
      appliesTo: form.appliesTo,
      targetIds: fee?.targetIds ?? [],
      discountPercent: form.discountPercent ? Number(form.discountPercent) : undefined,
      penaltyPercent: form.penaltyPercent ? Number(form.penaltyPercent) : undefined,
      dueDate: form.dueDate || new Date().toISOString().slice(0, 10),
    }

    try {
      if (fee) {
        await updateFee(fee.id, payload)
        toast.success('Fee category updated')
      } else {
        await addFee(payload)
        toast.success('Fee category created')
      }
      onOpenChange(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-white/10 bg-[#0B0F19] sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-slate-100">{fee ? 'Edit Fee Category' : 'Create Fee Category'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="fee-name">Name</Label>
            <Input id="fee-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Lab Fee" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(value) => setForm({ ...form, type: value as FeeType })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="tuition">Tuition</SelectItem>
                  <SelectItem value="transport">Transport</SelectItem>
                  <SelectItem value="late">Late Fee</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fee-amount">Amount (₹)</Label>
              <Input id="fee-amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="8000" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Applies to</Label>
            <Select value={form.appliesTo} onValueChange={(value) => setForm({ ...form, appliesTo: value as FeeAppliesTo })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All students</SelectItem>
                <SelectItem value="class">Specific classes</SelectItem>
                <SelectItem value="student">Specific students</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="fee-discount">Discount %</Label>
              <Input id="fee-discount" type="number" value={form.discountPercent} onChange={(e) => setForm({ ...form, discountPercent: e.target.value })} placeholder="0" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fee-penalty">Penalty %</Label>
              <Input id="fee-penalty" type="number" value={form.penaltyPercent} onChange={(e) => setForm({ ...form, penaltyPercent: e.target.value })} placeholder="0" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="fee-due-date">Due date</Label>
            <Input id="fee-due-date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </div>

          {error && <p className="text-sm text-rose-400">{error}</p>}
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSubmit}>{fee ? 'Save Changes' : 'Create Fee'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
