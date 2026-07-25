'use client'

import { GlassCard } from '@/components/shared/glass-card'
import { formatCurrency } from '@/lib/format'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import type { Defaulter } from '@/lib/types'

interface DefaulterCardProps {
  defaulter: Defaulter
}

export function DefaulterCard({ defaulter }: DefaulterCardProps) {
  const student = useReferenceDataStore((state) => state.students.find((s) => s.id === defaulter.studentId))

  return (
    <GlassCard className="p-4">
      <p className="text-sm font-semibold text-slate-100">{student?.name ?? 'Unknown student'}</p>
      <p className="mt-1 text-lg font-semibold text-slate-100">{formatCurrency(defaulter.amountDue)}</p>
      <p className="mt-1 text-xs text-slate-400">{defaulter.daysOverdue} days overdue</p>
    </GlassCard>
  )
}
