import Link from "next/link";

import { EmptyState } from "@/components/states/empty-state";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="space-y-4">
        <EmptyState description="The page may have moved or does not exist." title="Page not found" />
        <Button asChild className="w-full">
          <Link href={ROUTES.dashboard}>Go to dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
