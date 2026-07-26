'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'motion/react'
import { ChevronsLeft, ChevronsRight, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { navGroups } from './nav-items'
import { useUIStore } from '@/lib/store/use-ui-store'
import { AIInsightsPanel } from './ai-insights-panel'
import { Logo } from '@/components/shared/logo'

function SidebarContent({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-4 py-5">
        <Logo showWordmark={!collapsed} />
      </div>

      <nav className="flex-1 space-y-4 px-2">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                {group.label}
              </p>
            )}
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href
                const link = (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      active ? 'text-zinc-100' : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="sidebar-active-pill"
                        className="absolute inset-0 rounded-lg bg-zinc-800"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                    {active && (
                      <span className="absolute left-0 top-1/2 z-10 h-5 w-1 -translate-y-1/2 rounded-r-full bg-violet-500" />
                    )}
                    <item.icon className={cn('relative z-10 h-5 w-5 shrink-0', active && 'text-violet-400')} />
                    {!collapsed && <span className="relative z-10">{item.label}</span>}
                  </Link>
                )

                if (!collapsed) return link

                return (
                  <Tooltip key={item.href}>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right">{item.label}</TooltipContent>
                  </Tooltip>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-zinc-800 px-3 py-4">
        <AIInsightsPanel collapsed={collapsed} />
      </div>

      {!collapsed && (
        <div className="border-t border-zinc-800 px-4 py-3">
          <span className="font-mono text-[11px] text-zinc-500">
            Built by <span className="font-semibold text-zinc-300">Team Rocket 🚀</span>
          </span>
        </div>
      )}
    </div>
  )
}

/**
 * The off-canvas mobile navigation. Rendered inside the Topbar's left slot (not as a
 * sibling of the desktop rail) so the hamburger sits inline with the page title instead
 * of becoming a full-height flex column beside the whole page below the `lg` breakpoint.
 */
export function MobileSidebarTrigger() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="shrink-0 text-zinc-400 hover:text-zinc-100 lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[260px] p-0">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SidebarContent collapsed={false} />
      </SheetContent>
    </Sheet>
  )
}

export function Sidebar() {
  const collapsed = useUIStore((state) => state.sidebarCollapsed)
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="relative hidden shrink-0 border-r border-zinc-800 bg-zinc-950 lg:block"
    >
      <SidebarContent collapsed={collapsed} />
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="absolute -right-3 top-6 h-6 w-6 rounded-full border border-zinc-800 bg-[#18181b] text-zinc-400 hover:text-zinc-100"
      >
        {collapsed ? <ChevronsRight className="h-3.5 w-3.5" /> : <ChevronsLeft className="h-3.5 w-3.5" />}
      </Button>
    </motion.aside>
  )
}
