import { z } from "zod";

export const paymentSchema = z.object({
  id: z.string().uuid().optional(),
  payment_reference: z.string().trim().min(1, "Payment reference is required"),
  student_id: z.string().uuid(),
  invoice_id: z.string().uuid().optional().or(z.literal("")),
  amount: z.coerce.number().positive("Amount must be positive"),
  currency: z.string().length(3).default("INR"),
  payment_method_id: z.string().uuid(),
  payment_instrument_id: z.string().uuid().optional().or(z.literal("")),
  channel: z.enum(["parent_portal", "student_portal", "mobile_app", "finance_office", "kiosk", "erp", "public_link", "api", "third_party_integration"]),
  payment_provider: z.string().optional(),
  gateway_transaction_id: z.string().optional().or(z.literal("")),
  authorization_id: z.string().optional().or(z.literal("")),
  payment_date: z.string().min(1, "Payment date is required"),
  status: z.enum(["draft", "initiated", "pending", "authorized", "captured", "allocated", "completed", "failed", "cancelled", "expired", "partially_refunded", "refunded", "disputed"]).default("draft"),
  idempotency_key: z.string().optional().or(z.literal("")),
  parent_name: z.string().optional(),
  parent_email: z.string().email().optional().or(z.literal("")),
  parent_phone: z.string().optional(),
  student_name: z.string().optional(),
  student_admission_number: z.string().optional(),
  remarks: z.string().optional(),
});

export const createPaymentSchema = paymentSchema.omit({ id: true });
export const updatePaymentSchema = paymentSchema.partial();
export const paymentListSchema = z.array(paymentSchema);