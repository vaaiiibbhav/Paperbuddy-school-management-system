import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: ReactNode
  className?: string
  /** A flat, solid-color top accent for key-metric callouts — never a blurred glow/shadow. */
  glow?: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'none'
}

const ACCENT_CLASSES: Record<NonNullable<GlassCardProps['glow']>, string> = {
  violet: 'border-t-2 border-t-violet-500',
  cyan: 'border-t-2 border-t-cyan-500',
  emerald: 'border-t-2 border-t-emerald-500',
  amber: 'border-t-2 border-t-amber-500',
  rose: 'border-t-2 border-t-rose-500',
  none: '',
}

export function GlassCard({ children, className, glow = 'none' }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-white/10 bg-slate-900 p-5 transition-colors duration-200 hover:border-white/20',
        ACCENT_CLASSES[glow],
        className
      )}
    >
      {children}
    </div>
  )
}
