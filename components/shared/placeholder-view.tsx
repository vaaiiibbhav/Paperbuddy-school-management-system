import type { LucideIcon } from 'lucide-react'
import { Sparkles } from 'lucide-react'
import { GlassCard } from './glass-card'

interface PlaceholderViewProps {
  title: string
  description: string
  icon?: LucideIcon
}

export function PlaceholderView({ title, description, icon: Icon = Sparkles }: PlaceholderViewProps) {
  return (
    <GlassCard className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <div className="rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-400/20 p-4">
        <Icon className="h-8 w-8 text-violet-300" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
        <p className="mt-1 max-w-sm text-sm text-slate-400">{description}</p>
      </div>
    </GlassCard>
  )
}
