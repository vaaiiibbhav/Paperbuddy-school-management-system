import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: ReactNode
  className?: string
  /** A top-edge accent border plus a very low-opacity gradient wash for key-metric callouts. */
  glow?: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'none'
}

const ACCENT_BORDER: Record<NonNullable<GlassCardProps['glow']>, string> = {
  violet: 'border-t-2 border-t-violet-500/70',
  cyan: 'border-t-2 border-t-cyan-500/70',
  emerald: 'border-t-2 border-t-emerald-500/70',
  amber: 'border-t-2 border-t-amber-500/70',
  rose: 'border-t-2 border-t-rose-500/70',
  none: '',
}

const ACCENT_GLOW: Record<NonNullable<GlassCardProps['glow']>, string> = {
  violet: 'from-violet-500/10',
  cyan: 'from-cyan-500/10',
  emerald: 'from-emerald-500/10',
  amber: 'from-amber-500/10',
  rose: 'from-rose-500/10',
  none: '',
}

export function GlassCard({ children, className, glow = 'none' }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-zinc-900/80',
        'shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_25px_50px_-12px_rgba(0,0,0,0.4)]',
        glow !== 'none' && ACCENT_BORDER[glow],
        className
      )}
    >
      {glow !== 'none' && (
        <div
          aria-hidden
          className={cn('pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent', ACCENT_GLOW[glow])}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
