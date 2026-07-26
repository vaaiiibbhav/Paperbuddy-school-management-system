'use client'

import { useMemo } from 'react'
import { Sparkles, CheckCircle2 } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import type { RiskAssessment } from '@/lib/selectors/risk-assessment'

interface AIInsightCardProps {
  assessments: RiskAssessment[]
  limit?: number
}

export function AIInsightCard({ assessments, limit = 5 }: AIInsightCardProps) {
  const students = useReferenceDataStore((state) => state.students)
  const studentById = useMemo(() => new Map(students.map((s) => [s.id, s])), [students])

  const topPriority = useMemo(
    () =>
      assessments
        .filter((a) => a.riskLevel === 'HIGH')
        .sort((a, b) => b.outstandingAmount - a.outstandingAmount)
        .slice(0, limit),
    [assessments, limit]
  )

  return (
    <GlassCard glow="violet">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-zinc-200">
          <Sparkles className="h-4 w-4 text-violet-400" /> Top Priority Actions
        </span>
        {topPriority.length > 0 && (
          <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs font-medium text-rose-300">
            {topPriority.length} high risk
          </span>
        )}
      </div>

      {topPriority.length === 0 ? (
        <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-800/50 p-3 text-sm text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> No high-risk defaulters right now.
        </div>
      ) : (
        <div className="space-y-2">
          {topPriority.map((assessment) => {
            const student = studentById.get(assessment.studentId)
            return (
              <div key={assessment.id} className="rounded-xl border border-zinc-800 bg-zinc-800/50 p-3">
                <p className="text-sm font-medium text-zinc-100">{student?.name ?? 'Unknown student'}</p>
                <p className="mt-1 text-xs text-zinc-400">{assessment.recommendation}</p>
              </div>
            )
          })}
        </div>
      )}
    </GlassCard>
  )
}
