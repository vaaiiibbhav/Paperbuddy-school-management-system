'use client'

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { ChartSkeleton } from '@/components/shared/chart-skeleton'
import { formatCurrency } from '@/lib/format'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'

interface CollectionTrendChartProps {
  monthlyTrend: DashboardAnalytics['monthlyTrend']
  isLoading?: boolean
}

function formatMonthLabel(month: string): string {
  const [year, m] = month.split('-')
  return new Date(Number(year), Number(m) - 1, 1).toLocaleDateString('en-IN', { month: 'short' })
}

export function CollectionTrendChart({ monthlyTrend, isLoading = false }: CollectionTrendChartProps) {
  const data = monthlyTrend.map((point) => ({ ...point, label: formatMonthLabel(point.month) }))

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-zinc-100">Monthly Collection Trend</h3>
      {isLoading ? (
        <ChartSkeleton height={260} />
      ) : (
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="label" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#71717a"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : `${v}`)}
            />
            <Tooltip
              contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: '10px', fontSize: 12, color: '#f4f4f5' }}
              formatter={(value) => (typeof value === 'number' ? [formatCurrency(value), 'Collected'] : ['', ''])}
            />
            <Area type="monotone" dataKey="collected" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      )}
    </GlassCard>
  )
}
