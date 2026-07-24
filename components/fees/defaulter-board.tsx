import { AlertCircle } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { EmptyState } from '@/components/shared/empty-state'
import { DefaulterCard } from './defaulter-card'
import { defaultersByTier } from '@/lib/store/use-defaulter-store'
import type { Defaulter, UrgencyTier } from '@/lib/types'

const TIERS: { key: UrgencyTier; label: string; emoji: string; accent: string }[] = [
  { key: 'high', label: 'High · Overdue > 90 Days', emoji: '🔴', accent: 'border-rose-500/30' },
  { key: 'medium', label: 'Medium · Overdue > 30 Days', emoji: '🟠', accent: 'border-amber-400/30' },
  { key: 'low', label: 'Low · Overdue > 5 Days', emoji: '🟢', accent: 'border-emerald-400/30' },
]

interface DefaulterBoardProps {
  defaulters: Defaulter[]
}

export function DefaulterBoard({ defaulters }: DefaulterBoardProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {TIERS.map((tier) => {
        const tierDefaulters = defaultersByTier(defaulters, tier.key)
        return (
          <div key={tier.key} className={`rounded-2xl border bg-white/[0.02] p-3 ${tier.accent}`}>
            <div className="mb-3 flex items-center justify-between px-1">
              <h3 className="text-sm font-semibold text-slate-200">
                {tier.emoji} {tier.label}
              </h3>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-300">{tierDefaulters.length}</span>
            </div>
            <ScrollArea className="h-[420px] pr-2">
              {tierDefaulters.length === 0 ? (
                <EmptyState title="No defaulters in this tier" icon={AlertCircle} />
              ) : (
                <div className="space-y-3">
                  {tierDefaulters.map((defaulter) => (
                    <DefaulterCard key={defaulter.id} defaulter={defaulter} />
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        )
      })}
    </div>
  )
}
