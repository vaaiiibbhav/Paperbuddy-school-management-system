import { z } from "zod";

const sortOrder = z.coerce.number().min(0, "Sort order cannot be negative.").default(0);
const positiveAmount = z.coerce.number().min(0, "Amount cannot be negative.");

export const feeDiscountSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Discount name is required."),
  code: z.string().trim().min(1, "Discount code is required."),
  fee_structure_id: z.string().uuid().optional(),
  discount_type: z.enum(["fixed", "percentage"]),
  value: positiveAmount.min(0, "Discount value cannot be negative."),
  max_discount_amount: positiveAmount.optional(),
  applicable_scope: z.enum(["structure", "component", "plan"]).default("structure"),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  require_approval: z.coerce.boolean().default(true),
  status: z.enum(["draft", "approved", "published", "active", "retired", "archived"]).default("draft"),
});

export const feeScholarshipSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Scholarship name is required."),
  code: z.string().trim().min(1, "Scholarship code is required."),
  scholarship_type: z.string().trim().min(1, "Scholarship type is required."),
  fee_structure_id: z.string().uuid().optional(),
  criteria: z.string().trim().optional().or(z.literal("")),
  discount_type: z.enum(["fixed", "percentage"]).default("percentage"),
  discount_value: positiveAmount.min(0, "Discount value cannot be negative."),
  max_discount_amount: positiveAmount.optional(),
  requires_approval: z.coerce.boolean().default(true),
  approval_workflow: z.string().trim().optional().or(z.literal("")),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  status: z.enum(["draft", "approved", "published", "active", "retired", "archived"]).default("draft"),
});

export const feeConcessionSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Concession name is required."),
  code: z.string().trim().min(1, "Concession code is required."),
  concession_type: z.string().trim().min(1, "Concession type is required."),
  fee_structure_id: z.string().uuid().optional(),
  discount_type: z.enum(["fixed", "percentage"]).default("fixed"),
  value: positiveAmount.min(0, "Concession value cannot be negative."),
  requires_approval: z.coerce.boolean().default(true),
  approval_workflow: z.string().trim().optional().or(z.literal("")),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  status: z.enum(["draft", "approved", "published", "active", "retired", "archived"]).default("draft"),
});

export const feeTaxRuleSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Tax rule name is required."),
  code: z.string().trim().min(1, "Tax rule code is required."),
  tax_type: z.enum(["gst", "vat", "service_tax", "swachh_bharat", "education_cess", "custom"]),
  rate: z.coerce.number().min(0, "Tax rate cannot be negative.").max(100, "Tax rate cannot exceed 100%."),
  applies_to: z.enum(["all", "base", "optional", "adjustment"]).default("all"),
  fee_structure_id: z.string().uuid().optional(),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  is_compound: z.coerce.boolean().default(false),
  status: z.enum(["draft", "approved", "published", "active", "retired", "archived"]).default("draft"),
});

export type FeeDiscount = z.infer<typeof feeDiscountSchema>;
export type FeeScholarship = z.infer<typeof feeScholarshipSchema>;
export type FeeConcession = z.infer<typeof feeConcessionSchema>;
export type FeeTaxRule = z.infer<typeof feeTaxRuleSchema>;