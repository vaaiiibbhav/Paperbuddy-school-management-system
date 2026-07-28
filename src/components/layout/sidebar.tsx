import { Banknote, ChartNoAxesCombined, Home, ReceiptText, Settings, Users } from "lucide-react";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

const adminItems = [
  { label: "Dashboard", href: ROUTES.dashboard, icon: Home },
  { label: "Students", href: "/students", icon: Users },
  { label: "Fees", href: "/fee", icon: Banknote },
  { label: "Invoices", href: "/invoice", icon: ReceiptText },
  { label: "Reports", href: "/ledger", icon: ChartNoAxesCombined },
  { label: "Settings", href: ROUTES.configuration, icon: Settings },
];

const parentItems = [
  { label: "Overview", href: ROUTES.parent, icon: Home },
  { label: "Invoices", href: "/parent/invoices", icon: ReceiptText },
  { label: "Payments", href: "/parent/payments", icon: Banknote },
];

export function Sidebar({ variant }: { variant: "admin" | "parent" }) {
  const items = variant === "admin" ? adminItems : parentItems;

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card md:block">
      <div className="flex h-14 items-center border-b px-4 font-semibold">Smart FinTech</div>
      <nav className="space-y-1 p-3">
        {items.map((item) => (
          <Link
            className={cn(
              "flex h-9 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            )}
            href={item.href}
            key={item.href}
          >
            <item.icon className="size-4" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
