import { Pencil, Trash2 } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'
import { StatusBadge } from '@/components/shared/status-badge'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDate } from '@/lib/format'
import type { FeeCategory } from '@/lib/types'

const TYPE_LABEL: Record<FeeCategory['type'], string> = {
  tuition: 'Tuition',
  transport: 'Transport',
  late: 'Late Fee',
  custom: 'Custom',
}

interface FeeCategoryCardProps {
  fee: FeeCategory
  onEdit: () => void
  onDelete: () => void
}

export function FeeCategoryCard({ fee, onEdit, onDelete }: FeeCategoryCardProps) {
  return (
    <GlassCard glow="violet">
      <div className="flex items-start justify-between">
        <StatusBadge label={TYPE_LABEL[fee.type]} tone="info" />
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onEdit}>
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 text-rose-400 hover:text-rose-300" onClick={onDelete}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      <h3 className="mt-3 text-sm font-semibold text-slate-100">{fee.name}</h3>
      <p className="mt-1 text-xl font-semibold text-slate-100">{formatCurrency(fee.amount)}</p>
      <div className="mt-3 space-y-1 text-xs text-slate-400">
        <p>
          Applies to:{' '}
          {fee.appliesTo === 'all' ? 'All students' : `${fee.targetIds.length} ${fee.appliesTo === 'class' ? 'classes' : 'students'}`}
        </p>
        <p>Due: {formatDate(fee.dueDate)}</p>
        {fee.discountPercent && <p className="text-emerald-400">{fee.discountPercent}% discount applied</p>}
        {fee.penaltyPercent && <p className="text-rose-400">{fee.penaltyPercent}% penalty on late payment</p>}
      </div>
    </GlassCard>
  )
}
