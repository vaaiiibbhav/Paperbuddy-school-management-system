'use client'

import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Send, Eye } from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { EmptyState } from '@/components/shared/empty-state'
import { GlassCard } from '@/components/shared/glass-card'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { WhatsAppStatusBadge } from '@/components/notifications/whatsapp-status-badge'
import { useFilterStore } from '@/lib/store/use-filter-store'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { useDefaulterStore } from '@/lib/store/use-defaulter-store'
import { useNotificationStore } from '@/lib/store/use-notification-store'
import { studentsInScope } from '@/lib/selectors/overview-stats'
import { renderTemplate, DEFAULT_FEE_REMINDER_TEMPLATE } from '@/lib/whatsapp/templates'
import { formatCurrency, formatDate } from '@/lib/format'
import type { Defaulter, Student } from '@/lib/types'

const POLL_INTERVAL_MS = 4000
const TERMINAL_STATUSES = new Set(['read', 'failed'])

interface Recipient {
  defaulter: Defaulter
  student: Student
}

export default function NotificationCenterPage() {
  const schoolId = useFilterStore((state) => state.schoolId)
  const classId = useFilterStore((state) => state.classId)
  const students = useReferenceDataStore((state) => state.students)
  const defaulters = useDefaulterStore((state) => state.defaulters)
  const loadDefaulters = useDefaulterStore((state) => state.loadDefaulters)
  const logs = useNotificationStore((state) => state.logs)
  const sending = useNotificationStore((state) => state.sending)
  const loadLogs = useNotificationStore((state) => state.loadLogs)
  const sendNotifications = useNotificationStore((state) => state.sendNotifications)

  const [template, setTemplate] = useState(DEFAULT_FEE_REMINDER_TEMPLATE)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [previewOpen, setPreviewOpen] = useState(false)

  const scopedStudents = useMemo(() => studentsInScope(students, schoolId, classId), [students, schoolId, classId])
  const studentById = useMemo(() => new Map(students.map((s) => [s.id, s])), [students])

  const recipients = useMemo<Recipient[]>(() => {
    const scopedIds = new Set(scopedStudents.map((s) => s.id))
    return defaulters
      .filter((d) => scopedIds.has(d.studentId))
      .map((d) => ({ defaulter: d, student: studentById.get(d.studentId) }))
      .filter((r): r is Recipient => Boolean(r.student))
  }, [defaulters, scopedStudents, studentById])

  useEffect(() => {
    loadDefaulters().catch((err) => toast.error(err instanceof Error ? err.message : 'Failed to load defaulters'))
    loadLogs().catch(() => {})
  }, [loadDefaulters, loadLogs])

  useEffect(() => {
    const hasActive = logs.some((log) => !TERMINAL_STATUSES.has(log.status))
    if (!hasActive) return
    const interval = setInterval(() => {
      loadLogs().catch(() => {})
    }, POLL_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [logs, loadLogs])

  function toggleRecipient(studentId: string) {
    setSelectedIds((prev) => (prev.includes(studentId) ? prev.filter((id) => id !== studentId) : [...prev, studentId]))
  }

  function toggleSelectAll() {
    setSelectedIds((prev) => (prev.length === recipients.length ? [] : recipients.map((r) => r.defaulter.studentId)))
  }

  async function handleSend() {
    if (selectedIds.length === 0) {
      toast.error('Select at least one recipient.')
      return
    }
    try {
      const result = await sendNotifications(selectedIds, template)
      toast.success(`Queued ${result.queued} reminder(s)`)
      setSelectedIds([])
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send notifications')
    }
  }

  function previewFor(studentId: string): string {
    const recipient = recipients.find((r) => r.defaulter.studentId === studentId)
    if (!recipient) return ''
    // The real send resolves due_date from the authoritative fee_assignments row;
    // this reconstructs the same calendar day from daysOverdue for an accurate preview.
    const dueDate = new Date()
    dueDate.setDate(dueDate.getDate() - recipient.defaulter.daysOverdue)
    return renderTemplate(template, {
      student_name: recipient.student.name,
      amount_due: formatCurrency(recipient.defaulter.amountDue),
      due_date: formatDate(dueDate),
      payment_link: 'https://pay.feeflow.dev/preview',
    })
  }

  return (
    <div>
      <PageHeader
        title="Notification Center"
        description="Send templated WhatsApp fee reminders to defaulters and track delivery status."
        actions={
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setPreviewOpen(true)}
              disabled={selectedIds.length === 0}
              className="gap-1.5"
            >
              <Eye className="h-4 w-4" /> Preview
            </Button>
            <Button onClick={handleSend} disabled={sending || selectedIds.length === 0} className="gap-1.5">
              <Send className="h-4 w-4" /> {sending ? 'Sending…' : `Send (${selectedIds.length})`}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-200">Recipients</h3>
            <button onClick={toggleSelectAll} className="text-xs font-medium text-violet-400 hover:text-violet-300">
              {selectedIds.length === recipients.length && recipients.length > 0 ? 'Deselect all' : 'Select all'}
            </button>
          </div>

          {recipients.length === 0 ? (
            <EmptyState
              title="No defaulters in this scope"
              description="Switch school/class or check back once fees are overdue."
            />
          ) : (
            <div className="max-h-[360px] space-y-1 overflow-y-auto">
              {recipients.map(({ defaulter, student }) => (
                <label
                  key={defaulter.id}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-2 transition-colors hover:border-zinc-700"
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(defaulter.studentId)}
                      onChange={() => toggleRecipient(defaulter.studentId)}
                      className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 accent-violet-500"
                    />
                    <span className="text-sm text-zinc-200">{student.name}</span>
                  </span>
                  <span className="text-xs text-zinc-400">
                    {formatCurrency(defaulter.amountDue)} · {defaulter.daysOverdue}d overdue
                  </span>
                </label>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 text-sm font-semibold text-zinc-200">Template Editor</h3>
          <textarea
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
            rows={6}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3 text-sm text-zinc-200 outline-none focus:ring-1 focus:ring-violet-500"
          />
          <p className="mt-2 text-xs text-zinc-400">
            Variables: <code className="text-zinc-400">{'{{student_name}}'}</code>{' '}
            <code className="text-zinc-400">{'{{amount_due}}'}</code>{' '}
            <code className="text-zinc-400">{'{{due_date}}'}</code>{' '}
            <code className="text-zinc-400">{'{{payment_link}}'}</code>
          </p>
        </GlassCard>
      </div>

      <GlassCard className="mt-4">
        <h3 className="mb-3 text-sm font-semibold text-zinc-200">Message Log</h3>
        {logs.length === 0 ? (
          <EmptyState title="No messages sent yet" description="Select recipients above and send your first reminder." />
        ) : (
          <div className="max-h-[420px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Recipient</TableHead>
                  <TableHead className="text-zinc-400">Type</TableHead>
                  <TableHead className="text-zinc-400">Status</TableHead>
                  <TableHead className="text-zinc-400">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id} className="border-zinc-800">
                    <TableCell className="text-zinc-200">{log.recipient}</TableCell>
                    <TableCell className="text-zinc-400">{log.messageType.replace('_', ' ')}</TableCell>
                    <TableCell>
                      <WhatsAppStatusBadge status={log.status} />
                    </TableCell>
                    <TableCell className="text-zinc-400">{formatDate(log.timestamp)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </GlassCard>

      <Sheet open={previewOpen} onOpenChange={setPreviewOpen}>
        <SheetContent side="right" className="w-[380px] border-l border-zinc-800 bg-zinc-950 sm:w-[420px]">
          <SheetHeader>
            <SheetTitle className="text-zinc-100">Message Preview</SheetTitle>
          </SheetHeader>
          <div className="mt-4 space-y-3 overflow-y-auto px-1">
            {selectedIds.map((studentId) => (
              <div key={studentId} className="rounded-xl border border-zinc-800 bg-zinc-900 p-3">
                <p className="mb-1 text-xs font-semibold text-zinc-400">{studentById.get(studentId)?.name}</p>
                <p className="text-sm text-zinc-200">{previewFor(studentId)}</p>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
