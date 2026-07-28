import { z } from "zod";

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: Record<string, string[]> };

export function formatZodError(error: z.ZodError) {
  return z.flattenError(error).fieldErrors;
}

export function validateInput<TSchema extends z.ZodType>(schema: TSchema, input: unknown): ValidationResult<z.infer<TSchema>> {
  const result = schema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      errors: formatZodError(result.error),
    };
  }

  return {
    success: true,
    data: result.data,
  };
}
