'use client'

import { useEffect, useState } from 'react'
import { motion, type Variants } from 'motion/react'
import { Wallet, AlertCircle, Percent, Bell, CalendarCheck, GraduationCap } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/page-header'
import { AlertStrip } from '@/components/overview/alert-strip'
import { StatCard } from '@/components/overview/stat-card'
import { QuickNavCard } from '@/components/overview/quick-nav-card'
import { useFilterStore } from '@/lib/store/use-filter-store'
import { useAlertStore, visibleAlerts } from '@/lib/store/use-alert-store'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { useDefaulterStore } from '@/lib/store/use-defaulter-store'
import { useAnalyticsStore } from '@/lib/store/use-analytics-store'
import { computeOverviewStats, studentsInScope } from '@/lib/selectors/overview-stats'
import { formatCurrency } from '@/lib/format'

export default function OverviewPage() {
  const schoolId = useFilterStore((state) => state.schoolId)
  const classId = useFilterStore((state) => state.classId)
  const dismissedIds = useAlertStore((state) => state.dismissedIds)
  const students = useReferenceDataStore((state) => state.students)
  const transactions = useReferenceDataStore((state) => state.transactions)
  const defaulters = useDefaulterStore((state) => state.defaulters)
  const loadDefaulters = useDefaulterStore((state) => state.loadDefaulters)
  const alerts = useAlertStore((state) => state.alerts)
  const loadAlerts = useAlertStore((state) => state.loadAlerts)
  const analytics = useAnalyticsStore((state) => state.analytics)
  const loadAnalytics = useAnalyticsStore((state) => state.loadAnalytics)
  const scopedStudents = studentsInScope(students, schoolId, classId)
  const activeAlerts = visibleAlerts(alerts, dismissedIds)
  const stats = computeOverviewStats(scopedStudents, transactions, defaulters, activeAlerts)
  const revenueTrend: { value: number; direction: 'up' | 'down' } | undefined =
    analytics?.momGrowthPercent != null
      ? { value: analytics.momGrowthPercent, direction: analytics.momGrowthPercent >= 0 ? 'up' : 'down' }
      : undefined
  const [statsLoading, setStatsLoading] = useState(true)

  const staggerContainer: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  }
  const staggerItem: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  }

  useEffect(() => {
    Promise.all([loadDefaulters(), loadAlerts()])
      .catch((err) => {
        toast.error(err instanceof Error ? err.message : 'Failed to load dashboard data')
      })
      .finally(() => setStatsLoading(false))
  }, [loadDefaulters, loadAlerts])

  useEffect(() => {
    if (!schoolId) return
    loadAnalytics(schoolId, classId).catch(() => {})
  }, [schoolId, classId, loadAnalytics])

  return (
    <div>
      <PageHeader title="Overview" description="Snapshot of fees, attendance, and alerts across your school." />
      <AlertStrip alerts={alerts} />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <motion.div variants={staggerItem}>
          <StatCard
            label="Total Revenue MTD"
            value={stats.revenueMTD}
            icon={Wallet}
            glow="emerald"
            format={formatCurrency}
            trend={revenueTrend}
            isLoading={statsLoading}
          />
        </motion.div>
        <motion.div variants={staggerItem}>
          <StatCard
            label="Total Pending Fees"
            value={stats.pendingFees}
            icon={AlertCircle}
            glow="amber"
            format={formatCurrency}
            isLoading={statsLoading}
          />
        </motion.div>
        <motion.div variants={staggerItem}>
          <StatCard
            label="Overall Attendance %"
            value={stats.attendancePercent}
            icon={Percent}
            glow="cyan"
            format={(v) => `${v.toFixed(1)}%`}
            isLoading={statsLoading}
          />
        </motion.div>
        <motion.div variants={staggerItem}>
          <StatCard label="Active Alerts" value={stats.activeAlertsCount} icon={Bell} glow="rose" isLoading={statsLoading} />
        </motion.div>
      </motion.div>

      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wide text-zinc-400">Quick Navigation</h2>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <motion.div variants={staggerItem}>
          <QuickNavCard href="/fees" title="Fee Management" description="Manage fee categories, defaulters, and reconciliation." icon={Wallet} />
        </motion.div>
        <motion.div variants={staggerItem}>
          <QuickNavCard href="/attendance" title="Attendance" description="Track attendance trends and send alerts." icon={CalendarCheck} />
        </motion.div>
        <motion.div variants={staggerItem}>
          <QuickNavCard href="/academics" title="Academic Performance" description="Review scores and generate report cards." icon={GraduationCap} />
        </motion.div>
        <motion.div variants={staggerItem}>
          <QuickNavCard href="/fees" title="Defaulter Board" description="Jump straight to overdue fee tracking." icon={AlertCircle} />
        </motion.div>
      </motion.div>
    </div>
  )
}
