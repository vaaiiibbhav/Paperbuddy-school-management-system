import { AppShell } from "@/components/layout/app-shell";
import { requireRole } from "@/lib/auth/session";

export default async function ParentLayout({ children }: { children: React.ReactNode }) {
  const session = await requireRole(["PARENT"]);

  return (
    <AppShell user={session.user} variant="parent">
      {children}
    </AppShell>
  );
}
