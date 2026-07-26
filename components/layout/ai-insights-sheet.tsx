'use client'

import { useEffect, useState } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/shared/empty-state'
import { aiInsights } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'
import { useUIStore } from '@/lib/store/use-ui-store'
import { cn } from '@/lib/utils'
import type { WhatsAppLogEntry } from '@/lib/types'

const STATUS_TONE: Record<string, string> = {
  queued: 'border-white/20 bg-white/10 text-slate-300',
  sent: 'border-slate-400/30 bg-slate-400/10 text-slate-300',
  delivered: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  read: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  failed: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
}

export function AIInsightsSheet() {
  const open = useUIStore((state) => state.aiPanelOpen)
  const setOpen = useUIStore((state) => state.setAiPanelOpen)
  const [whatsappLog, setWhatsappLog] = useState<WhatsAppLogEntry[]>([])

  useEffect(() => {
    if (!open) return
    fetch('/api/whatsapp/logs')
      .then((response) => (response.ok ? response.json() : []))
      .then(setWhatsappLog)
      .catch(() => setWhatsappLog([]))
  }, [open])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-[380px] border-white/10 bg-[#0B0F19] sm:w-[420px]">
        <SheetHeader>
          <SheetTitle className="text-slate-100">AI Insights & Notifications</SheetTitle>
        </SheetHeader>
        <Tabs defaultValue="insights" className="mt-4 flex h-[calc(100%-4rem)] flex-col px-4">
          <TabsList className="grid w-full grid-cols-2 bg-white/5">
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="whatsapp">WhatsApp Log</TabsTrigger>
          </TabsList>
          <TabsContent value="insights" className="mt-3 flex-1 overflow-hidden">
            <ScrollArea className="h-full pr-3">
              <div className="space-y-3">
                {aiInsights.map((insight) => (
                  <div key={insight.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-sm text-slate-200">{insight.text}</p>
                    <p className="mt-1 text-xs text-slate-500">{formatDate(insight.timestamp)}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
          <TabsContent value="whatsapp" className="mt-3 flex-1 overflow-hidden">
            <ScrollArea className="h-full pr-3">
              {whatsappLog.length === 0 ? (
                <EmptyState title="No WhatsApp activity yet" description="Sent reminders will show up here." />
              ) : (
                <div className="space-y-2">
                  {whatsappLog.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
                      <div>
                        <p className="text-sm text-slate-200">{entry.recipient}</p>
                        <p className="text-xs text-slate-500">{entry.messageType.replace('_', ' ')}</p>
                      </div>
                      <Badge variant="outline" className={cn('capitalize', STATUS_TONE[entry.status])}>
                        {entry.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}
