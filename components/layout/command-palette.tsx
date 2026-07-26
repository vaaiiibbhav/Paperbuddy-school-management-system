'use client'

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { useUIStore } from '@/lib/store/use-ui-store'
import { navItems } from './nav-items'
import { cn } from '@/lib/utils'

export function CommandPalette() {
  const open = useUIStore((state) => state.commandPaletteOpen)
  const setOpen = useUIStore((state) => state.setCommandPaletteOpen)
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Reset the search + selection whenever the palette opens or the query
  // changes — adjusting state during render (rather than in an effect)
  // avoids the extra "commit, then immediately re-render" round trip;
  // this is the same pattern already used by FeeCrudModal in this codebase.
  const [prevOpen, setPrevOpen] = useState(open)
  const [prevQuery, setPrevQuery] = useState(query)
  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) setQuery('')
  }
  if (query !== prevQuery) {
    setPrevQuery(query)
    setActiveIndex(0)
  }

  const results = useMemo(
    () => navItems.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase())),
    [query]
  )

  useEffect(() => {
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(!open)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, setOpen])

  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open])

  function navigateTo(href: string) {
    setOpen(false)
    router.push(href)
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const target = results[activeIndex]
      if (target) navigateTo(target.href)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md gap-0 overflow-hidden border-zinc-800 bg-zinc-900 p-0 shadow-xl">
        <DialogTitle className="sr-only">Quick navigation</DialogTitle>
        <div className="flex items-center gap-2 border-b border-zinc-800 px-3 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-zinc-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to a page…"
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <kbd className="rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
            Esc
          </kbd>
        </div>
        <div className="max-h-72 overflow-y-auto p-1.5">
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-zinc-400">No matching pages.</p>
          ) : (
            results.map((item, index) => (
              <button
                key={item.href}
                type="button"
                onClick={() => navigateTo(item.href)}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
                  index === activeIndex ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-300'
                )}
              >
                <item.icon className="h-4 w-4 shrink-0 text-zinc-400" />
                {item.label}
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
