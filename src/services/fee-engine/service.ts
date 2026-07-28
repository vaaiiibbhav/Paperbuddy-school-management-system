import { logger } from "@/lib/logging/logger";
import { feeEngineRepository } from "@/repositories/fee-engine/repository";
import {
  feeCategorySchema,
  feeStructureSchema,
  feeStructureVersionSchema,
  feeStructureComponentSchema,
  feePlanSchema,
  feePlanInstallmentSchema,
  feeRuleSchema,
  feeRuleConditionSchema,
  feeDiscountSchema,
  feeScholarshipSchema,
  feeConcessionSchema,
  feeTaxRuleSchema,
  feeAssignmentSchema,
  feeAssignmentHistorySchema,
} from "@/schemas/fee-engine";
import type {
  FeeCategory,
  FeeStructure,
  FeeStructureVersion,
  FeeStructureComponent,
  FeePlan,
  FeePlanInstallment,
  FeeRule,
  FeeRuleCondition,
  FeeDiscount,
  FeeScholarship,
  FeeConcession,
  FeeTaxRule,
  FeeAssignment,
  FeeAssignmentHistory,
} from "@/schemas/fee-engine";

export const feeEngineService = {
  async listCategories(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeCategories(query as Record<string, unknown>);
    return result;
  },

  async getCategory(id: string) {
    return await feeEngineRepository.getFeeCategoryById(id);
  },

  async createCategory(input: { name: string; code: string; description?: string; created_by: string }) {
    const validated = feeCategorySchema.parse(input);
    return await feeEngineRepository.createFeeCategory(validated);
  },

  async updateCategory(id: string, input: Record<string, unknown>, userId: string) {
    const validated = feeCategorySchema.partial().parse(input);
    await feeEngineRepository.updateFeeCategory(id, { ...validated, updated_by: userId });
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_category",
      entity_id: id,
      action: "updated",
      new_values: validated,
      performed_by: userId,
    });
  },

  async deleteCategory(id: string, userId: string) {
    await feeEngineRepository.deleteFeeCategory(id, userId);
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_category",
      entity_id: id,
      action: "deleted",
      performed_by: userId,
    });
  },

  async listStructures(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeStructures(query as Record<string, unknown>);
    return result;
  },

  async getStructure(id: string) {
    const structure = await feeEngineRepository.getFeeStructureById(id);
    if (!structure) return null;
    const versions = await feeEngineRepository.getFeeStructureVersions(id);
    const components = await feeEngineRepository.getFeeStructureComponents(id);
    return { structure, versions, components };
  },

  async createStructure(input: Record<string, unknown>, userId: string) {
    const validated = feeStructureSchema.parse(input);
    const structure = await feeEngineRepository.createFeeStructure({ ...validated, created_by: userId });
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_structure",
      entity_id: structure.id,
      action: "created",
      new_values: validated,
      performed_by: userId,
    });
    return structure;
  },

  async updateStructure(id: string, input: Record<string, unknown>, userId: string) {
    const validated = feeStructureSchema.partial().parse(input);
    await feeEngineRepository.updateFeeStructure(id, { ...validated, updated_by: userId });
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_structure",
      entity_id: id,
      action: "updated",
      new_values: validated,
      performed_by: userId,
    });
  },

  async deleteStructure(id: string, userId: string) {
    await feeEngineRepository.deleteFeeStructure(id, userId);
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_structure",
      entity_id: id,
      action: "deleted",
      performed_by: userId,
    });
  },

  async listPlans(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeePlans(query as Record<string, unknown>);
    return result;
  },

  async getPlan(id: string) {
    const plan = await feeEngineRepository.getFeePlanById(id);
    if (!plan) return null;
    const installments = await feeEngineRepository.getFeePlanInstallments(id);
    return { plan, installments };
  },

  async createPlan(input: Record<string, unknown>) {
    const validated = feePlanSchema.parse(input);
    return await feeEngineRepository.createFeePlan(validated);
  },

  async updatePlan(id: string, input: Record<string, unknown>) {
    const validated = feePlanSchema.partial().parse(input);
    return await feeEngineRepository.updateFeePlan(id, validated);
  },

  async deletePlan(id: string, userId: string) {
    await feeEngineRepository.deleteFeePlan(id, userId);
  },

  async listRules(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeRules(query as Record<string, unknown>);
    return result;
  },

  async getRule(id: string) {
    const rule = await feeEngineRepository.getFeeRuleById(id);
    if (!rule) return null;
    const conditions = await feeEngineRepository.getFeeRuleConditions(id);
    return { rule, conditions };
  },

  async createRule(input: Record<string, unknown>) {
    const validated = feeRuleSchema.parse(input);
    return await feeEngineRepository.createFeeRule(validated);
  },

  async updateRule(id: string, input: Record<string, unknown>) {
    const validated = feeRuleSchema.partial().parse(input);
    return await feeEngineRepository.updateFeeRule(id, validated);
  },

  async deleteRule(id: string, userId: string) {
    await feeEngineRepository.deleteFeeRule(id, userId);
  },

  async evaluateRules(context: {
    fee_structure_id?: string;
    class_id?: string;
    grade_id?: string;
    student_id?: string;
    academic_year_id?: string;
    transport_enabled?: boolean;
    hostel_enabled?: boolean;
    scholarship_status?: string;
    admission_date?: string;
    section_id?: string;
  }) {
    const rules = await feeEngineRepository.getActiveFeeRules(context.fee_structure_id);
    const results: Array<{ rule: FeeRule; matched: boolean }> = [];

    for (const rule of rules) {
      const conditions = await feeEngineRepository.getFeeRuleConditions(rule.id);
      const matched = evaluateRuleConditions(conditions, context);
      results.push({ rule, matched });
    }

    results.sort((a, b) => b.rule.priority - a.rule.priority);
    return results;
  },

  async listDiscounts(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeDiscounts(query as Record<string, unknown>);
    return result;
  },

  async createDiscount(input: Record<string, unknown>) {
    const validated = feeDiscountSchema.parse(input);
    return await feeEngineRepository.createFeeDiscount(validated);
  },

  async updateDiscount(id: string, input: Record<string, unknown>) {
    const validated = feeDiscountSchema.partial().parse(input);
    return await feeEngineRepository.updateFeeDiscount(id, validated);
  },

  async deleteDiscount(id: string, userId: string) {
    await feeEngineRepository.deleteFeeDiscount(id, userId);
  },

  async listScholarships(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeScholarships(query as Record<string, unknown>);
    return result;
  },

  async createScholarship(input: Record<string, unknown>) {
    const validated = feeScholarshipSchema.parse(input);
    return await feeEngineRepository.createFeeScholarship(validated);
  },

  async updateScholarship(id: string, input: Record<string, unknown>) {
    const validated = feeScholarshipSchema.partial().parse(input);
    return await feeEngineRepository.updateFeeScholarship(id, validated);
  },

  async deleteScholarship(id: string, userId: string) {
    await feeEngineRepository.deleteFeeScholarship(id, userId);
  },

  async listConcessions(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeConcessions(query as Record<string, unknown>);
    return result;
  },

  async createConcession(input: Record<string, unknown>) {
    const validated = feeConcessionSchema.parse(input);
    return await feeEngineRepository.createFeeConcession(validated);
  },

  async updateConcession(id: string, input: Record<string, unknown>) {
    const validated = feeConcessionSchema.partial().parse(input);
    return await feeEngineRepository.updateFeeConcession(id, validated);
  },

  async deleteConcession(id: string, userId: string) {
    await feeEngineRepository.deleteFeeConcession(id, userId);
  },

  async listTaxRules(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeTaxRules(query as Record<string, unknown>);
    return result;
  },

  async createTaxRule(input: Record<string, unknown>) {
    const validated = feeTaxRuleSchema.parse(input);
    return await feeEngineRepository.createFeeTaxRule(validated);
  },

  async updateTaxRule(id: string, input: Record<string, unknown>) {
    const validated = feeTaxRuleSchema.partial().parse(input);
    return await feeEngineRepository.updateFeeTaxRule(id, validated);
  },

  async deleteTaxRule(id: string, userId: string) {
    await feeEngineRepository.deleteFeeTaxRule(id, userId);
  },

  async listAssignments(query: Record<string, unknown>) {
    const result = await feeEngineRepository.getFeeAssignments(query as Record<string, unknown>);
    return result;
  },

  async getAssignment(id: string) {
    return await feeEngineRepository.getFeeAssignmentById(id);
  },

  async createAssignment(input: Record<string, unknown>) {
    const validated = feeAssignmentSchema.parse(input);

    const isDuplicate = await feeEngineRepository.checkDuplicateAssignment(
      validated.fee_structure_id,
      validated.student_id ?? null,
      validated.class_id ?? null,
      validated.academic_year_id,
    );

    if (isDuplicate) {
      throw new Error("Duplicate fee assignment detected for this structure, student/class, and academic year.");
    }

    const assignment = await feeEngineRepository.createFeeAssignment(validated);
    await feeEngineRepository.createFeeAssignmentHistory({
      fee_assignment_id: assignment.id,
      action: "created",
      new_status: validated.status,
      performed_by: validated.assigned_by,
      reason: validated.assignment_reason ?? null,
    });
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_assignment",
      entity_id: assignment.id,
      action: "created",
      new_values: validated,
      performed_by: validated.assigned_by,
    });
    return assignment;
  },

  async updateAssignment(id: string, input: Record<string, unknown>, userId: string) {
    const validated = feeAssignmentSchema.partial().parse(input);
    await feeEngineRepository.updateFeeAssignment(id, validated);
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_assignment",
      entity_id: id,
      action: "updated",
      new_values: validated,
      performed_by: userId,
    });
  },

  async deleteAssignment(id: string, userId: string) {
    await feeEngineRepository.deleteFeeAssignment(id, userId);
    await feeEngineRepository.logAuditEvent({
      entity_type: "fee_assignment",
      entity_id: id,
      action: "deleted",
      performed_by: userId,
    });
  },

  async suspendAssignment(id: string, userId: string, reason?: string) {
    await feeEngineRepository.updateFeeAssignment(id, { status: "suspended", updated_by: userId });
    await feeEngineRepository.createFeeAssignmentHistory({
      fee_assignment_id: id,
      action: "suspended",
      old_status: "active",
      new_status: "suspended",
      reason,
      performed_by: userId,
    });
  },

  async resumeAssignment(id: string, userId: string, reason?: string) {
    await feeEngineRepository.updateFeeAssignment(id, { status: "active", updated_by: userId });
    await feeEngineRepository.createFeeAssignmentHistory({
      fee_assignment_id: id,
      action: "resumed",
      old_status: "suspended",
      new_status: "active",
      reason,
      performed_by: userId,
    });
  },

  async previewAssignment(input: Record<string, unknown>) {
    const validated = feeAssignmentSchema.parse(input);
    const rules = await feeEngineService.evaluateRules({
      fee_structure_id: validated.fee_structure_id,
      class_id: validated.class_id ?? undefined,
      grade_id: validated.grade_id ?? undefined,
      student_id: validated.student_id ?? undefined,
      academic_year_id: validated.academic_year_id,
    });
    return {
      assignment: validated,
      applicableRules: rules.filter((r) => r.matched),
    };
  },

  async logAuditEvent(input: {
    entity_type: string;
    entity_id: string;
    action: string;
    old_values?: Record<string, unknown>;
    new_values?: Record<string, unknown>;
    reason?: string;
    performed_by: string;
    correlation_id?: string;
    metadata?: Record<string, unknown>;
  }) {
    await feeEngineRepository.logAuditEvent(input);
  },
};

