import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'
import { computeDashboardAnalytics } from '@/lib/selectors/dashboard-analytics'
import type { AnalyticsFeeAssignmentRow, AnalyticsTransactionRow } from '@/lib/selectors/dashboard-analytics'
import type { FeeType, PaymentMode } from '@/lib/types'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const schoolId = searchParams.get('schoolId')
  const classId = searchParams.get('classId')

  if (!schoolId) {
    return Response.json({ error: 'schoolId is required.' }, { status: 400 })
  }

  const supabase = createServiceClient()

  let studentQuery = supabase.from('students').select('id').eq('school_id', schoolId)
  if (classId) studentQuery = studentQuery.eq('class_id', classId)
  const { data: studentRows, error: studentError } = await studentQuery

  if (studentError) {
    const { body, status } = toRouteError(studentError)
    return Response.json(body, { status })
  }

  const studentIds = studentRows.map((row) => row.id)
  if (studentIds.length === 0) {
    return Response.json(computeDashboardAnalytics([], []))
  }

  const [assignmentsResult, transactionsResult] = await Promise.all([
    supabase
      .from('fee_assignments')
      .select('id, student_id, amount_due, amount_paid, due_date, fee_categories(type)')
      .in('student_id', studentIds),
    supabase.from('transactions').select('id, student_id, mode, amount, date, status').in('student_id', studentIds),
  ])

  if (assignmentsResult.error) {
    const { body, status } = toRouteError(assignmentsResult.error)
    return Response.json(body, { status })
  }
  if (transactionsResult.error) {
    const { body, status } = toRouteError(transactionsResult.error)
    return Response.json(body, { status })
  }

  const assignments: AnalyticsFeeAssignmentRow[] = assignmentsResult.data.map((row) => {
    const feeCategory = Array.isArray(row.fee_categories) ? row.fee_categories[0] : row.fee_categories
    return {
      id: row.id,
      studentId: row.student_id,
      feeType: (feeCategory?.type ?? 'custom') as FeeType,
      amountDue: row.amount_due,
      amountPaid: row.amount_paid,
      dueDate: row.due_date,
    }
  })

  const transactions: AnalyticsTransactionRow[] = transactionsResult.data.map((row) => ({
    id: row.id,
    studentId: row.student_id,
    mode: row.mode as PaymentMode,
    amount: row.amount,
    date: row.date,
    status: row.status as 'success' | 'pending' | 'failed',
  }))

  return Response.json(computeDashboardAnalytics(assignments, transactions))
}
