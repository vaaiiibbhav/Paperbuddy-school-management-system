'use client'

import { useEffect, useState } from 'react'
import { animate } from 'motion/react'
import type { LucideIcon } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'
import { DeltaBadge } from '@/components/shared/delta-badge'
import { cn } from '@/lib/utils'

type AccentColor = 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose'

interface MetricCardProps {
  label: string
  value: number
  icon: LucideIcon
  glow?: AccentColor
  format?: (value: number) => string
  trend?: { value: number; direction: 'up' | 'down' } | null
  isLoading?: boolean
}

const ICON_TINT: Record<AccentColor, string> = {
  violet: 'bg-violet-500/10 text-violet-400',
  cyan: 'bg-cyan-500/10 text-cyan-400',
  emerald: 'bg-emerald-500/10 text-emerald-400',
  amber: 'bg-amber-500/10 text-amber-400',
  rose: 'bg-rose-500/10 text-rose-400',
}

export function MetricCard({ label, value, icon: Icon, glow = 'violet', format, trend, isLoading = false }: MetricCardProps) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (isLoading) return
    const controls = animate(0, value, { duration: 1, onUpdate: (latest) => setDisplay(latest) })
    return () => controls.stop()
  }, [value, isLoading])

  if (isLoading) {
    return (
      <GlassCard glow={glow}>
        <div className="flex items-start justify-between">
          <div className="w-full space-y-3">
            <div className="h-3 w-24 animate-pulse rounded bg-white/10" />
            <div className="h-7 w-32 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-20 animate-pulse rounded bg-white/10" />
          </div>
          <div className="rounded-lg bg-white/5 p-2.5">
            <Icon className="h-5 w-5 text-slate-600" />
          </div>
        </div>
      </GlassCard>
    )
  }

  return (
    <GlassCard glow={glow}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">
            {format ? format(display) : Math.round(display).toLocaleString('en-IN')}
          </p>
          {trend && (
            <div className="mt-2">
              <DeltaBadge value={trend.value} direction={trend.direction} />
            </div>
          )}
        </div>
        <div className={cn('rounded-lg p-2.5', ICON_TINT[glow])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </GlassCard>
  )
}
