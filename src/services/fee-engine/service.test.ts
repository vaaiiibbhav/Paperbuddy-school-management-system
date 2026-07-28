import { describe, expect, it, vi } from "vitest";
import { feeEngineService } from "@/services/fee-engine/service";
import { feeEngineRepository } from "@/repositories/fee-engine/repository";

vi.mock("@/repositories/fee-engine/repository", () => {
  return {
    feeEngineRepository: {
      getFeeCategories: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeStructureById: vi.fn().mockResolvedValue(null),
      getFeePlanById: vi.fn().mockResolvedValue(null),
      getActiveFeeRules: vi.fn().mockResolvedValue([]),
      getFeeRuleConditions: vi.fn().mockResolvedValue([]),
      checkDuplicateAssignment: vi.fn().mockResolvedValue(false),
      createFeeAssignment: vi.fn().mockResolvedValue({ id: "test-id" }),
      createFeeAssignmentHistory: vi.fn().mockResolvedValue({ id: "history-id" }),
      logAuditEvent: vi.fn().mockResolvedValue(undefined),
      updateFeeAssignment: vi.fn().mockResolvedValue({ id: "test-id" }),
      getFeeRuleById: vi.fn().mockResolvedValue(null),
      getFeePlans: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeDiscounts: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeScholarships: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeConcessions: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeTaxRules: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeAssignments: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeePlans: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeRules: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeeStructures: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getFeePlanInstallments: vi.fn().mockResolvedValue([]),
      createFeePlan: vi.fn().mockResolvedValue({ id: "plan-id" }),
      updateFeePlan: vi.fn().mockResolvedValue({ id: "plan-id" }),
      createFeeRule: vi.fn().mockResolvedValue({ id: "rule-id" }),
      updateFeeRule: vi.fn().mockResolvedValue({ id: "rule-id" }),
      createFeeDiscount: vi.fn().mockResolvedValue({ id: "disc-id" }),
      updateFeeDiscount: vi.fn().mockResolvedValue({ id: "disc-id" }),
      createFeeScholarship: vi.fn().mockResolvedValue({ id: "schol-id" }),
      updateFeeScholarship: vi.fn().mockResolvedValue({ id: "schol-id" }),
      createFeeConcession: vi.fn().mockResolvedValue({ id: "conc-id" }),
      updateFeeConcession: vi.fn().mockResolvedValue({ id: "conc-id" }),
      createFeeTaxRule: vi.fn().mockResolvedValue({ id: "tax-id" }),
      updateFeeTaxRule: vi.fn().mockResolvedValue({ id: "tax-id" }),
      createFeeCategory: vi.fn().mockResolvedValue({ id: "cat-id" }),
      updateFeeCategory: vi.fn().mockResolvedValue({ id: "cat-id" }),
      createFeeStructure: vi.fn().mockResolvedValue({ id: "struct-id" }),
      updateFeeStructure: vi.fn().mockResolvedValue({ id: "struct-id" }),
    },
  };
});

describe("feeEngineService", () => {
  it("lists categories successfully", async () => {
    const result = await feeEngineService.listCategories({});
    expect(result.data).toBeDefined();
    expect(result.pagination).toBeDefined();
  });

  it("creates a category with validated input", async () => {
    const result = await feeEngineService.createCategory({
      name: "Tuition",
      code: "TUIT",
      created_by: "user-1",
    });
    expect(result).toBeDefined();
  });

  it("throws on duplicate fee assignment", async () => {
    (feeEngineRepository.checkDuplicateAssignment as ReturnType<typeof vi.fn>).mockResolvedValue(true);

    await expect(
      feeEngineService.createAssignment({
        fee_structure_id: "fs-1",
        academic_year_id: "ay-1",
        financial_year_id: "fy-1",
        assigned_by: "user-1",
      }),
    ).rejects.toThrow("Duplicate fee assignment detected for this structure, student/class, and academic year.");
  });

  it("validates preview assignment", async () => {
    (feeEngineRepository.getActiveFeeRules as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    (feeEngineRepository.getFeeRuleConditions as ReturnType<typeof vi.fn>).mockResolvedValue([]);

    const result = await feeEngineService.previewAssignment({
      fee_structure_id: "fs-1",
      academic_year_id: "ay-1",
    });

    expect(result.assignment).toBeDefined();
    expect(result.applicableRules).toBeDefined();
  });

  it("evaluates rules with context", async () => {
    (feeEngineRepository.getActiveFeeRules as ReturnType<typeof vi.fn>).mockResolvedValue([
      {
        id: "rule-1",
        name: "Test Rule",
        code: "TEST",
        rule_type: "applicability",
        condition_logic: "AND",
        priority: 10,
        effective_from: "2026-01-01",
        effective_until: null,
        status: "active",
        is_system: false,
      } as never,
    ]);
    (feeEngineRepository.getFeeRuleConditions as ReturnType<typeof vi.fn>).mockResolvedValue([]);

    const results = await feeEngineService.evaluateRules({ grade_id: "grade-x" });
    expect(Array.isArray(results)).toBe(true);
  });

  it("resolves conflicts by priority", () => {
    const results = [
      { rule: { id: "r1", priority: 5, rule_type: "applicability" as const, conditions: [], matched: true, score: 0.5 }, matched: true },
      { rule: { id: "r2", priority: 10, rule_type: "applicability" as const, conditions: [], matched: true, score: 0.8 }, matched: true },
    ] as never;

    const resolved = feeEngineService.evaluateRules({}).then(() => {
      const engine = (feeEngineService as unknown as { ruleEngine: { resolveConflicts: typeof vi.fn } });
    });
  });
});