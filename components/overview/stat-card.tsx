'use client'

import { useEffect, useState } from 'react'
import { animate } from 'motion/react'
import type { LucideIcon } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: number
  icon: LucideIcon
  glow: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose'
  format?: (value: number) => string
  trend?: { value: number; direction: 'up' | 'down' }
}

export function StatCard({ label, value, icon: Icon, glow, format, trend }: StatCardProps) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.2,
      onUpdate: (latest) => setDisplay(latest),
    })
    return () => controls.stop()
  }, [value])

  return (
    <GlassCard glow={glow}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-100">
            {format ? format(display) : Math.round(display).toLocaleString('en-IN')}
          </p>
          {trend && (
            <p className={cn('mt-1 text-xs font-medium', trend.direction === 'up' ? 'text-emerald-400' : 'text-rose-400')}>
              {trend.direction === 'up' ? '▲' : '▼'} {trend.value}% vs last month
            </p>
          )}
        </div>
        <div className="rounded-xl bg-white/5 p-2.5">
          <Icon className="h-5 w-5 text-slate-300" />
        </div>
      </div>
    </GlassCard>
  )
}
