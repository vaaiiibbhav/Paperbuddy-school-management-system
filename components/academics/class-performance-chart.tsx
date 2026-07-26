'use client'

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import type { ClassPerformance } from '@/lib/mock-data/academic-performance'

interface ClassPerformanceChartProps {
  data: ClassPerformance[]
}

export function ClassPerformanceChart({ data }: ClassPerformanceChartProps) {
  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-slate-200">Average Score by Class</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="className" stroke="rgba(148,163,184,0.6)" fontSize={12} tickLine={false} axisLine={false} />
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
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            />
            <Bar dataKey="averageScore" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
