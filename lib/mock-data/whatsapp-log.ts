import type { WhatsAppLogEntry, WhatsAppStatus, WhatsAppMessageType } from '@/lib/types'
import { students } from './students'

const STATUSES: WhatsAppStatus[] = ['sent', 'delivered', 'read']
const TYPES: WhatsAppMessageType[] = ['fee_reminder', 'attendance_alert']

export const whatsappLog: WhatsAppLogEntry[] = Array.from({ length: 30 }, (_, i) => {
  const student = students[(i * 11) % students.length]
  const hour = (i % 12) + 8
  return {
    id: `wa-${i}`,
    recipient: student.name,
    messageType: TYPES[i % TYPES.length],
    status: STATUSES[i % STATUSES.length],
    timestamp: `2026-07-${((i % 5) + 20).toString().padStart(2, '0')}T${hour.toString().padStart(2, '0')}:00:00Z`,
  }
})
