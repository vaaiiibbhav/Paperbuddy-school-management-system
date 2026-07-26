'use client'

import { useEffect, useMemo, useState } from 'react'
import { Plus, Wallet, TrendingUp, AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/page-header'
import { EmptyState } from '@/components/shared/empty-state'
import { GlassCard } from '@/components/shared/glass-card'
import { StatusBadge } from '@/components/shared/status-badge'
import { MetricCard } from '@/components/analytics/metric-card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FeeCategoryCard } from '@/components/fees/fee-category-card'
import { FeeCrudModal } from '@/components/fees/fee-crud-modal'
import { DefaulterBoard } from '@/components/fees/defaulter-board'
import { ReconciliationChart } from '@/components/fees/reconciliation-chart'
import { TransactionLog } from '@/components/fees/transaction-log'
import { DefaulterRiskTable } from '@/components/analytics/defaulter-risk-table'
import { useFeeStore } from '@/lib/store/use-fee-store'
import { useDefaulterStore } from '@/lib/store/use-defaulter-store'
import { useRiskAssessmentStore } from '@/lib/store/use-risk-assessment-store'
import { useFilterStore } from '@/lib/store/use-filter-store'
import { useReferenceDataStore } from '@/lib/store/use-reference-data-store'
import { studentsInScope } from '@/lib/selectors/overview-stats'
import { formatCurrency } from '@/lib/format'
import type { FeeCategory } from '@/lib/types'
import type { CollectionRiskLevel } from '@/lib/store/use-fee-store'

const RISK_TONE: Record<CollectionRiskLevel, 'danger' | 'warning' | 'success'> = {
  HIGH: 'danger',
  MEDIUM: 'warning',
  LOW: 'success',
}

export default function FeeManagementPage() {
  const feeCategories = useFeeStore((state) => state.feeCategories)
  const deleteFee = useFeeStore((state) => state.deleteFee)
  const loadFees = useFeeStore((state) => state.loadFees)
  const loadTransactions = useFeeStore((state) => state.loadTransactions)
  const totalFeeCatalogValue = useFeeStore((state) => state.totalFeeCatalogValue)
  const totalCollected = useFeeStore((state) => state.totalCollected)
  const collectionRiskScore = useFeeStore((state) => state.collectionRiskScore)
  const defaulters = useDefaulterStore((state) => state.defaulters)
  const loadDefaulters = useDefaulterStore((state) => state.loadDefaulters)
  const assessments = useRiskAssessmentStore((state) => state.assessments)
  const loadRiskAssessments = useRiskAssessmentStore((state) => state.loadRiskAssessments)
  const schoolId = useFilterStore((state) => state.schoolId)
  const classId = useFilterStore((state) => state.classId)
  const students = useReferenceDataStore((state) => state.students)
  const transactions = useReferenceDataStore((state) => state.transactions)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingFee, setEditingFee] = useState<FeeCategory | null>(null)
  const outstanding = Math.max(totalFeeCatalogValue - totalCollected, 0)

  // Global School/Class filters slice the per-student views (Defaulter Board,
  // Reconciliation). Fee categories are not per-student, so that tab is unscoped.
  const scopedStudentIds = useMemo(
    () => new Set(studentsInScope(students, schoolId, classId).map((student) => student.id)),
    [students, schoolId, classId]
  )
  const scopedDefaulters = useMemo(
    () => defaulters.filter((defaulter) => scopedStudentIds.has(defaulter.studentId)),
    [defaulters, scopedStudentIds]
  )
  const scopedTransactions = useMemo(
    () => transactions.filter((txn) => scopedStudentIds.has(txn.studentId)),
    [scopedStudentIds]
  )
  const scopedAssessments = useMemo(
    () => assessments.filter((assessment) => scopedStudentIds.has(assessment.studentId)),
    [assessments, scopedStudentIds]
  )

  useEffect(() => {
    Promise.all([loadFees(), loadDefaulters(), loadTransactions()]).catch((err) => {
      toast.error(err instanceof Error ? err.message : 'Failed to load fee data')
    })
  }, [loadFees, loadDefaulters, loadTransactions])

  useEffect(() => {
    if (!schoolId) return
    loadRiskAssessments(schoolId, classId).catch((err) => {
      toast.error(err instanceof Error ? err.message : 'Failed to load risk assessments')
    })
  }, [schoolId, classId, loadRiskAssessments])

  function openCreateModal() {
    setEditingFee(null)
    setModalOpen(true)
  }

  function openEditModal(fee: FeeCategory) {
    setEditingFee(fee)
    setModalOpen(true)
  }

  async function handleDelete(fee: FeeCategory) {
    try {
      await deleteFee(fee.id)
      toast.success(`${fee.name} deleted`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  return (
    <div>
      <PageHeader
        title="Fee Management"
        description="Configure fee categories, track defaulters, and reconcile payments."
        actions={
          <Button onClick={openCreateModal} className="gap-1.5">
            <Plus className="h-4 w-4" /> Add Fee
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Fee Catalog Value"
          value={totalFeeCatalogValue}
          icon={Wallet}
          glow="violet"
          format={formatCurrency}
        />
        <MetricCard label="Total Collected" value={totalCollected} icon={TrendingUp} glow="emerald" format={formatCurrency} />
        <MetricCard label="Outstanding" value={outstanding} icon={AlertTriangle} glow="amber" format={formatCurrency} />
        <GlassCard glow={collectionRiskScore === 'HIGH' ? 'rose' : collectionRiskScore === 'MEDIUM' ? 'amber' : 'emerald'}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-400">Collection Risk</p>
              <div className="mt-2">
                <StatusBadge label={collectionRiskScore} tone={RISK_TONE[collectionRiskScore]} />
              </div>
            </div>
            <div className="rounded-lg bg-zinc-800 p-2.5 text-zinc-300">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
        </GlassCard>
      </div>

      <Tabs defaultValue="categories">
        <TabsList className="bg-zinc-800/50">
          <TabsTrigger value="categories">Fee Categories</TabsTrigger>
          <TabsTrigger value="defaulters">Defaulter Board</TabsTrigger>
          <TabsTrigger value="risk">Risk Assessment</TabsTrigger>
          <TabsTrigger value="reconciliation">Reconciliation</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="mt-4">
          {feeCategories.length === 0 ? (
            <EmptyState
              title="No fee categories yet"
              description="Use “Add Fee” to create your first fee category."
              icon={Wallet}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {feeCategories.map((fee) => (
                <FeeCategoryCard key={fee.id} fee={fee} onEdit={() => openEditModal(fee)} onDelete={() => handleDelete(fee)} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="defaulters" className="mt-4">
          <DefaulterBoard defaulters={scopedDefaulters} />
        </TabsContent>

        <TabsContent value="risk" className="mt-4">
          <DefaulterRiskTable assessments={scopedAssessments} />
        </TabsContent>

        <TabsContent value="reconciliation" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr]">
            <ReconciliationChart transactions={scopedTransactions} />
            <TransactionLog transactions={scopedTransactions} />
          </div>
        </TabsContent>
      </Tabs>

      <FeeCrudModal open={modalOpen} onOpenChange={setModalOpen} fee={editingFee} />
    </div>
  )
}
