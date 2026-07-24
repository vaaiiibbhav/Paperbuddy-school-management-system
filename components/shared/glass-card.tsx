import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: ReactNode
  className?: string
  glow?: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'none'
}

const GLOW_CLASSES: Record<NonNullable<GlassCardProps['glow']>, string> = {
  violet: 'hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.4)]',
  cyan: 'hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.4)]',
  emerald: 'hover:shadow-[0_0_24px_-6px_rgba(52,211,153,0.4)]',
  amber: 'hover:shadow-[0_0_24px_-6px_rgba(251,191,36,0.4)]',
  rose: 'hover:shadow-[0_0_24px_-6px_rgba(244,63,94,0.4)]',
  none: '',
}

export function GlassCard({ children, className, glow = 'none' }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-shadow duration-300',
        GLOW_CLASSES[glow],
        className
      )}
    >
      {children}
    </div>
  )
}
