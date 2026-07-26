'use client'

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { ChartSkeleton } from '@/components/shared/chart-skeleton'
import { formatCurrency } from '@/lib/format'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'
import type { FeeType } from '@/lib/types'

const TYPE_COLORS: Record<FeeType, string> = {
  tuition: '#8b5cf6',
  transport: '#22d3ee',
  late: '#fbbf24',
  custom: '#f43f5e',
}

const TYPE_LABEL: Record<FeeType, string> = {
  tuition: 'Tuition',
  transport: 'Transport',
  late: 'Late Fee',
  custom: 'Custom',
}

interface FeeDistributionChartProps {
  feeCategoryDistribution: DashboardAnalytics['feeCategoryDistribution']
  isLoading?: boolean
}

export function FeeDistributionChart({ feeCategoryDistribution, isLoading = false }: FeeDistributionChartProps) {
  const data = feeCategoryDistribution.map((item) => ({ ...item, name: TYPE_LABEL[item.type] }))
  const grandTotal = data.reduce((sum, item) => sum + item.amount, 0)

  if (isLoading) {
    return (
      <GlassCard>
        <h3 className="mb-4 text-sm font-semibold text-zinc-100">Fee Category Distribution</h3>
        <ChartSkeleton height={220} />
      </GlassCard>
    )
  }

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-zinc-100">Fee Category Distribution</h3>
      <div className="relative h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="amount" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
              {data.map((entry) => (
                <Cell key={entry.type} fill={TYPE_COLORS[entry.type]} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: '10px', fontSize: 12, color: '#f4f4f5' }}
              formatter={(value) => (typeof value === 'number' ? formatCurrency(value) : '')}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xs text-zinc-400">Total</p>
          <p className="text-lg font-semibold text-zinc-100">{formatCurrency(grandTotal)}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
        {data.map((item) => (
          <div key={item.type}>
            <div className="mx-auto mb-1 h-2 w-2 rounded-full" style={{ backgroundColor: TYPE_COLORS[item.type] }} />
            <p className="text-xs text-zinc-400">{item.name}</p>
            <p className="text-sm font-medium text-zinc-200">{formatCurrency(item.amount)}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
