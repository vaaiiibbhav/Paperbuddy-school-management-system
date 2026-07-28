import { z } from "zod";

const positiveAmount = z.coerce.number().min(0, "Amount cannot be negative.");
const sortOrder = z.coerce.number().min(0, "Sort order cannot be negative.").default(0);

export const feeCategorySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Category name is required."),
  code: z.string().trim().min(1, "Category code is required."),
  description: z.string().trim().optional().or(z.literal("")),
  sort_order: sortOrder,
  is_active: z.coerce.boolean().default(true),
  status: z.enum(["draft", "active", "inactive", "archived"]).default("active"),
});

export const feeCategoryListQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(25),
  search: z.string().trim().optional(),
  status: z.string().trim().optional(),
  sortBy: z.string().trim().default("name"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
});

export type FeeCategory = z.infer<typeof feeCategorySchema>;
export type FeeCategoryListQuery = z.infer<typeof feeCategoryListQuerySchema>;

export const feeCategoryStatusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Archived", value: "archived" },
];