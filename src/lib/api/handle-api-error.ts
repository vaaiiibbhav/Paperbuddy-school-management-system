import { logger } from "@/lib/logging/logger";
import { errorResponse } from "./response";

export function handleApiError(error: unknown) {
  logger.error("Unhandled API error", { error });

  if (error instanceof Error) {
    return errorResponse(error.message, 500);
  }

  return errorResponse("Unexpected server error.", 500);
}
