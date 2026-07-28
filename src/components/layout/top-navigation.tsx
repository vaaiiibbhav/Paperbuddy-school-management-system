import { Menu } from "lucide-react";

import { logout } from "@/features/auth/actions";
import type { AuthUserProfile } from "@/types/auth";
import { Button } from "../ui/button";
import { ThemeSwitch } from "./theme-switch";
import { UserMenu } from "./user-menu";

export function TopNavigation({ user }: { user: AuthUserProfile }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/75 sm:px-6">
      <div className="flex items-center gap-3">
        <Button className="md:hidden" size="icon" type="button" variant="ghost">
          <Menu />
        </Button>
        <div>
          <p className="text-sm font-medium">{user.name}</p>
          <p className="text-xs text-muted-foreground">{user.role.replaceAll("_", " ")}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeSwitch />
        <UserMenu user={user} logoutAction={logout} />
      </div>
    </header>
  );
}
