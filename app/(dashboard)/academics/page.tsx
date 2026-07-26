'use client'

import { GraduationCap, Percent, Trophy, AlertTriangle } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { MetricCard } from '@/components/analytics/metric-card'
import { ScoreTrendChart } from '@/components/academics/score-trend-chart'
import { ClassPerformanceChart } from '@/components/academics/class-performance-chart'
import { SubjectPerformanceChart } from '@/components/academics/subject-performance-chart'
import {
  classPerformance,
  subjectPerformance,
  termTrend,
  atRiskStudentCount,
} from '@/lib/mock-data/academic-performance'

export default function AcademicsPage() {
  const averageScore = classPerformance.reduce((sum, c) => sum + c.averageScore, 0) / classPerformance.length
  const passRate = classPerformance.reduce((sum, c) => sum + c.passRate, 0) / classPerformance.length
  const topClass = classPerformance.reduce((top, c) => (c.averageScore > top.averageScore ? c : top))

  const lastTerm = termTrend[termTrend.length - 1]
  const prevTerm = termTrend[termTrend.length - 2]
  const termGrowthPercent = prevTerm ? ((lastTerm.averageScore - prevTerm.averageScore) / prevTerm.averageScore) * 100 : 0

  return (
    <div>
      <PageHeader
        title="Academic Performance"
        description="Subject-wise scores, class trends, and at-risk students across your school."
      />

      <div className="mb-6 flex items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs text-amber-300">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
        Sample data — academic records aren&apos;t tracked live yet. Numbers below are illustrative.
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Average Score"
          value={averageScore}
          icon={GraduationCap}
          glow="violet"
          format={(v) => `${v.toFixed(1)}%`}
          trend={{ value: termGrowthPercent, direction: termGrowthPercent >= 0 ? 'up' : 'down' }}
        />
        <MetricCard label="Pass Rate" value={passRate} icon={Percent} glow="emerald" format={(v) => `${v.toFixed(1)}%`} />
        <MetricCard label="At-Risk Students" value={atRiskStudentCount} icon={AlertTriangle} glow="rose" />
        <MetricCard
          label="Top Performing Class"
          value={topClass.averageScore}
          icon={Trophy}
          glow="cyan"
          format={(v) => `${topClass.className} · ${v.toFixed(0)}%`}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ScoreTrendChart data={termTrend} />
        </div>
        <ClassPerformanceChart data={classPerformance} />
      </div>

      <div className="mt-4">
        <SubjectPerformanceChart data={subjectPerformance} />
      </div>
    </div>
  )
}
