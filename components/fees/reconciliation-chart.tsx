'use client'

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { GlassCard } from '@/components/shared/glass-card'
import { formatCurrency } from '@/lib/format'
import type { Transaction, PaymentMode } from '@/lib/types'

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

interface ReconciliationChartProps {
  transactions: Transaction[]
}

export function ReconciliationChart({ transactions }: ReconciliationChartProps) {
  const totals = (['upi', 'cash', 'cheque'] as const).map((mode) => ({
    mode,
    name: MODE_LABEL[mode],
    value: transactions.filter((txn) => txn.mode === mode).reduce((sum, txn) => sum + txn.amount, 0),
  }))
  const grandTotal = totals.reduce((sum, item) => sum + item.value, 0)

  return (
    <GlassCard>
      <h3 className="mb-4 text-sm font-semibold text-zinc-100">Payment Mode Breakdown</h3>
      <div className="relative h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={totals} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
              {totals.map((entry) => (
                <Cell key={entry.mode} fill={MODE_COLORS[entry.mode]} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8, padding: '10px', fontSize: 12, color: '#f4f4f5' }}
              formatter={(value) => {
                if (typeof value === 'number') {
                  return formatCurrency(value)
                }
                return ''
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xs text-zinc-400">Total</p>
          <p className="text-lg font-semibold text-zinc-100">{formatCurrency(grandTotal)}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {totals.map((item) => (
          <div key={item.mode}>
            <div className="mx-auto mb-1 h-2 w-2 rounded-full" style={{ backgroundColor: MODE_COLORS[item.mode] }} />
            <p className="text-xs text-zinc-400">{item.name}</p>
            <p className="text-sm font-medium text-zinc-200">{formatCurrency(item.value)}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
