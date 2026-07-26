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
  const setCommandPaletteOpen = useUIStore((state) => state.setCommandPaletteOpen)
  const currentPage = navItems.find((item) => item.href === pathname)?.label ?? 'FeeFlow'

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="flex items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950 px-4 py-3 md:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <MobileSidebarTrigger />
        <h1 className="truncate text-base font-semibold text-zinc-100 md:text-lg">{currentPage}</h1>
      </div>

      <div className="hidden items-center gap-2 md:flex">
        <GlobalFilters />
      </div>

      <div className="flex items-center gap-2 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="border-zinc-800 bg-zinc-800/50">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="border-zinc-800 bg-[#18181b]">
            <SheetHeader>
              <SheetTitle className="text-zinc-100">Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <GlobalFilters />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-zinc-100 sm:flex"
        >
          <Search className="h-3.5 w-3.5" />
          Search
          <kbd className="rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
            ⌘K
          </kbd>
        </button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCommandPaletteOpen(true)}
          className="text-zinc-400 hover:text-zinc-100 sm:hidden"
        >
          <Search className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="relative text-zinc-400 hover:text-zinc-100"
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
          <DropdownMenuContent align="end" className="border-zinc-800 bg-[#18181b]">
            <DropdownMenuItem onClick={handleLogout} className="gap-2 text-rose-400 focus:text-rose-300">
              <LogOut className="h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
