import { z } from "zod";

export const createPaymentRequestSchema = z.object({
  student_id: z.string().uuid(),
  invoice_id: z.string().uuid().optional(),
  amount: z.coerce.number().positive("Amount must be positive"),
  currency: z.string().length(3).default("INR"),
  payment_method_id: z.string().uuid(),
  payment_instrument_id: z.string().uuid().optional(),
  channel: z.string().default("finance_office"),
  payment_date: z.string().optional(),
  parent_name: z.string().optional(),
  parent_email: z.string().email().optional(),
  parent_phone: z.string().optional(),
  idempotency_key: z.string().optional(),
  remarks: z.string().optional(),
});

export const allocatePaymentSchema = z.object({
  payment_id: z.string().uuid(),
  invoice_id: z.string().uuid(),
  amount: z.coerce.number().positive("Allocation amount must be positive"),
  allocation_policy: z.enum(["auto", "manual"]).default("auto"),
  notes: z.string().optional(),
});

export const processRefundSchema = z.object({
  payment_id: z.string().uuid(),
  refund_type: z.enum(["full", "partial", "gateway", "offline"]),
  reason: z.string().min(1, "Refund reason is required"),
  refund_amount: z.coerce.number().positive("Refund amount must be positive"),
  refund_method: z.string().min(1, "Refund method is required"),
  refund_channel: z.string().default("finance_office"),
  notes: z.string().optional(),
});

export const paymentFilterSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().default(25),
  search: z.string().optional(),
  status: z.string().optional(),
  student_id: z.string().uuid().optional(),
  invoice_id: z.string().uuid().optional(),
  payment_method_id: z.string().uuid().optional(),
  channel: z.string().optional(),
  date_from: z.string().optional(),
  date_to: z.string().optional(),
  sortBy: z.string().default("payment_date"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});