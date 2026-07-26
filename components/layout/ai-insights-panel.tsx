'use client'

import { Bell } from 'lucide-react'
import { aiInsights } from '@/lib/mock-data'
import { useUIStore } from '@/lib/store/use-ui-store'

interface AIInsightsPanelProps {
  collapsed: boolean
}

export function AIInsightsPanel({ collapsed }: AIInsightsPanelProps) {
  const setOpen = useUIStore((state) => state.setAiPanelOpen)
  const latest = aiInsights.slice(0, 3)

  if (collapsed) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="relative mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800"
      >
        <Bell className="h-4 w-4 text-cyan-400" />
        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-[10px] font-semibold text-white">
          {aiInsights.length}
        </span>
      </button>
    )
  }

  return (
    <div className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-800/50 p-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-400">
          <Bell className="h-3.5 w-3.5 text-cyan-400" /> AI Insights
        </span>
        <span className="rounded-full bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-medium text-violet-300">
          {aiInsights.length}
        </span>
      </div>
      <div className="space-y-1.5">
        {latest.map((insight) => (
          <p key={insight.id} className="line-clamp-2 text-xs text-zinc-400">
            {insight.text}
          </p>
        ))}
      </div>
      <button onClick={() => setOpen(true)} className="text-xs font-medium text-violet-400 hover:text-violet-300">
        View all →
      </button>
    </div>
  )
}
