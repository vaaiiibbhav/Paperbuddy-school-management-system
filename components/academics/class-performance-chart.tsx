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
      <h3 className="mb-4 text-sm font-semibold text-zinc-100">Average Score by Class</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="className" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#71717a"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(v: number) => `${v}%`}
            />
            <Tooltip
              contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: '10px', fontSize: 12, color: '#f4f4f5' }}
              formatter={(value) => (typeof value === 'number' ? [`${value}%`, 'Average score'] : ['', ''])}
              cursor={{ fill: 'rgba(255,255,255,0.06)' }}
            />
            <Bar dataKey="averageScore" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
