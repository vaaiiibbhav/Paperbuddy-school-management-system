import { createServiceClient } from '@/lib/supabase/service-client'
import { toRouteError } from '@/lib/api/route-error'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('transactions')
    .select('id, student_id, mode, amount, date, status, receipt_id')
    .order('date', { ascending: false })

  if (error) {
    const { body, status } = toRouteError(error)
    return Response.json(body, { status })
  }
  return Response.json(
    data.map((row) => ({
      id: row.id,
      studentId: row.student_id,
      mode: row.mode,
      amount: row.amount,
      date: row.date,
      status: row.status,
      receiptId: row.receipt_id,
    }))
  )
}
