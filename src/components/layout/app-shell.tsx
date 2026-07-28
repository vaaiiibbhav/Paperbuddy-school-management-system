import type { ReactNode } from "react";

import type { AuthUserProfile } from "@/types/auth";
import { Sidebar } from "./sidebar";
import { TopNavigation } from "./top-navigation";

interface AppShellProps {
  children: ReactNode;
  user: AuthUserProfile;
  variant: "admin" | "parent";
}

export function AppShell({ children, user, variant }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar variant={variant} />
      <div className="min-h-screen md:pl-64">
        <TopNavigation user={user} />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
