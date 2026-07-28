import { z } from "zod";

const positiveAmount = z.coerce.number().min(0, "Amount cannot be negative.");
const sortOrder = z.coerce.number().min(0, "Sort order cannot be negative.").default(0);

export const frequencyOptions = [
  { label: "One Time", value: "one_time" },
  { label: "Monthly", value: "monthly" },
  { label: "Quarterly", value: "quarterly" },
  { label: "Half Yearly", value: "half_yearly" },
  { label: "Annual", value: "annual" },
  { label: "Custom", value: "custom" },
] as const;

export const feeStructureStatusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Under Review", value: "under_review" },
  { label: "Approved", value: "approved" },
  { label: "Published", value: "published" },
  { label: "Active", value: "active" },
  { label: "Retired", value: "retired" },
  { label: "Archived", value: "archived" },
] as const;

export const feeStructureSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Structure name is required."),
  code: z.string().trim().min(1, "Structure code is required."),
  description: z.string().trim().optional().or(z.literal("")),
  category_id: z.string().uuid().min(1, "Fee category is required."),
  academic_year_id: z.string().uuid().optional(),
  financial_year_id: z.string().uuid().optional(),
  frequency: z.enum(["one_time", "monthly", "quarterly", "half_yearly", "annual", "custom"]).default("annual"),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  status: z.enum(["draft", "under_review", "approved", "published", "active", "retired", "archived"]).default("draft"),
  is_mandatory: z.coerce.boolean().default(false),
  priority: sortOrder,
});

export const feeStructureVersionSchema = z.object({
  id: z.string().uuid().optional(),
  fee_structure_id: z.string().uuid().min(1, "Fee structure is required."),
  version: z.coerce.number().min(1, "Version must be at least 1."),
  name: z.string().trim().min(1, "Version name is required."),
  description: z.string().trim().optional().or(z.literal("")),
  frequency: z.enum(["one_time", "monthly", "quarterly", "half_yearly", "annual", "custom"]),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  is_mandatory: z.coerce.boolean().default(false),
  priority: sortOrder,
  status: z.enum(["draft", "under_review", "approved", "published", "active", "retired", "archived"]).default("draft"),
});

export const feeStructureComponentSchema = z.object({
  id: z.string().uuid().optional(),
  fee_structure_id: z.string().uuid().min(1, "Fee structure is required."),
  fee_structure_version_id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Component name is required."),
  code: z.string().trim().min(1, "Component code is required."),
  component_type: z.enum(["base", "optional", "adjustment", "discount", "scholarship", "penalty", "outstanding", "future_tax"]),
  amount: positiveAmount.default(0),
  percentage: z.coerce.number().min(0).max(100).optional(),
  tax_applicable: z.coerce.boolean().default(false),
  is_mandatory: z.coerce.boolean().default(false),
  sort_order: sortOrder,
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
});

export const feeStructureListQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(25),
  search: z.string().trim().optional(),
  category_id: z.string().uuid().optional(),
  status: z.string().trim().optional(),
  sortBy: z.string().trim().default("name"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export type FeeStructure = z.infer<typeof feeStructureSchema>;
export type FeeStructureVersion = z.infer<typeof feeStructureVersionSchema>;
export type FeeStructureComponent = z.infer<typeof feeStructureComponentSchema>;
export type FeeStructureListQuery = z.infer<typeof feeStructureListQuerySchema>;