export interface Alert {
  id: string
  message: string
  severity: 'high' | 'medium'
}

export const alerts: Alert[] = [
  { id: 'alert-1', message: '42 students are below 75% attendance this term.', severity: 'high' },
  { id: 'alert-2', message: '12 high-urgency fee defaulters have not responded to 3+ reminders.', severity: 'high' },
  { id: 'alert-3', message: 'Fee collection dropped 18% vs last month for Grade 8.', severity: 'medium' },
]
