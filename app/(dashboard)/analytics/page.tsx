'use client'

import { useEffect } from 'react'
import { toast } from 'sonner'
import { Wallet, AlertCircle, Percent, TrendingUp } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { MetricCard } from '@/components/analytics/metric-card'
import { CollectionTrendChart } from '@/components/analytics/collection-trend-chart'
import { FeeDistributionChart } from '@/components/analytics/fee-distribution-chart'
import { PaymentMethodBarChart } from '@/components/analytics/payment-method-bar-chart'
import { AIInsightCard } from '@/components/analytics/ai-insight-card'
import { useFilterStore } from '@/lib/store/use-filter-store'
import { useAnalyticsStore } from '@/lib/store/use-analytics-store'
import { useRiskAssessmentStore } from '@/lib/store/use-risk-assessment-store'
import { formatCurrency } from '@/lib/format'

export default function AnalyticsPage() {
  const schoolId = useFilterStore((state) => state.schoolId)
  const classId = useFilterStore((state) => state.classId)
  const analytics = useAnalyticsStore((state) => state.analytics)
  const status = useAnalyticsStore((state) => state.status)
  const error = useAnalyticsStore((state) => state.error)
  const loadAnalytics = useAnalyticsStore((state) => state.loadAnalytics)
  const assessments = useRiskAssessmentStore((state) => state.assessments)
  const riskError = useRiskAssessmentStore((state) => state.error)
  const riskStatus = useRiskAssessmentStore((state) => state.status)
  const loadRiskAssessments = useRiskAssessmentStore((state) => state.loadRiskAssessments)

  useEffect(() => {
    if (!schoolId) return
    loadAnalytics(schoolId, classId).catch(() => {})
    loadRiskAssessments(schoolId, classId).catch(() => {})
  }, [schoolId, classId, loadAnalytics, loadRiskAssessments])

  useEffect(() => {
    if (status === 'error' && error) toast.error(error)
  }, [status, error])

  useEffect(() => {
    if (riskStatus === 'error' && riskError) toast.error(riskError)
  }, [riskStatus, riskError])

  const isLoading = status === 'idle' || status === 'loading'

  return (
    <div>
      <PageHeader title="Analytics" description="Real-time fee collection performance for the selected school." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Collected (This Month)"
          value={analytics?.collectedMTD ?? 0}
          icon={Wallet}
          glow="emerald"
          format={formatCurrency}
          trend={
            analytics?.momGrowthPercent != null
              ? { value: analytics.momGrowthPercent, direction: analytics.momGrowthPercent >= 0 ? 'up' : 'down' }
              : null
          }
          isLoading={isLoading}
        />
        <MetricCard
          label="Pending Dues (This Month)"
          value={analytics?.pendingMTD ?? 0}
          icon={AlertCircle}
          glow="amber"
          format={formatCurrency}
          isLoading={isLoading}
        />
        <MetricCard
          label="Collection Rate"
          value={analytics?.collectionRatePercent ?? 0}
          icon={Percent}
          glow="cyan"
          format={(v) => `${v.toFixed(1)}%`}
          isLoading={isLoading}
        />
        <MetricCard
          label="Collected (Academic Year)"
          value={analytics?.collectedAcademicYear ?? 0}
          icon={TrendingUp}
          glow="violet"
          format={formatCurrency}
          isLoading={isLoading}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <CollectionTrendChart monthlyTrend={analytics?.monthlyTrend ?? []} />
        </div>
        <FeeDistributionChart feeCategoryDistribution={analytics?.feeCategoryDistribution ?? []} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <PaymentMethodBarChart paymentMethodBreakdown={analytics?.paymentMethodBreakdown ?? []} />
        </div>
        <AIInsightCard assessments={assessments} />
      </div>
    </div>
  )
}
