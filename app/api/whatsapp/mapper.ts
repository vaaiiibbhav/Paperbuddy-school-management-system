import type { WhatsAppLogEntry } from '@/lib/types'

export function toWhatsAppLogEntry(
  row: { id: string; message_type: string; status: string; sent_at: string | null; created_at: string },
  recipientName: string
): WhatsAppLogEntry {
  return {
    id: row.id,
    recipient: recipientName,
    messageType: row.message_type as WhatsAppLogEntry['messageType'],
    status: row.status as WhatsAppLogEntry['status'],
    // A queued message has no sent_at yet — created_at (always present) keeps
    // it sorting/displaying correctly until it progresses to 'sent'.
    timestamp: row.sent_at ?? row.created_at,
  }
}
