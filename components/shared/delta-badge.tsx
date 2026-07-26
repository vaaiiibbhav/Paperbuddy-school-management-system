import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DeltaBadgeProps {
  value: number
  direction: 'up' | 'down'
  label?: string
}

export function DeltaBadge({ value, direction, label = 'vs last month' }: DeltaBadgeProps) {
  const isUp = direction === 'up'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-xs font-medium',
        isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
      )}
    >
      {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
      {Math.abs(value).toFixed(1)}% {label}
    </span>
  )
}
