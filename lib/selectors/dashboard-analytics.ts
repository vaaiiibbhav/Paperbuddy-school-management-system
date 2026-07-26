import type { FeeType, PaymentMode } from '@/lib/types'

export interface AnalyticsFeeAssignmentRow {
  id: string
  studentId: string
  feeType: FeeType
  amountDue: number
  amountPaid: number
  dueDate: string
}

export interface AnalyticsTransactionRow {
  id: string
  studentId: string
  mode: PaymentMode
  amount: number
  date: string
  status: 'success' | 'pending' | 'failed'
}

export interface DashboardAnalytics {
  collectedMTD: number
  pendingMTD: number
  collectedAcademicYear: number
  pendingAcademicYear: number
  collectionRatePercent: number
  momGrowthPercent: number | null
  paymentMethodBreakdown: { mode: PaymentMode; amount: number }[]
  monthlyTrend: { month: string; collected: number }[]
  feeCategoryDistribution: { type: FeeType; amount: number }[]
}

const PAYMENT_MODES: PaymentMode[] = ['upi', 'cash', 'cheque']
const FEE_TYPES: FeeType[] = ['tuition', 'transport', 'late', 'custom']

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

function isInMonth(dateStr: string, year: number, month: number): boolean {
  const date = new Date(dateStr)
  return date.getFullYear() === year && date.getMonth() === month
}

function academicYearRange(today: Date): { start: Date; end: Date } {
  const startYear = today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1
  return { start: new Date(startYear, 3, 1), end: new Date(startYear + 1, 2, 31, 23, 59, 59, 999) }
}

function isWithinRange(dateStr: string, start: Date, end: Date): boolean {
  const date = new Date(dateStr)
  return date >= start && date <= end
}

export function computeDashboardAnalytics(
  assignments: AnalyticsFeeAssignmentRow[],
  transactions: AnalyticsTransactionRow[],
  today: Date = new Date(),
  trendMonths: number = 6
): DashboardAnalytics {
  const successfulTransactions = transactions.filter((txn) => txn.status === 'success')
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth()
  const { start: ayStart, end: ayEnd } = academicYearRange(today)

  const collectedMTD = successfulTransactions
    .filter((txn) => isInMonth(txn.date, currentYear, currentMonth))
    .reduce((sum, txn) => sum + txn.amount, 0)

  const pendingMTD = assignments
    .filter((a) => a.amountDue - a.amountPaid > 0 && isInMonth(a.dueDate, currentYear, currentMonth))
    .reduce((sum, a) => sum + (a.amountDue - a.amountPaid), 0)

  const collectedAcademicYear = successfulTransactions
    .filter((txn) => isWithinRange(txn.date, ayStart, ayEnd))
    .reduce((sum, txn) => sum + txn.amount, 0)

  const pendingAcademicYear = assignments
    .filter((a) => a.amountDue - a.amountPaid > 0 && isWithinRange(a.dueDate, ayStart, ayEnd))
    .reduce((sum, a) => sum + (a.amountDue - a.amountPaid), 0)

  const collectionRatePercent =
    collectedMTD + pendingMTD > 0 ? (collectedMTD / (collectedMTD + pendingMTD)) * 100 : 0

  const prevMonthDate = new Date(currentYear, currentMonth - 1, 1)
  const prevMonthCollected = successfulTransactions
    .filter((txn) => isInMonth(txn.date, prevMonthDate.getFullYear(), prevMonthDate.getMonth()))
    .reduce((sum, txn) => sum + txn.amount, 0)
  const momGrowthPercent =
    prevMonthCollected > 0 ? ((collectedMTD - prevMonthCollected) / prevMonthCollected) * 100 : null

  const paymentMethodBreakdown = PAYMENT_MODES.map((mode) => ({
    mode,
    amount: successfulTransactions.filter((txn) => txn.mode === mode).reduce((sum, txn) => sum + txn.amount, 0),
  }))

  const monthlyTrend = Array.from({ length: trendMonths }, (_, i) => {
    const offset = trendMonths - 1 - i
    const monthDate = new Date(currentYear, currentMonth - offset, 1)
    const key = monthKey(monthDate)
    const collected = successfulTransactions
      .filter((txn) => isInMonth(txn.date, monthDate.getFullYear(), monthDate.getMonth()))
      .reduce((sum, txn) => sum + txn.amount, 0)
    return { month: key, collected }
  })

  const feeCategoryDistribution = FEE_TYPES.map((type) => ({
    type,
    amount: assignments.filter((a) => a.feeType === type).reduce((sum, a) => sum + a.amountDue, 0),
  }))

  return {
    collectedMTD,
    pendingMTD,
    collectedAcademicYear,
    pendingAcademicYear,
    collectionRatePercent,
    momGrowthPercent,
    paymentMethodBreakdown,
    monthlyTrend,
    feeCategoryDistribution,
  }
}
