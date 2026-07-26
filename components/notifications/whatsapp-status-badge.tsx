import { StatusBadge } from '@/components/shared/status-badge'
import type { WhatsAppStatus } from '@/lib/types'

const STATUS_CONFIG: Record<WhatsAppStatus, { label: string; tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = {
  queued: { label: 'Queued', tone: 'neutral' },
  sent: { label: 'Sent', tone: 'info' },
  delivered: { label: 'Delivered', tone: 'info' },
  read: { label: 'Read', tone: 'success' },
  failed: { label: 'Failed', tone: 'danger' },
}

interface WhatsAppStatusBadgeProps {
  status: WhatsAppStatus
}

export function WhatsAppStatusBadge({ status }: WhatsAppStatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  return <StatusBadge label={config.label} tone={config.tone} />
}
