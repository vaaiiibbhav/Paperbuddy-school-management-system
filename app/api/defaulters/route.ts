import { createServiceClient } from '@/lib/supabase/service-client'
import { deriveDefaulters } from '@/lib/selectors/derive-defaulter'
import { toRouteError } from '@/lib/api/route-error'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('fee_assignments')
    .select('id, student_id, amount_due, amount_paid, due_date')

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }

  const assignments = data.map((row) => ({
    id: row.id,
    studentId: row.student_id,
    amountDue: row.amount_due,
    amountPaid: row.amount_paid,
    dueDate: row.due_date,
  }))

  return Response.json(deriveDefaulters(assignments))
}
