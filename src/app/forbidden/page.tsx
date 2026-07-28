import Link from "next/link";

import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function ForbiddenPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="space-y-4">
        <ErrorState description="Your role does not have access to this area." title="Forbidden" />
        <Button asChild className="w-full">
          <Link href={ROUTES.dashboard}>Go to dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
