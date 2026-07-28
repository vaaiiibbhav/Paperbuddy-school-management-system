import { z } from "zod";

export const assignmentTypeOptions = [
  { label: "Automatic", value: "automatic" },
  { label: "Manual", value: "manual" },
  { label: "Bulk", value: "bulk" },
  { label: "Waiver", value: "waiver" },
] as const;

export const assignmentStatusOptions = [
  { label: "Active", value: "active" },
  { label: "Suspended", value: "suspended" },
  { label: "Completed", value: "completed" },
  { label: "Waived", value: "waived" },
  { label: "Archived", value: "archived" },
] as const;

export const feeAssignmentSchema = z.object({
  id: z.string().uuid().optional(),
  fee_structure_id: z.string().uuid().min(1, "Fee structure is required."),
  fee_plan_id: z.string().uuid().optional(),
  student_id: z.string().uuid().optional(),
  class_id: z.string().uuid().optional(),
  grade_id: z.string().uuid().optional(),
  section_id: z.string().uuid().optional(),
  academic_year_id: z.string().uuid().min(1, "Academic year is required."),
  financial_year_id: z.string().uuid().min(1, "Financial year is required."),
  assignment_type: z.enum(["automatic", "manual", "bulk", "waiver"]).default("automatic"),
  status: z.enum(["active", "suspended", "completed", "waived", "archived"]).default("active"),
  effective_from: z.string().min(1, "Effective from date is required."),
  effective_until: z.string().optional().or(z.literal("")),
  assigned_by: z.string().uuid().min(1, "Assigned by is required."),
  assignment_reason: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().optional().or(z.literal("")),
});

export const feeAssignmentListQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(25),
  search: z.string().trim().optional(),
  fee_structure_id: z.string().uuid().optional(),
  student_id: z.string().uuid().optional(),
  class_id: z.string().uuid().optional(),
  grade_id: z.string().uuid().optional(),
  status: z.string().trim().optional(),
  academic_year_id: z.string().uuid().optional(),
  sortBy: z.string().trim().default("created_at"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export const feeAssignmentHistorySchema = z.object({
  id: z.string().uuid().optional(),
  fee_assignment_id: z.string().uuid().min(1, "Fee assignment is required."),
  action: z.enum(["created", "updated", "suspended", "resumed", "waived", "archived", "status_changed"]),
  old_status: z.string().trim().optional(),
  new_status: z.string().trim().optional(),
  reason: z.string().trim().optional().or(z.literal("")),
  performed_by: z.string().uuid().min(1, "Performed by is required."),
  metadata: z.record(z.unknown()).optional(),
});

export type FeeAssignment = z.infer<typeof feeAssignmentSchema>;
export type FeeAssignmentListQuery = z.infer<typeof feeAssignmentListQuerySchema>;
export type FeeAssignmentHistory = z.infer<typeof feeAssignmentHistorySchema>;