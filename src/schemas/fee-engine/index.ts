import { feeCategorySchema, feeCategoryListQuerySchema } from "./categories";
import { feeStructureSchema, feeStructureVersionSchema, feeStructureComponentSchema, feeStructureListQuerySchema } from "./fee-structures";
import { feePlanSchema, feePlanInstallmentSchema, feePlanListQuerySchema } from "./fee-plans";
import { feeRuleSchema, feeRuleConditionSchema, feeRuleListQuerySchema } from "./fee-rules";
import { feeDiscountSchema, feeScholarshipSchema, feeConcessionSchema, feeTaxRuleSchema } from "./fee-discounts";
import { feeAssignmentSchema, feeAssignmentListQuerySchema, feeAssignmentHistorySchema } from "./fee-assignments";

export * from "./categories";
export * from "./fee-structures";
export * from "./fee-plans";
export * from "./fee-rules";
export * from "./fee-discounts";
export * from "./fee-assignments";

export const feeEngineSchemas = {
  feeCategory: feeCategorySchema,
  feeCategoryListQuery: feeCategoryListQuerySchema,
  feeStructure: feeStructureSchema,
  feeStructureVersion: feeStructureVersionSchema,
  feeStructureComponent: feeStructureComponentSchema,
  feeStructureListQuery: feeStructureListQuerySchema,
  feePlan: feePlanSchema,
  feePlanInstallment: feePlanInstallmentSchema,
  feePlanListQuery: feePlanListQuerySchema,
  feeRule: feeRuleSchema,
  feeRuleCondition: feeRuleConditionSchema,
  feeRuleListQuery: feeRuleListQuerySchema,
  feeDiscount: feeDiscountSchema,
  feeScholarship: feeScholarshipSchema,
  feeConcession: feeConcessionSchema,
  feeTaxRule: feeTaxRuleSchema,
  feeAssignment: feeAssignmentSchema,
  feeAssignmentListQuery: feeAssignmentListQuerySchema,
  feeAssignmentHistory: feeAssignmentHistorySchema,
};