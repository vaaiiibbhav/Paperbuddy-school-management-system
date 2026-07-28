"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/states/error-state";
import { logger } from "@/lib/logging/logger";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    logger.error("Route error boundary captured an error", {
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <ErrorState
        action={{ label: "Try again", onClick: unstable_retry }}
        description="The application hit an unexpected error."
        title="Something went wrong"
      />
    </main>
  );
}
