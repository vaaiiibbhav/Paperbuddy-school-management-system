import { z } from "zod";

import type { ConfigurationModuleDefinition, ConfigurationStatus } from "./types";

const statusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Scheduled", value: "scheduled" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Completed", value: "completed" },
  { label: "Archived", value: "archived" },
  { label: "Disabled", value: "disabled" },
];

const requiredText = (label: string) => z.string().trim().min(1, `${label} is required.`);
const optionalText = z.string().trim().optional().or(z.literal(""));
const statusSchema = z.enum(["draft", "scheduled", "active", "inactive", "completed", "archived", "disabled"]);
const positiveAmount = z.coerce.number().min(0, "Amount cannot be negative.");
const positiveNumber = z.coerce.number().min(0, "Value cannot be negative.");
const percent = z.coerce.number().min(0, "Percentage cannot be negative.").max(100, "Percentage cannot exceed 100.");

export const configurationModules = {
  institution: {
    key: "institution",
    title: "Institution Settings",
    description: "School identity, currency, timezone, branding and operating context.",
    apiPath: "/api/configuration/institution",
    schema: z.object({
      schoolName: requiredText("School name"),
      schoolCode: requiredText("School code"),
      logoUrl: requiredText("Logo"),
      address: requiredText("Address"),
      city: requiredText("City"),
      state: requiredText("State"),
      country: requiredText("Country"),
      postalCode: requiredText("Postal code"),
      contactNumber: requiredText("Contact number"),
      email: z.email("Enter a valid email address."),
      website: optionalText,
      currencyCode: requiredText("Currency code").default("INR"),
      currencySymbol: requiredText("Currency symbol").default("₹"),
      timezone: requiredText("Timezone").default("Asia/Kolkata"),
      status: statusSchema.default("draft"),
    }),
    fields: [
      { name: "schoolName", label: "School Name", type: "text", required: true },
      { name: "schoolCode", label: "School Code", type: "text", required: true },
      { name: "logoUrl", label: "Logo URL", type: "url", required: true },
      { name: "address", label: "Address", type: "textarea", required: true },
      { name: "city", label: "City", type: "text", required: true },
      { name: "state", label: "State", type: "text", required: true },
      { name: "country", label: "Country", type: "text", required: true },
      { name: "postalCode", label: "Postal Code", type: "text", required: true },
      { name: "contactNumber", label: "Contact Number", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "website", label: "Website", type: "url" },
      { name: "currencyCode", label: "Currency Code", type: "text", required: true },
      { name: "currencySymbol", label: "Currency Symbol", type: "text", required: true },
      { name: "timezone", label: "Timezone", type: "text", required: true },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["schoolName", "schoolCode", "city", "currencyCode", "timezone"],
    searchableFields: ["schoolName", "schoolCode", "city"],
  },
  "academic-years": {
    key: "academic-years",
    title: "Academic Years",
    description: "Academic sessions that own fee definitions, invoices and student financial context.",
    apiPath: "/api/configuration/academic-years",
    schema: z.object({
      name: requiredText("Session name"),
      startDate: requiredText("Start date"),
      endDate: requiredText("End date"),
      status: z.enum(["draft", "scheduled", "active", "completed", "archived"]).default("draft"),
      description: optionalText,
    }),
    fields: [
      { name: "name", label: "Session Name", type: "text", required: true },
      { name: "startDate", label: "Start Date", type: "date", required: true },
      { name: "endDate", label: "End Date", type: "date", required: true },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
      { name: "description", label: "Description", type: "textarea" },
    ],
    listColumns: ["name", "startDate", "endDate"],
    searchableFields: ["name"],
    bulkActions: [{ label: "Archive selected", value: "archive" }],
  },
  "financial-years": {
    key: "financial-years",
    title: "Financial Years",
    description: "Financial reporting periods used for invoices, receipts, closing and reporting.",
    apiPath: "/api/configuration/financial-years",
    schema: z.object({
      name: requiredText("Financial year"),
      startDate: requiredText("Start date"),
      endDate: requiredText("End date"),
      status: z.enum(["draft", "scheduled", "active", "completed", "archived"]).default("draft"),
      description: optionalText,
    }),
    fields: [
      { name: "name", label: "Financial Year", type: "text", required: true },
      { name: "startDate", label: "Start Date", type: "date", required: true },
      { name: "endDate", label: "End Date", type: "date", required: true },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
      { name: "description", label: "Description", type: "textarea" },
    ],
    listColumns: ["name", "startDate", "endDate"],
    searchableFields: ["name"],
    bulkActions: [{ label: "Archive selected", value: "archive" }],
  },
  campuses: {
    key: "campuses",
    title: "Campuses",
    description: "Institution locations used to scope academic and fee configuration.",
    apiPath: "/api/configuration/campuses",
    schema: z.object({
      name: requiredText("Campus name"),
      code: requiredText("Campus code"),
      address: requiredText("Address"),
      city: requiredText("City"),
      contactNumber: optionalText,
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Campus Name", type: "text", required: true },
      { name: "code", label: "Campus Code", type: "text", required: true },
      { name: "address", label: "Address", type: "textarea", required: true },
      { name: "city", label: "City", type: "text", required: true },
      { name: "contactNumber", label: "Contact Number", type: "text" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "code", "city", "contactNumber"],
    searchableFields: ["name", "code", "city"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
  classes: {
    key: "classes",
    title: "Classes / Grades",
    description: "Academic grade levels used by fee assignment and billing configuration.",
    apiPath: "/api/configuration/classes",
    schema: z.object({
      name: requiredText("Class or grade"),
      code: requiredText("Code"),
      campusId: optionalText,
      sortOrder: positiveNumber.default(0),
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Class / Grade", type: "text", required: true },
      { name: "code", label: "Code", type: "text", required: true },
      { name: "campusId", label: "Campus ID", type: "text" },
      { name: "sortOrder", label: "Sort Order", type: "number" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "code", "campusId", "sortOrder"],
    searchableFields: ["name", "code"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
  "fee-categories": {
    key: "fee-categories",
    title: "Fee Categories",
    description: "High-level fee groupings consumed by fee and invoice configuration.",
    apiPath: "/api/configuration/fee-categories",
    schema: z.object({
      name: requiredText("Fee category"),
      code: requiredText("Code"),
      description: optionalText,
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Fee Category", type: "text", required: true },
      { name: "code", label: "Code", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "code", "description"],
    searchableFields: ["name", "code"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
  "fee-components": {
    key: "fee-components",
    title: "Fee Components",
    description: "Configurable fee elements that can be composed into fee structures.",
    apiPath: "/api/configuration/fee-components",
    schema: z.object({
      name: requiredText("Fee component"),
      code: requiredText("Code"),
      categoryId: requiredText("Category ID"),
      amount: positiveAmount.default(0),
      taxable: z.coerce.boolean().default(false),
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Fee Component", type: "text", required: true },
      { name: "code", label: "Code", type: "text", required: true },
      { name: "categoryId", label: "Category ID", type: "text", required: true },
      { name: "amount", label: "Amount", type: "number" },
      { name: "taxable", label: "Taxable", type: "checkbox" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "code", "categoryId", "amount", "taxable"],
    searchableFields: ["name", "code"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
  "billing-schedules": {
    key: "billing-schedules",
    title: "Billing Schedules",
    description: "Due-date, frequency and reminder configuration for invoice generation.",
    apiPath: "/api/configuration/billing-schedules",
    schema: z.object({
      name: requiredText("Schedule name"),
      frequency: z.enum(["monthly", "quarterly", "term", "annual", "custom"]).default("monthly"),
      dueDay: z.coerce.number().min(1).max(31),
      gracePeriodDays: positiveNumber.default(0),
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Schedule Name", type: "text", required: true },
      {
        name: "frequency",
        label: "Frequency",
        type: "select",
        required: true,
        options: [
          { label: "Monthly", value: "monthly" },
          { label: "Quarterly", value: "quarterly" },
          { label: "Term", value: "term" },
          { label: "Annual", value: "annual" },
          { label: "Custom", value: "custom" },
        ],
      },
      { name: "dueDay", label: "Due Day", type: "number", required: true },
      { name: "gracePeriodDays", label: "Grace Period Days", type: "number" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "frequency", "dueDay", "gracePeriodDays"],
    searchableFields: ["name", "frequency"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
  "concession-types": {
    key: "concession-types",
    title: "Concession Types",
    description: "Approved concession categories used by fee adjustment workflows.",
    apiPath: "/api/configuration/concession-types",
    schema: z.object({
      name: requiredText("Concession type"),
      code: requiredText("Code"),
      discountType: z.enum(["fixed", "percentage"]).default("fixed"),
      value: positiveAmount.default(0),
      requiresApproval: z.coerce.boolean().default(true),
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Concession Type", type: "text", required: true },
      { name: "code", label: "Code", type: "text", required: true },
      {
        name: "discountType",
        label: "Discount Type",
        type: "select",
        options: [
          { label: "Fixed", value: "fixed" },
          { label: "Percentage", value: "percentage" },
        ],
        required: true,
      },
      { name: "value", label: "Value", type: "number" },
      { name: "requiresApproval", label: "Requires Approval", type: "checkbox" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "code", "discountType", "value", "requiresApproval"],
    searchableFields: ["name", "code"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
  "scholarship-types": {
    key: "scholarship-types",
    title: "Scholarship Types",
    description: "Scholarship definitions for approved fee relief policies.",
    apiPath: "/api/configuration/scholarship-types",
    schema: z.object({
      name: requiredText("Scholarship type"),
      code: requiredText("Code"),
      eligibilityCriteria: requiredText("Eligibility criteria"),
      discountPercentage: percent.default(0),
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Scholarship Type", type: "text", required: true },
      { name: "code", label: "Code", type: "text", required: true },
      { name: "eligibilityCriteria", label: "Eligibility Criteria", type: "textarea", required: true },
      { name: "discountPercentage", label: "Discount Percentage", type: "number" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "code", "discountPercentage"],
    searchableFields: ["name", "code"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
  "tax-configuration": {
    key: "tax-configuration",
    title: "Tax Configuration",
    description: "Tax codes and rates applied by financial configuration where applicable.",
    apiPath: "/api/configuration/taxes",
    schema: z.object({
      name: requiredText("Tax name"),
      code: requiredText("Tax code"),
      rate: percent.default(0),
      effectiveFrom: requiredText("Effective from"),
      effectiveUntil: optionalText,
      status: statusSchema.default("active"),
    }),
    fields: [
      { name: "name", label: "Tax Name", type: "text", required: true },
      { name: "code", label: "Tax Code", type: "text", required: true },
      { name: "rate", label: "Rate (%)", type: "number" },
      { name: "effectiveFrom", label: "Effective From", type: "date", required: true },
      { name: "effectiveUntil", label: "Effective Until", type: "date" },
      { name: "status", label: "Status", type: "select", options: statusOptions, required: true },
    ],
    listColumns: ["name", "code", "rate", "effectiveFrom", "effectiveUntil"],
    searchableFields: ["name", "code"],
    bulkActions: [{ label: "Disable selected", value: "disable" }],
  },
} satisfies Record<string, ConfigurationModuleDefinition>;

export const configurationNavigation = Object.values(configurationModules).map((module) => ({
  key: module.key,
  title: module.title,
  href: `/configuration/${module.key}`,
}));

export function getDefaultValues(module: ConfigurationModuleDefinition) {
  return module.fields.reduce<Record<string, unknown>>((values, field) => {
    if (field.type === "checkbox") {
      values[field.name] = false;
    } else if (field.type === "number") {
      values[field.name] = 0;
    } else if (field.name === "status") {
      values[field.name] = "draft" satisfies ConfigurationStatus;
    } else {
      values[field.name] = "";
    }

    return values;
  }, {});
}
