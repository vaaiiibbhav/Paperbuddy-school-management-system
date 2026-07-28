import { Banknote, ReceiptText, Users } from "lucide-react";

import { KpiCard } from "@/components/charts/kpi-card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Dashboard" }]} />
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Core finance workspace is ready for Phase 2 modules.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <KpiCard icon={Users} label="Students" value="-" />
        <KpiCard icon={ReceiptText} label="Open invoices" value="-" />
        <KpiCard icon={Banknote} label="Collected today" value="-" />
      </div>
    </div>
  );
}
