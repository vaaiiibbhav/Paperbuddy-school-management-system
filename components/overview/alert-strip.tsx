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
        {visible.map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className={cn(
              'flex items-center justify-between rounded-xl border px-4 py-3 text-sm',
              alert.severity === 'high'
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                : 'border-amber-400/30 bg-amber-400/10 text-amber-200'
            )}
          >
            <span className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              {alert.message}
            </span>
            <button
              aria-label={`Dismiss alert: ${alert.message}`}
              onClick={() => {
                dismissAlert(alert.id).catch((err) => {
                  toast.error(err instanceof Error ? err.message : 'Failed to dismiss alert')
                })
              }}
              className="opacity-70 hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
