import { z } from "zod";

export const paymentMethodSchema = z.object({
  id: z.string().uuid().optional(),
  code: z.string().trim().min(1, "Code is required"),
  name: z.string().trim().min(1, "Name is required"),
  category: z.enum(["online", "offline", "institutional"]),
  description: z.string().optional(),
  is_active: z.coerce.boolean().default(true),
  requires_authorization: z.coerce.boolean().default(false),
  supports_partial: z.coerce.boolean().default(true),
  supports_refund: z.coerce.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
});

export const createPaymentMethodSchema = paymentMethodSchema.omit({ id: true });
export const updatePaymentMethodSchema = paymentMethodSchema.partial();
export const paymentMethodListSchema = z.array(paymentMethodSchema);