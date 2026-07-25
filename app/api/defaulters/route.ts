import { createServiceClient } from '@/lib/supabase/service-client'
import { deriveDefaulters } from '@/lib/selectors/derive-defaulter'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('fee_assignments')
    .select('id, student_id, amount_due, amount_paid, due_date')

  if (error) return Response.json({ error: error.message }, { status: 500 })

  const assignments = data.map((row) => ({
    id: row.id,
    studentId: row.student_id,
    amountDue: row.amount_due,
    amountPaid: row.amount_paid,
    dueDate: row.due_date,
  }))

  return Response.json(deriveDefaulters(assignments))
}
