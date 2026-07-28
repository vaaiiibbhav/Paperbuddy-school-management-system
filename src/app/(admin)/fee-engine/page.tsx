import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/common/page-header/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { FeeStructureManagement } from "@/features/fee-engine/components/fee-structure-management";
import { FeePlanManagement } from "@/features/fee-engine/components/fee-plan-management";
import { FeeRuleBuilder } from "@/features/fee-engine/components/fee-rule-builder";
import { InstallmentPlanManagement } from "@/features/fee-engine/components/installment-plan-management";
import { DiscountManagement } from "@/features/fee-engine/components/discount-management";
import { ScholarshipMapping } from "@/features/fee-engine/components/scholarship-mapping";
import { ConcessionMapping } from "@/features/fee-engine/components/concession-mapping";
import { FeePreview } from "@/features/fee-engine/components/fee-preview";

export const metadata = {
  title: "Fee Engine | Smart FinTech",
};

export default function FeeEnginePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dynamic Fee Engine"
        description="Manage fee structures, plans, rules, discounts, scholarships, and concessions."
      />

      <Tabs defaultValue="structures">
        <TabsList className="flex w-full overflow-x-auto">
          <TabsTrigger value="structures">Fee Structures</TabsTrigger>
          <TabsTrigger value="plans">Fee Plans</TabsTrigger>
          <TabsTrigger value="rules">Fee Rules</TabsTrigger>
          <TabsTrigger value="installments">Installment Plans</TabsTrigger>
          <TabsTrigger value="discounts">Discounts</TabsTrigger>
          <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
          <TabsTrigger value="concessions">Concessions</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="structures" className="pt-4">
          <FeeStructureManagement />
        </TabsContent>

        <TabsContent value="plans" className="pt-4">
          <FeePlanManagement />
        </TabsContent>

        <TabsContent value="rules" className="pt-4">
          <FeeRuleBuilder />
        </TabsContent>

        <TabsContent value="installments" className="pt-4">
          <InstallmentPlanManagement />
        </TabsContent>

        <TabsContent value="discounts" className="pt-4">
          <DiscountManagement />
        </TabsContent>

        <TabsContent value="scholarships" className="pt-4">
          <ScholarshipMapping />
        </TabsContent>

        <TabsContent value="concessions" className="pt-4">
          <ConcessionMapping />
        </TabsContent>

        <TabsContent value="preview" className="pt-4">
          <FeePreview />
        </TabsContent>
      </Tabs>
    </div>
  );
}