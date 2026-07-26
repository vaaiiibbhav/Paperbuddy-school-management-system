'use client'

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { formatCurrency } from '@/lib/format'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'

interface CollectionTrendChartProps {
  monthlyTrend: DashboardAnalytics['monthlyTrend']
}

function formatMonthLabel(month: string): string {
  const [year, m] = month.split('-')
  return new Date(Number(year), Number(m) - 1, 1).toLocaleDateString('en-IN', { month: 'short' })
}

export function CollectionTrendChart({ monthlyTrend }: CollectionTrendChartProps) {
  const data = monthlyTrend.map((point) => ({ ...point, label: formatMonthLabel(point.month) }))

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-slate-200">Monthly Collection Trend</h3>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="collectionFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="rgba(148,163,184,0.6)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="rgba(148,163,184,0.6)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : `${v}`)}
            />
            <Tooltip
              contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              formatter={(value) => (typeof value === 'number' ? [formatCurrency(value), 'Collected'] : ['', ''])}
            />
            <Area type="monotone" dataKey="collected" stroke="#8b5cf6" fill="url(#collectionFill)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
