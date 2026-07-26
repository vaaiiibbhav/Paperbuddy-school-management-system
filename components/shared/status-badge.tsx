import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

interface StatusBadgeProps {
  label: string
  tone: StatusTone
}

const TONE_CLASSES: Record<StatusTone, string> = {
  success: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  warning: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  danger: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  info: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  neutral: 'border-zinc-800 bg-zinc-800/50 text-zinc-300',
}

export function StatusBadge({ label, tone }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn('font-medium', TONE_CLASSES[tone])}>
      {label}
    </Badge>
  )
}
