'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'motion/react'
import { ChevronsLeft, ChevronsRight, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { navItems } from './nav-items'
import { useUIStore } from '@/lib/store/use-ui-store'
import { AIInsightsPanel } from './ai-insights-panel'

function SidebarContent({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-4 py-5">
        <div className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400" />
        {!collapsed && <span className="text-lg font-semibold tracking-tight text-slate-100">FeeFlow</span>}
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {navItems.map((item) => {
          const active = pathname === item.href
          const link = (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-white/10 text-slate-100 shadow-[0_0_0_1px_rgba(255,255,255,0.1)]'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              )}
            >
              <item.icon className={cn('h-5 w-5 shrink-0', active && 'text-violet-400')} />
              {!collapsed && <span>{item.label}</span>}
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
      </nav>

      <div className="border-t border-white/10 px-3 py-4">
        <AIInsightsPanel collapsed={collapsed} />
      </div>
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
        <Button variant="ghost" size="icon" className="shrink-0 text-slate-400 hover:text-slate-100 lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[260px] border-white/10 bg-[#0B0F19] p-0">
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
      className="relative hidden shrink-0 border-r border-white/10 bg-[#0B0F19]/80 backdrop-blur-xl lg:block"
    >
      <SidebarContent collapsed={collapsed} />
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="absolute -right-3 top-6 h-6 w-6 rounded-full border border-white/10 bg-[#0B0F19] text-slate-400 hover:text-slate-100"
      >
        {collapsed ? <ChevronsRight className="h-3.5 w-3.5" /> : <ChevronsLeft className="h-3.5 w-3.5" />}
      </Button>
    </motion.aside>
  )
}
