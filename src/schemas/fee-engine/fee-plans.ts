import { z } from "zod";

const sortOrder = z.coerce.number().min(0, "Sort order cannot be negative.").default(0);
const positiveAmount = z.coerce.number().min(0, "Amount cannot be negative.");

export const dueDateTypeOptions = [
  { label: "Fixed Day", value: "fixed" },
  { label: "Relative to Start", value: "relative" },
  { label: "Custom", value: "custom" },
] as const;

export const feePlanStatusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Approved", value: "approved" },
  { label: "Published", value: "published" },
  { label: "Active", value: "active" },
  { label: "Retired", value: "retired" },
  { label: "Archived", value: "archived" },
] as const;

export const feePlanSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Plan name is required."),
  code: z.string().trim().min(1, "Plan code is required."),
  fee_structure_id: z.string().uuid().min(1, "Fee structure is required."),
  description: z.string().trim().optional().or(z.literal("")),
  installment_count: z.coerce.number().min(1, "Must have at least 1 installment."),
  due_date_type: z.enum(["fixed", "relative", "custom"]).default("fixed"),
  due_day: z.coerce.number().min(1).max(31).optional(),
  grace_period_days: z.coerce.number().min(0, "Grace period cannot be negative.").default(0),
  penalty_applicable: z.coerce.boolean().default(false),
  penalty_amount: positiveAmount.optional(),
  penalty_frequency: z.enum(["daily", "weekly", "monthly"]).optional(),
  status: z.enum(["draft", "approved", "published", "active", "retired", "archived"]).default("draft"),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
});

export const feePlanInstallmentSchema = z.object({
  id: z.string().uuid().optional(),
  fee_plan_id: z.string().uuid().min(1, "Fee plan is required."),
  installment_number: z.coerce.number().min(1, "Installment number must be at least 1."),
  name: z.string().trim().min(1, "Installment name is required."),
  due_date_type: z.enum(["fixed", "relative", "custom"]).default("fixed"),
  due_day: z.coerce.number().min(1).max(31).optional(),
  months_offset: z.coerce.number().min(0, "Months offset cannot be negative.").default(0),
  amount: positiveAmount.optional(),
  percentage: z.coerce.number().min(0).max(100).optional(),
  penalty_applicable: z.coerce.boolean().default(false),
  grace_period_days: z.coerce.number().min(0, "Grace period cannot be negative.").default(0),
});

export const feePlanListQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(25),
  search: z.string().trim().optional(),
  fee_structure_id: z.string().uuid().optional(),
  status: z.string().trim().optional(),
  sortBy: z.string().trim().default("name"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export type FeePlan = z.infer<typeof feePlanSchema>;
export type FeePlanInstallment = z.infer<typeof feePlanInstallmentSchema>;
export type FeePlanListQuery = z.infer<typeof feePlanListQuerySchema>;