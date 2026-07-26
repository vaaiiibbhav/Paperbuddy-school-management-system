'use client'

import { useMemo, useState } from 'react'
import { AlertTriangle, Download } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'
import { EmptyState } from '@/components/shared/empty-state'
import { StatusBadge } from '@/components/shared/status-badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { formatCurrency } from '@/lib/format'
import { downloadCsv } from '@/lib/export/csv'
import { buildDefaulterExportRows, defaultersToCsv } from '@/lib/export/defaulters-export'
import type { RiskAssessment, RiskLevel } from '@/lib/selectors/risk-assessment'
import type { FeeType } from '@/lib/types'

const RISK_TONE: Record<RiskLevel, 'danger' | 'warning' | 'success'> = {
  HIGH: 'danger',
  MEDIUM: 'warning',
  LOW: 'success',
}

const FEE_TYPE_LABEL: Record<FeeType, string> = {
  tuition: 'Tuition',
  transport: 'Transport',
  late: 'Late Fee',
  custom: 'Custom',
}

interface DefaulterRiskTableProps {
  assessments: RiskAssessment[]
}

export function DefaulterRiskTable({ assessments }: DefaulterRiskTableProps) {
  const students = useReferenceDataStore((state) => state.students)
  const classes = useReferenceDataStore((state) => state.classes)
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'all'>('all')
  const [classFilter, setClassFilter] = useState<string>('all')
  const [feeTypeFilter, setFeeTypeFilter] = useState<FeeType | 'all'>('all')

  const studentById = useMemo(() => new Map(students.map((s) => [s.id, s])), [students])
  const classById = useMemo(() => new Map(classes.map((c) => [c.id, c])), [classes])

  const availableClasses = useMemo(() => {
    const classIds = new Set(
      assessments.map((a) => studentById.get(a.studentId)?.classId).filter((id): id is string => Boolean(id))
    )
    return classes.filter((c) => classIds.has(c.id))
  }, [assessments, studentById, classes])

  const filtered = assessments.filter((a) => {
    const student = studentById.get(a.studentId)
    if (riskFilter !== 'all' && a.riskLevel !== riskFilter) return false
    if (classFilter !== 'all' && student?.classId !== classFilter) return false
    if (feeTypeFilter !== 'all' && a.feeType !== feeTypeFilter) return false
    return true
  })

  function handleExport() {
    const rows = buildDefaulterExportRows(filtered, studentById, classById)
    downloadCsv(`defaulters-${new Date().toISOString().slice(0, 10)}.csv`, defaultersToCsv(rows))
  }

  return (
    <GlassCard>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-zinc-200">Defaulter Risk Table</h3>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExport} disabled={filtered.length === 0} className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Export CSV
          </Button>
          <Select value={riskFilter} onValueChange={(v) => setRiskFilter(v as RiskLevel | 'all')}>
            <SelectTrigger className="w-[130px] border-zinc-800 bg-zinc-800/50 text-zinc-200">
              <SelectValue placeholder="Risk Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All risk levels</SelectItem>
              <SelectItem value="HIGH">High</SelectItem>
              <SelectItem value="MEDIUM">Medium</SelectItem>
              <SelectItem value="LOW">Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={classFilter} onValueChange={setClassFilter}>
            <SelectTrigger className="w-[140px] border-zinc-800 bg-zinc-800/50 text-zinc-200">
              <SelectValue placeholder="Class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All classes</SelectItem>
              {availableClasses.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name} - {c.section}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={feeTypeFilter} onValueChange={(v) => setFeeTypeFilter(v as FeeType | 'all')}>
            <SelectTrigger className="w-[140px] border-zinc-800 bg-zinc-800/50 text-zinc-200">
              <SelectValue placeholder="Fee Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              <SelectItem value="tuition">Tuition</SelectItem>
              <SelectItem value="transport">Transport</SelectItem>
              <SelectItem value="late">Late Fee</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No defaulters match these filters" icon={AlertTriangle} />
      ) : (
        <div className="max-h-[420px] overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400">Student</TableHead>
                <TableHead className="text-zinc-400">Class</TableHead>
                <TableHead className="text-zinc-400">Fee Category</TableHead>
                <TableHead className="text-zinc-400">Outstanding</TableHead>
                <TableHead className="text-zinc-400">Days Overdue</TableHead>
                <TableHead className="text-zinc-400">Risk</TableHead>
                <TableHead className="text-zinc-400">Recommendation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((a) => {
                const student = studentById.get(a.studentId)
                const schoolClass = student ? classById.get(student.classId) : undefined
                return (
                  <TableRow key={a.id} className="border-zinc-800">
                    <TableCell className="text-zinc-200">{student?.name ?? 'Unknown student'}</TableCell>
                    <TableCell className="text-zinc-400">
                      {schoolClass ? `${schoolClass.name} - ${schoolClass.section}` : '—'}
                    </TableCell>
                    <TableCell className="text-zinc-400">{FEE_TYPE_LABEL[a.feeType]}</TableCell>
                    <TableCell className="text-zinc-200">{formatCurrency(a.outstandingAmount)}</TableCell>
                    <TableCell className="text-zinc-400">{a.daysOverdue}</TableCell>
                    <TableCell>
                      <StatusBadge label={a.riskLevel} tone={RISK_TONE[a.riskLevel]} />
                    </TableCell>
                    <TableCell className="max-w-xs whitespace-normal text-xs text-zinc-400">{a.recommendation}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </GlassCard>
  )
}
