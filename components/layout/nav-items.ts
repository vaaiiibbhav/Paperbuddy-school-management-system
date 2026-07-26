import type { LucideIcon } from 'lucide-react'
import { LayoutDashboard, Wallet, CalendarCheck, GraduationCap, BarChart3, MessageCircle } from 'lucide-react'

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

// Grouped by dashboard sub-module for the sidebar; flattened below into
// `navItems` for consumers that just need the full list (command palette,
// topbar page-title lookup).
export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ href: '/', label: 'Overview', icon: LayoutDashboard }],
  },
  {
    label: 'Financials',
    items: [
      { href: '/analytics', label: 'Analytics', icon: BarChart3 },
      { href: '/fees', label: 'Fee Management', icon: Wallet },
      { href: '/notifications', label: 'Notifications', icon: MessageCircle },
    ],
  },
  {
    label: 'Academic',
    items: [
      { href: '/attendance', label: 'Attendance', icon: CalendarCheck },
      { href: '/academics', label: 'Academic Performance', icon: GraduationCap },
    ],
  },
]

export const navItems: NavItem[] = navGroups.flatMap((group) => group.items)
