import { PlaceholderView } from '@/components/shared/placeholder-view'
import { CalendarCheck } from 'lucide-react'

export default function AttendancePage() {
  return (
    <PlaceholderView
      title="Attendance dashboard"
      description="Heatmaps, monthly trends, and WhatsApp alerts are coming in a future build pass."
      icon={CalendarCheck}
    />
  )
}
