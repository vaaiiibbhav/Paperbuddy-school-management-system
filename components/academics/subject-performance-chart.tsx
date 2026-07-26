'use client'

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import type { SubjectPerformance } from '@/lib/mock-data/academic-performance'

interface SubjectPerformanceChartProps {
  data: SubjectPerformance[]
}

export function SubjectPerformanceChart({ data }: SubjectPerformanceChartProps) {
  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-zinc-100">Average Score by Subject</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
            <XAxis
              type="number"
              domain={[0, 100]}
              stroke="#71717a"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="subject"
              stroke="#71717a"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={110}
            />
            <Tooltip
              contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: '10px', fontSize: 12, color: '#f4f4f5' }}
              formatter={(value) => (typeof value === 'number' ? [`${value}%`, 'Average score'] : ['', ''])}
              cursor={{ fill: 'rgba(255,255,255,0.06)' }}
            />
            <Bar dataKey="averageScore" fill="#22d3ee" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
