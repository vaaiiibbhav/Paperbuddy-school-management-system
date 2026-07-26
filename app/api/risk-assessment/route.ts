import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'
import { assessRisk } from '@/lib/selectors/risk-assessment'
import type { RiskAssessmentRow } from '@/lib/selectors/risk-assessment'
import type { FeeType } from '@/lib/types'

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
    return Response.json([])
  }

  const { data: assignmentRows, error: assignmentError } = await supabase
    .from('fee_assignments')
    .select('id, student_id, amount_due, amount_paid, due_date, fee_categories(type)')
    .in('student_id', studentIds)

  if (assignmentError) {
    const { body, status } = toRouteError(assignmentError)
    return Response.json(body, { status })
  }

  const assignments: RiskAssessmentRow[] = assignmentRows.map((row) => {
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

  return Response.json(assessRisk(assignments))
}
