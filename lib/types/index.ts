export type FeeType = 'tuition' | 'transport' | 'late' | 'custom'
export type FeeAppliesTo = 'all' | 'class' | 'student'
export type PaymentMode = 'upi' | 'cash' | 'cheque'
export type UrgencyTier = 'high' | 'medium' | 'low'
export type WhatsAppStatus = 'queued' | 'sent' | 'delivered' | 'read' | 'failed'
export type WhatsAppMessageType = 'fee_reminder' | 'attendance_alert'

export interface School {
  id: string
  name: string
}

export interface SchoolClass {
  id: string
  schoolId: string
  name: string
  section: string
}

export interface Student {
  id: string
  name: string
  classId: string
  schoolId: string
  guardianContact: string
}

export interface FeeCategory {
  id: string
  name: string
  type: FeeType
  amount: number
  appliesTo: FeeAppliesTo
  targetIds: string[]
  discountPercent?: number
  penaltyPercent?: number
  dueDate: string
}

export interface Defaulter {
  id: string
  studentId: string
  amountDue: number
  daysOverdue: number
  urgency: UrgencyTier
}

export interface Transaction {
  id: string
  studentId: string
  mode: PaymentMode
  amount: number
  date: string
  status: 'success' | 'pending' | 'failed'
  receiptId: string
}

export interface Insight {
  id: string
  text: string
  category: string
  timestamp: string
}

export interface WhatsAppLogEntry {
  id: string
  recipient: string
  messageType: WhatsAppMessageType
  status: WhatsAppStatus
  timestamp: string
}
