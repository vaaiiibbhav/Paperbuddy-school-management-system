import type { Insight } from '@/lib/types'

export const aiInsights: Insight[] = [
  { id: 'ins-1', text: 'Fee collection dropped 18% vs last month for Grade 8.', category: 'fees', timestamp: '2026-07-24T09:00:00Z' },
  { id: 'ins-2', text: '42 students are below 75% attendance this term.', category: 'attendance', timestamp: '2026-07-24T08:30:00Z' },
  { id: 'ins-3', text: 'UPI now accounts for 61% of all fee payments, up from 48%.', category: 'fees', timestamp: '2026-07-23T18:00:00Z' },
  { id: 'ins-4', text: 'Grade 5 Section A has the highest average test score this month.', category: 'academics', timestamp: '2026-07-23T14:00:00Z' },
  { id: 'ins-5', text: '12 high-urgency defaulters have not responded to 3+ reminders.', category: 'fees', timestamp: '2026-07-23T10:15:00Z' },
  { id: 'ins-6', text: 'Transport fee defaults are concentrated in Riverside Public School.', category: 'fees', timestamp: '2026-07-22T16:45:00Z' },
  { id: 'ins-7', text: 'Attendance improved 6% week-over-week after WhatsApp reminders began.', category: 'attendance', timestamp: '2026-07-22T09:00:00Z' },
  { id: 'ins-8', text: 'Cheque payments are taking 2 days longer to reconcile on average.', category: 'fees', timestamp: '2026-07-21T11:20:00Z' },
  { id: 'ins-9', text: '5 students moved from Medium to High urgency this week.', category: 'fees', timestamp: '2026-07-21T08:00:00Z' },
  { id: 'ins-10', text: 'Overall MTD revenue is trending 9% above target.', category: 'fees', timestamp: '2026-07-20T09:30:00Z' },
]
