import type { z } from "zod";

import type { UserRole } from "@/types/auth";

export type ConfigurationModuleKey =
  | "institution"
  | "academic-years"
  | "financial-years"
  | "campuses"
  | "classes"
  | "fee-categories"
  | "fee-components"
  | "billing-schedules"
  | "concession-types"
  | "scholarship-types"
  | "tax-configuration";

export type ConfigurationStatus =
  | "draft"
  | "scheduled"
  | "active"
  | "inactive"
  | "completed"
  | "archived"
  | "disabled";

export type FieldType = "text" | "email" | "url" | "number" | "date" | "textarea" | "select" | "checkbox";

export interface ConfigurationField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: Array<{ label: string; value: string }>;
}

export interface ConfigurationRecord {
  id: string;
  status?: ConfigurationStatus | string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface ConfigurationModuleDefinition<TSchema extends z.ZodObject = z.ZodObject> {
  key: ConfigurationModuleKey;
  title: string;
  description: string;
  apiPath: string;
  schema: TSchema;
  fields: ConfigurationField[];
  listColumns: string[];
  searchableFields: string[];
  filterOptions?: Array<{ label: string; value: string }>;
  bulkActions?: Array<{ label: string; value: "archive" | "activate" | "disable" }>;
}

export interface ConfigurationListQuery {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface ConfigurationPagination {
  page: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

export interface ConfigurationListResult {
  data: ConfigurationRecord[];
  pagination: ConfigurationPagination;
}

export const CONFIGURATION_WRITE_ROLES: UserRole[] = ["SUPER_ADMIN", "SCHOOL_ADMIN"];

export function canManageConfiguration(role: UserRole) {
  return CONFIGURATION_WRITE_ROLES.includes(role);
}
