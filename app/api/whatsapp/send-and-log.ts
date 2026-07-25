import type { SupabaseClient } from '@supabase/supabase-js'
import { SimulatedWhatsAppProvider } from '@/lib/whatsapp/provider'
import { simulateLifecycle } from '@/lib/whatsapp/lifecycle'
import { toWhatsAppLogEntry } from './mapper'
import type { WhatsAppLogEntry, WhatsAppMessageType } from '@/lib/types'

const provider = new SimulatedWhatsAppProvider()

export async function sendAndLog(
  supabase: SupabaseClient,
  student: { id: string; name: string; guardian_contact: string },
  messageType: WhatsAppMessageType
): Promise<WhatsAppLogEntry> {
  const sentAt = new Date()
  await provider.send(student.guardian_contact, `FeeFlow notification for ${student.name}`)
  const { deliveredAt, readAt } = simulateLifecycle(sentAt)

  const { data, error } = await supabase
    .from('whatsapp_logs')
    .insert({
      recipient_student_id: student.id,
      message_type: messageType,
      status: readAt ? 'read' : 'delivered',
      sent_at: sentAt.toISOString(),
      delivered_at: deliveredAt.toISOString(),
      read_at: readAt ? readAt.toISOString() : null,
    })
    .select('*')
    .single()

  // Throw the original Supabase error (not a wrapped Error) so callers can
  // inspect `.code` and translate it into a clean 4xx via toRouteError
  // instead of leaking the raw Postgres message.
  if (error) throw error
  return toWhatsAppLogEntry(data, student.name)
}
