'use client'

import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, X } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { useAlertStore, visibleAlerts } from '@/lib/store/use-alert-store'
import type { Alert } from '@/lib/mock-data/alerts'

interface AlertStripProps {
  alerts: Alert[]
}

// Alerts only carry a high/medium severity today (no category field), so the
// accent reflects severity rather than the amber/emerald/rose-by-topic
// mapping a categorized alert feed would allow.
const SEVERITY_STYLES: Record<Alert['severity'], { dot: string; icon: string }> = {
  high: { dot: 'bg-rose-500', icon: 'text-rose-400' },
  medium: { dot: 'bg-amber-500', icon: 'text-amber-400' },
}

export function AlertStrip({ alerts }: AlertStripProps) {
  // Dismissals live in a shared store so the Overview "Active Alerts" stat card
  // stays in sync with what is actually still showing in this strip.
  const dismissedIds = useAlertStore((state) => state.dismissedIds)
  const dismissAlert = useAlertStore((state) => state.dismissAlert)
  const visible = visibleAlerts(alerts, dismissedIds)

  if (visible.length === 0) return null

  return (
    <div className="mb-6 space-y-2">
      <AnimatePresence initial={false}>
        {visible.map((alert) => {
          const style = SEVERITY_STYLES[alert.severity]
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-all hover:border-zinc-700"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className={cn('h-2 w-2 shrink-0 rounded-full', style.dot)} />
                <AlertTriangle className={cn('h-4 w-4 shrink-0', style.icon)} />
                <span className="truncate text-sm text-zinc-300">{alert.message}</span>
              </span>
              <button
                aria-label={`Dismiss alert: ${alert.message}`}
                onClick={() => {
                  dismissAlert(alert.id).catch((err) => {
                    toast.error(err instanceof Error ? err.message : 'Failed to dismiss alert')
                  })
                }}
                className="shrink-0 text-zinc-500 opacity-70 transition-opacity hover:text-zinc-300 hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
