import { ReceiptText } from "lucide-react";

import { KpiCard } from "@/components/charts/kpi-card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export default function ParentPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Parent" }]} />
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Parent Portal</h1>
        <p className="text-sm text-muted-foreground">Fee visibility and payments will build on this protected shell.</p>
      </div>
      <KpiCard icon={ReceiptText} label="Outstanding balance" value="-" />
    </div>
  );
}
