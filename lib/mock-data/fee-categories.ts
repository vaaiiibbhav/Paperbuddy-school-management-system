import type { FeeCategory } from '@/lib/types'
import { classes } from './classes'

export const feeCategories: FeeCategory[] = [
  {
    id: 'fee-tuition',
    name: 'Tuition Fee',
    type: 'tuition',
    amount: 8000,
    appliesTo: 'all',
    targetIds: [],
    dueDate: '2026-08-05',
  },
  {
    id: 'fee-transport',
    name: 'Transport Fee',
    type: 'transport',
    amount: 2500,
    appliesTo: 'class',
    targetIds: classes.slice(0, 6).map((c) => c.id),
    dueDate: '2026-08-05',
  },
  {
    id: 'fee-late',
    name: 'Late Payment Penalty',
    type: 'late',
    amount: 500,
    appliesTo: 'all',
    targetIds: [],
    penaltyPercent: 2,
    dueDate: '2026-08-10',
  },
  {
    id: 'fee-annual-day',
    name: 'Annual Day Fund',
    type: 'custom',
    amount: 1200,
    appliesTo: 'all',
    targetIds: [],
    discountPercent: 10,
    dueDate: '2026-09-01',
  },
]
