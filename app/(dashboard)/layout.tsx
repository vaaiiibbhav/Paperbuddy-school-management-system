'use client'

import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle } from 'lucide-react'
import { Sidebar } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'
import { AIInsightsSheet } from '@/components/layout/ai-insights-sheet'
import { CommandPalette } from '@/components/layout/command-palette'
import { TooltipProvider } from '@/components/ui/tooltip'
import { GlassCard } from '@/components/shared/glass-card'
import { Button } from '@/components/ui/button'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { useFilterStore } from '@/lib/store/use-filter-store'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const status = useReferenceDataStore((state) => state.status)
  const error = useReferenceDataStore((state) => state.error)
  const loadReferenceData = useReferenceDataStore((state) => state.loadReferenceData)

  useEffect(() => {
    loadReferenceData().then(() => {
      const { schools } = useReferenceDataStore.getState()
      const filterState = useFilterStore.getState()
      if (!filterState.schoolId && schools.length > 0) {
        filterState.setSchool(schools[0].id)
      }
    })
  }, [loadReferenceData])

  if (status === 'idle' || status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <GlassCard className="text-sm text-zinc-400">Loading FeeFlow…</GlassCard>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <GlassCard className="flex max-w-sm flex-col items-center gap-3 text-center">
          <AlertCircle className="h-8 w-8 text-rose-400" />
          <p className="text-sm text-zinc-300">{error ?? 'Something went wrong loading FeeFlow.'}</p>
          <Button onClick={() => loadReferenceData()}>Retry</Button>
        </GlassCard>
      </div>
    )
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="relative flex min-w-0 flex-1 flex-col">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"
          />
          <Topbar />
          <main className="relative flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
        <AIInsightsSheet />
        <CommandPalette />
      </div>
    </TooltipProvider>
  )
}