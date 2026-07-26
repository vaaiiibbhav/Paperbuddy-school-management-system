'use client'

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { ChartSkeleton } from '@/components/shared/chart-skeleton'
import { formatCurrency } from '@/lib/format'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'
import type { PaymentMode } from '@/lib/types'

const MODE_COLORS: Record<PaymentMode, string> = {
  upi: '#10b981',
  cash: '#a1a1aa',
  cheque: '#818cf8',
}

const MODE_LABEL: Record<PaymentMode, string> = {
  upi: 'UPI',
  cash: 'Cash',
  cheque: 'Cheque',
}

interface PaymentMethodBarChartProps {
  paymentMethodBreakdown: DashboardAnalytics['paymentMethodBreakdown']
  isLoading?: boolean
}

export function PaymentMethodBarChart({ paymentMethodBreakdown, isLoading = false }: PaymentMethodBarChartProps) {
  const data = paymentMethodBreakdown.map((item) => ({ ...item, name: MODE_LABEL[item.mode] }))

  if (isLoading) {
    return (
      <GlassCard>
        <h3 className="mb-4 text-sm font-semibold text-zinc-100">Payment Method Breakdown</h3>
        <ChartSkeleton height={220} />
      </GlassCard>
    )
  }

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-zinc-100">Payment Method Breakdown</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#71717a"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : `${v}`)}
            />
            <Tooltip
              contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: '10px', fontSize: 12, color: '#f4f4f5' }}
              formatter={(value) => (typeof value === 'number' ? formatCurrency(value) : '')}
              cursor={{ fill: 'rgba(255,255,255,0.06)' }}
            />
            <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.mode} fill={MODE_COLORS[entry.mode]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
