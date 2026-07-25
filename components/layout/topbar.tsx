'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Search, Bell, SlidersHorizontal, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { GlobalFilters } from './global-filters'
import { MobileSidebarTrigger } from './sidebar'
import { navItems } from './nav-items'
import { useUIStore } from '@/lib/store/use-ui-store'

export function Topbar() {
  const pathname = usePathname()
  const router = useRouter()
  const setAiPanelOpen = useUIStore((state) => state.setAiPanelOpen)
  const currentPage = navItems.find((item) => item.href === pathname)?.label ?? 'FeeFlow'

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0B0F19]/60 px-4 py-3 backdrop-blur-xl md:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <MobileSidebarTrigger />
        <h1 className="truncate text-base font-semibold text-slate-100 md:text-lg">{currentPage}</h1>
      </div>

      <div className="hidden items-center gap-2 md:flex">
        <GlobalFilters />
      </div>

      <div className="flex items-center gap-2 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="border-white/10 bg-white/5">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="border-white/10 bg-[#0B0F19]">
            <SheetHeader>
              <SheetTitle className="text-slate-100">Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <GlobalFilters />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="hidden text-slate-400 hover:text-slate-100 sm:inline-flex">
          <Search className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="relative text-slate-400 hover:text-slate-100"
          onClick={() => setAiPanelOpen(true)}
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-violet-500" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button aria-label="Account menu">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-gradient-to-br from-violet-500 to-cyan-400 text-xs text-white">FF</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="border-white/10 bg-[#0B0F19]">
            <DropdownMenuItem onClick={handleLogout} className="gap-2 text-rose-400 focus:text-rose-300">
              <LogOut className="h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
