'use client'

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { formatCurrency } from '@/lib/format'
import type { DashboardAnalytics } from '@/lib/selectors/dashboard-analytics'
import type { PaymentMode } from '@/lib/types'

const MODE_COLORS: Record<PaymentMode, string> = {
  upi: '#8b5cf6',
  cash: '#22d3ee',
  cheque: '#fbbf24',
}

const MODE_LABEL: Record<PaymentMode, string> = {
  upi: 'UPI',
  cash: 'Cash',
  cheque: 'Cheque',
}

interface PaymentMethodBarChartProps {
  paymentMethodBreakdown: DashboardAnalytics['paymentMethodBreakdown']
}

export function PaymentMethodBarChart({ paymentMethodBreakdown }: PaymentMethodBarChartProps) {
  const data = paymentMethodBreakdown.map((item) => ({ ...item, name: MODE_LABEL[item.mode] }))

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-slate-200">Payment Method Breakdown</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="name" stroke="rgba(148,163,184,0.6)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="rgba(148,163,184,0.6)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : `${v}`)}
            />
            <Tooltip
              contentStyle={{ background: '#0B0F19', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              formatter={(value) => (typeof value === 'number' ? formatCurrency(value) : '')}
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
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