function evaluateRuleConditions(
  conditions: Array<{ field_name: string; operator: string; field_value: string | null; field_value_low: string | null; field_value_high: string | null }>,
  context: Record<string, unknown>,
): boolean {
  if (conditions.length === 0) return true;

  return conditions.every((condition) => {
    const contextValue = context[condition.field_name as string];
    switch (condition.operator) {
      case "equals":
        return String(contextValue) === condition.field_value;
      case "not_equals":
        return String(contextValue) !== condition.field_value;
      case "greater_than":
        return Number(contextValue) > Number(condition.field_value);
      case "less_than":
        return Number(contextValue) < Number(condition.field_value);
      case "greater_than_or_equal":
        return Number(contextValue) >= Number(condition.field_value);
      case "less_than_or_equal":
        return Number(contextValue) <= Number(condition.field_value);
      case "in":
        return condition.field_value
          ?.split(",")
          .map((v) => v.trim())
          .includes(String(contextValue));
      case "not_in":
        return condition.field_value
          ?.split(",")
          .map((v) => v.trim())
          .includes(String(contextValue)) === false;
      case "contains":
        return String(contextValue ?? "").includes(condition.field_value ?? "");
      case "starts_with":
        return String(contextValue ?? "").startsWith(condition.field_value ?? "");
      case "ends_with":
        return String(contextValue ?? "").endsWith(condition.field_value ?? "");
      case "is_null":
        return contextValue === null || contextValue === undefined || contextValue === "";
      case "is_not_null":
        return contextValue !== null && contextValue !== undefined && contextValue !== "";
      case "between":
        return (
          contextValue !== null &&
          contextValue !== undefined &&
          Number(contextValue) >= Number(condition.field_value_low) &&
          Number(contextValue) <= Number(condition.field_value_high)
        );
      default:
        return true;
    }
  });
}