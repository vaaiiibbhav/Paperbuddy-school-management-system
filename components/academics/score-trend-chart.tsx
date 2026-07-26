'use client'

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import type { TermTrendPoint } from '@/lib/mock-data/academic-performance'

interface ScoreTrendChartProps {
  data: TermTrendPoint[]
}

export function ScoreTrendChart({ data }: ScoreTrendChartProps) {
  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-slate-200">Average Score Trend</h3>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="term" stroke="rgba(148,163,184,0.6)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="rgba(148,163,184,0.6)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(v: number) => `${v}%`}
            />
            <Tooltip
              contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              formatter={(value) => (typeof value === 'number' ? [`${value}%`, 'Average score'] : ['', ''])}
            />
            <Area type="monotone" dataKey="averageScore" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
