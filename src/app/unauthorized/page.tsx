import Link from "next/link";

import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="space-y-4">
        <ErrorState description="Login is required before opening this page." title="Unauthorized" />
        <Button asChild className="w-full">
          <Link href={ROUTES.login}>Login</Link>
        </Button>
      </div>
    </main>
  );
}
