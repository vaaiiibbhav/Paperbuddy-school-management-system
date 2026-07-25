import { createClient } from '@supabase/supabase-js'
import { schools } from '../lib/mock-data/schools'
import { classes } from '../lib/mock-data/classes'
import { students } from '../lib/mock-data/students'
import { feeCategories } from '../lib/mock-data/fee-categories'
import { aiInsights } from '../lib/mock-data/ai-insights'

const DAYS_OVERDUE_CYCLE = [6, 15, 32, 45, 91, 120, 8, 35, 95, 20]

async function main() {
  const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

  const schoolIdMap = new Map<string, string>()
  for (const school of schools) {
    const { data, error } = await supabase.from('schools').insert({ name: school.name }).select('id').single()
    if (error) throw error
    schoolIdMap.set(school.id, data.id)
  }

  const classIdMap = new Map<string, string>()
  for (const schoolClass of classes) {
    const { data, error } = await supabase
      .from('classes')
      .insert({
        school_id: schoolIdMap.get(schoolClass.schoolId),
        name: schoolClass.name,
        section: schoolClass.section,
      })
      .select('id')
      .single()
    if (error) throw error
    classIdMap.set(schoolClass.id, data.id)
  }

  const studentIdMap = new Map<string, string>()
  for (const student of students) {
    const { data, error } = await supabase
      .from('students')
      .insert({
        school_id: schoolIdMap.get(student.schoolId),
        class_id: classIdMap.get(student.classId),
        name: student.name,
        guardian_contact: student.guardianContact,
      })
      .select('id')
      .single()
    if (error) throw error
    studentIdMap.set(student.id, data.id)
  }

  const feeCategoryIdMap = new Map<string, string>()
  for (const fee of feeCategories) {
    const { data, error } = await supabase
      .from('fee_categories')
      .insert({
        name: fee.name,
        type: fee.type,
        amount: fee.amount,
        applies_to: fee.appliesTo,
        target_ids: fee.targetIds.map((id) => classIdMap.get(id)).filter(Boolean),
        discount_percent: fee.discountPercent ?? null,
        penalty_percent: fee.penaltyPercent ?? null,
        due_date: fee.dueDate,
      })
      .select('id')
      .single()
    if (error) throw error
    feeCategoryIdMap.set(fee.id, data.id)
  }

  const tuitionFeeId = feeCategoryIdMap.get('fee-tuition')!
  const defaulterStudents = students.filter((_, index) => index % 4 === 0)
  const today = new Date()

  for (const [i, student] of defaulterStudents.entries()) {
    const daysOverdue = DAYS_OVERDUE_CYCLE[i % DAYS_OVERDUE_CYCLE.length]
    const dueDate = new Date(today)
    dueDate.setDate(dueDate.getDate() - daysOverdue)
    const amountDue = 1000 + ((i * 317) % 6000)

    const { error } = await supabase.from('fee_assignments').insert({
      student_id: studentIdMap.get(student.id),
      fee_category_id: tuitionFeeId,
      amount_due: amountDue,
      amount_paid: 0,
      due_date: dueDate.toISOString().slice(0, 10),
    })
    if (error) throw error
  }

  const paidStudents = students.filter((_, index) => index % 4 !== 0).slice(0, 60)
  const modes = ['upi', 'cash', 'cheque'] as const
  for (const [i, student] of paidStudents.entries()) {
    const amount = 1000 + ((i * 271) % 8000)
    const day = (i % 28) + 1
    const { error } = await supabase.from('transactions').insert({
      student_id: studentIdMap.get(student.id),
      mode: modes[i % modes.length],
      amount,
      date: `2026-07-${day.toString().padStart(2, '0')}`,
      status: 'success',
      receipt_id: `RCPT-2026-${(1000 + i).toString()}`,
    })
    if (error) throw error
  }

  for (const insight of aiInsights) {
    const { error } = await supabase.from('ai_alerts').insert({
      message: insight.text,
      severity: insight.category === 'fees' && insight.text.includes('dropped') ? 'high' : 'medium',
      created_at: insight.timestamp,
    })
    if (error) throw error
  }

  console.log(
    `Seeded ${schools.length} schools, ${classes.length} classes, ${students.length} students, ${feeCategories.length} fee categories, ${defaulterStudents.length} fee assignments, ${paidStudents.length} transactions, ${aiInsights.length} AI alerts.`
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
