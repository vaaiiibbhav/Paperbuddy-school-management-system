import { z } from "zod";

const sortOrder = z.coerce.number().min(0, "Sort order cannot be negative.").default(0);

export const ruleTypeOptions = [
  { label: "Applicability", value: "applicability" },
  { label: "Discount", value: "discount" },
  { label: "Concession", value: "concession" },
  { label: "Scholarship", value: "scholarship" },
  { label: "Tax", value: "tax" },
  { label: "Penalty", value: "penalty" },
  { label: "Priority", value: "priority" },
] as const;

export const ruleStatusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Under Review", value: "under_review" },
  { label: "Approved", value: "approved" },
  { label: "Published", value: "published" },
  { label: "Active", value: "active" },
  { label: "Retired", value: "retired" },
  { label: "Archived", value: "archived" },
] as const;

export const conditionOperatorOptions = [
  { label: "Equals", value: "equals" },
  { label: "Not Equals", value: "not_equals" },
  { label: "Greater Than", value: "greater_than" },
  { label: "Less Than", value: "less_than" },
  { label: "Greater or Equal", value: "greater_than_or_equal" },
  { label: "Less or Equal", value: "less_than_or_equal" },
  { label: "In", value: "in" },
  { label: "Not In", value: "not_in" },
  { label: "Contains", value: "contains" },
  { label: "Starts With", value: "starts_with" },
  { label: "Ends With", value: "ends_with" },
  { label: "Is Null", value: "is_null" },
  { label: "Is Not Null", value: "is_not_null" },
  { label: "Between", value: "between" },
] as const;

export const feeRuleSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Rule name is required."),
  code: z.string().trim().min(1, "Rule code is required."),
  description: z.string().trim().optional().or(z.literal("")),
  fee_structure_id: z.string().uuid().optional(),
  rule_type: z.enum(["applicability", "discount", "concession", "scholarship", "tax", "penalty", "priority"]),
  condition_logic: z.enum(["AND", "OR"]).default("AND"),
  priority: sortOrder,
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  status: z.enum(["draft", "under_review", "approved", "published", "active", "retired", "archived"]).default("draft"),
  is_system: z.coerce.boolean().default(false),
});

export const feeRuleConditionSchema = z.object({
  id: z.string().uuid().optional(),
  fee_rule_id: z.string().uuid().min(1, "Fee rule is required."),
  field_name: z.string().trim().min(1, "Field name is required."),
  operator: z.enum([
    "equals", "not_equals", "greater_than", "less_than",
    "greater_than_or_equal", "less_than_or_equal", "in", "not_in",
    "contains", "starts_with", "ends_with", "is_null", "is_not_null", "between",
  ]),
  field_value: z.string().optional().or(z.literal("")),
  field_value_low: z.string().optional(),
  field_value_high: z.string().optional(),
  sort_order: sortOrder,
});

export const feeRuleListQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(25),
  search: z.string().trim().optional(),
  fee_structure_id: z.string().uuid().optional(),
  rule_type: z.string().trim().optional(),
  status: z.string().trim().optional(),
  sortBy: z.string().trim().default("name"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export type FeeRule = z.infer<typeof feeRuleSchema>;
export type FeeRuleCondition = z.infer<typeof feeRuleConditionSchema>;
export type FeeRuleListQuery = z.infer<typeof feeRuleListQuerySchema>;