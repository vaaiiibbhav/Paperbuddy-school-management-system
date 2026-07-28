import type { z } from "zod";

import { errorResponse } from "./response";

export async function validateRequest<TSchema extends z.ZodType>(request: Request, schema: TSchema) {
  const body = await request.json().catch(() => null);
  const result = schema.safeParse(body);

  if (!result.success) {
    return {
      success: false as const,
      response: errorResponse("Invalid request payload.", 422, result.error.flatten().fieldErrors),
    };
  }

  return {
    success: true as const,
    data: result.data as z.infer<TSchema>,
  };
}
