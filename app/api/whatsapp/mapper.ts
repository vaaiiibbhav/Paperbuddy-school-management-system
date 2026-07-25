import type { WhatsAppLogEntry } from '@/lib/types'

export function toWhatsAppLogEntry(
  row: { id: string; message_type: string; status: string; sent_at: string },
  recipientName: string
): WhatsAppLogEntry {
  return {
    id: row.id,
    recipient: recipientName,
    messageType: row.message_type as WhatsAppLogEntry['messageType'],
    status: row.status as WhatsAppLogEntry['status'],
    timestamp: row.sent_at,
  }
}
