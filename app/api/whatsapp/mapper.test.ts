import { describe, it, expect } from 'vitest'
import { toWhatsAppLogEntry } from './mapper'

describe('toWhatsAppLogEntry', () => {
  it('maps a row and recipient name to a WhatsAppLogEntry DTO', () => {
    const row = {
      id: 'log-1',
      message_type: 'fee_reminder',
      status: 'delivered',
      sent_at: '2026-07-25T10:00:00.000Z',
      created_at: '2026-07-25T09:59:58.000Z',
    }

    expect(toWhatsAppLogEntry(row, 'Asha Verma')).toEqual({
      id: 'log-1',
      recipient: 'Asha Verma',
      messageType: 'fee_reminder',
      status: 'delivered',
      timestamp: '2026-07-25T10:00:00.000Z',
    })
  })

  it('falls back to created_at as the timestamp when sent_at is null (a queued message)', () => {
    const row = {
      id: 'log-2',
      message_type: 'fee_reminder',
      status: 'queued',
      sent_at: null,
      created_at: '2026-07-25T09:59:58.000Z',
    }

    expect(toWhatsAppLogEntry(row, 'Asha Verma').timestamp).toBe('2026-07-25T09:59:58.000Z')
  })
})
