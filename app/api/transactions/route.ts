import { createServiceClient } from '@/lib/supabase/service-client'

export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('transactions')
    .select('id, student_id, mode, amount, date, status, receipt_id')
    .order('date', { ascending: false })

  if (error) return Response.json({ error: error.message }, { status: 500 })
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
