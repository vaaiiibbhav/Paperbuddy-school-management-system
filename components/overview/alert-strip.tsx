'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Alert } from '@/lib/mock-data/alerts'

interface AlertStripProps {
  alerts: Alert[]
}

export function AlertStrip({ alerts }: AlertStripProps) {
  const [dismissed, setDismissed] = useState<string[]>([])
  const visible = alerts.filter((alert) => !dismissed.includes(alert.id))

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
            <button onClick={() => setDismissed((prev) => [...prev, alert.id])} className="opacity-70 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
