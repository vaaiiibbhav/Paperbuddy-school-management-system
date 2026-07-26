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
// tint reflects severity rather than the amber/emerald/rose-by-topic mapping
// a categorized alert feed would allow.
const SEVERITY_STYLES: Record<Alert['severity'], { dot: string; icon: string; container: string; text: string }> = {
  high: {
    dot: 'bg-rose-500',
    icon: 'text-rose-400',
    container: 'border-rose-500/20 bg-rose-500/10 hover:border-rose-500/30',
    text: 'text-rose-200',
  },
  medium: {
    dot: 'bg-amber-500',
    icon: 'text-amber-400',
    container: 'border-amber-500/20 bg-amber-500/10 hover:border-amber-500/30',
    text: 'text-amber-200',
  },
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
              className={cn(
                'flex items-center justify-between gap-3 rounded-xl border p-4 backdrop-blur-md transition-all',
                style.container
              )}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className={cn('h-2 w-2 shrink-0 rounded-full', style.dot)} />
                <AlertTriangle className={cn('h-4 w-4 shrink-0', style.icon)} />
                <span className={cn('line-clamp-2 text-sm sm:truncate', style.text)}>{alert.message}</span>
              </span>
              <button
                aria-label={`Dismiss alert: ${alert.message}`}
                onClick={() => {
                  dismissAlert(alert.id).catch((err) => {
                    toast.error(err instanceof Error ? err.message : 'Failed to dismiss alert')
                  })
                }}
                className="shrink-0 opacity-70 transition-opacity hover:opacity-100"
              >
                <X className={cn('h-4 w-4', style.icon)} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
