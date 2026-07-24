'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/page-header'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FeeCategoryCard } from '@/components/fees/fee-category-card'
import { FeeCrudModal } from '@/components/fees/fee-crud-modal'
import { DefaulterBoard } from '@/components/fees/defaulter-board'
import { ReconciliationChart } from '@/components/fees/reconciliation-chart'
import { TransactionLog } from '@/components/fees/transaction-log'
import { useFeeStore } from '@/lib/store/use-fee-store'
import { useDefaulterStore } from '@/lib/store/use-defaulter-store'
import { transactions } from '@/lib/mock-data'
import type { FeeCategory } from '@/lib/types'

export default function FeeManagementPage() {
  const feeCategories = useFeeStore((state) => state.feeCategories)
  const deleteFee = useFeeStore((state) => state.deleteFee)
  const defaulters = useDefaulterStore((state) => state.defaulters)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingFee, setEditingFee] = useState<FeeCategory | null>(null)

  function openCreateModal() {
    setEditingFee(null)
    setModalOpen(true)
  }

  function openEditModal(fee: FeeCategory) {
    setEditingFee(fee)
    setModalOpen(true)
  }

  function handleDelete(fee: FeeCategory) {
    deleteFee(fee.id)
    toast.success(`${fee.name} deleted`)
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

      <Tabs defaultValue="categories">
        <TabsList className="bg-white/5">
          <TabsTrigger value="categories">Fee Categories</TabsTrigger>
          <TabsTrigger value="defaulters">Defaulter Board</TabsTrigger>
          <TabsTrigger value="reconciliation">Reconciliation</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="mt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {feeCategories.map((fee) => (
              <FeeCategoryCard key={fee.id} fee={fee} onEdit={() => openEditModal(fee)} onDelete={() => handleDelete(fee)} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="defaulters" className="mt-4">
          <DefaulterBoard defaulters={defaulters} />
        </TabsContent>

        <TabsContent value="reconciliation" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr]">
            <ReconciliationChart transactions={transactions} />
            <TransactionLog transactions={transactions} />
          </div>
        </TabsContent>
      </Tabs>

      <FeeCrudModal open={modalOpen} onOpenChange={setModalOpen} fee={editingFee} />
    </div>
  )
}
