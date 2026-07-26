import type { LucideIcon } from 'lucide-react'
import { LayoutDashboard, Wallet, CalendarCheck, GraduationCap, BarChart3, MessageCircle } from 'lucide-react'

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/fees', label: 'Fee Management', icon: Wallet },
  { href: '/notifications', label: 'Notifications', icon: MessageCircle },
  { href: '/attendance', label: 'Attendance', icon: CalendarCheck },
  { href: '/academics', label: 'Academic Performance', icon: GraduationCap },
]
