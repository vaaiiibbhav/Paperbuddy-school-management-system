import { describe, expect, it } from "vitest";
import { feeCategorySchema, feeStructureSchema, feePlanSchema, feeRuleSchema, feeDiscountSchema, feeScholarshipSchema, feeConcessionSchema, feeTaxRuleSchema, feeAssignmentSchema, feeAssignmentHistorySchema } from "@/schemas/fee-engine";

const VALID_UUID = "12345678-1234-4123-8234-123456789012";

describe("Fee Engine Schemas", () => {
  describe("feeCategorySchema", () => {
    it("validates a valid fee category", () => {
      const result = feeCategorySchema.safeParse({
        name: "Tuition",
        code: "TUIT",
        description: "Annual tuition fee",
        sort_order: 0,
        is_active: true,
        status: "active",
      });
      expect(result.success).toBe(true);
    });

    it("rejects a fee category without a name", () => {
      const result = feeCategorySchema.safeParse({
        name: "",
        code: "TUIT",
      });
      expect(result.success).toBe(false);
    });

    it("rejects a fee category without a code", () => {
      const result = feeCategorySchema.safeParse({
        name: "Tuition",
        code: "",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("feeStructureSchema", () => {
    it("validates a valid fee structure", () => {
      const result = feeStructureSchema.safeParse({
        name: "Grade 10 Annual",
        code: "G10-ANNUAL",
        category_id: VALID_UUID,
        frequency: "annual",
        effective_from: "2026-04-01",
        status: "draft",
      });
      expect(result.success).toBe(true);
    });

    it("rejects a fee structure without a name", () => {
      const result = feeStructureSchema.safeParse({
        name: "",
        code: "G10-ANNUAL",
        category_id: VALID_UUID,
      });
      expect(result.success).toBe(false);
    });

    it("rejects a fee structure without a category", () => {
      const result = feeStructureSchema.safeParse({
        name: "Grade 10 Annual",
        code: "G10-ANNUAL",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("feePlanSchema", () => {
    it("validates a valid fee plan", () => {
      const result = feePlanSchema.safeParse({
        name: "Annual Installment",
        code: "ANNUAL-INST",
        fee_structure_id: VALID_UUID,
        installment_count: 4,
        due_date_type: "fixed",
        status: "draft",
        effective_from: "2026-04-01",
      });
      expect(result.success).toBe(true);
    });

    it("rejects a fee plan with zero installments", () => {
      const result = feePlanSchema.safeParse({
        name: "Invalid Plan",
        code: "INV-PLAN",
        fee_structure_id: VALID_UUID,
        installment_count: 0,
        effective_from: "2026-04-01",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("feeRuleSchema", () => {
    it("validates a valid fee rule", () => {
      const result = feeRuleSchema.safeParse({
        name: "Transport Applicability",
        code: "TRANSPORT-APP",
        rule_type: "applicability",
        condition_logic: "AND",
        priority: 10,
        effective_from: "2026-04-01",
        status: "active",
      });
      expect(result.success).toBe(true);
    });

    it("rejects a fee rule without a name", () => {
      const result = feeRuleSchema.safeParse({
        name: "",
        code: "TRANSPORT-APP",
        rule_type: "applicability",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("feeDiscountSchema", () => {
    it("validates a valid fee discount", () => {
      const result = feeDiscountSchema.safeParse({
        name: "Sibling Discount",
        code: "SIBLING-DISC",
        discount_type: "percentage",
        value: 10,
        effective_from: "2026-04-01",
        status: "active",
      });
      expect(result.success).toBe(true);
    });

    it("rejects a negative discount value", () => {
      const result = feeDiscountSchema.safeParse({
        name: "Invalid Discount",
        code: "INV-DISC",
        discount_type: "percentage",
        value: -5,
      });
      expect(result.success).toBe(false);
    });
  });

  describe("feeScholarshipSchema", () => {
    it("validates a valid scholarship", () => {
      const result = feeScholarshipSchema.safeParse({
        name: "Merit Scholarship",
        code: "MERIT-SCHOL",
        scholarship_type: "merit",
        discount_type: "percentage",
        discount_value: 25,
        effective_from: "2026-04-01",
        status: "active",
      });
      expect(result.success).toBe(true);
    });
  });

  describe("feeConcessionSchema", () => {
    it("validates a valid concession", () => {
      const result = feeConcessionSchema.safeParse({
        name: "Early Bird Concession",
        code: "EARLY-BIRD",
        concession_type: "early_bird",
        discount_type: "fixed",
        value: 500,
        effective_from: "2026-04-01",
        status: "active",
      });
      expect(result.success).toBe(true);
    });
  });

  describe("feeTaxRuleSchema", () => {
    it("validates a valid tax rule", () => {
      const result = feeTaxRuleSchema.safeParse({
        name: "GST",
        code: "GST-5",
        tax_type: "gst",
        rate: 5,
        effective_from: "2026-04-01",
        status: "active",
      });
      expect(result.success).toBe(true);
    });

    it("rejects a tax rate over 100", () => {
      const result = feeTaxRuleSchema.safeParse({
        name: "Invalid Tax",
        code: "INV-TAX",
        tax_type: "gst",
        rate: 150,
      });
      expect(result.success).toBe(false);
    });
  });

  describe("feeAssignmentSchema", () => {
    it("validates a valid fee assignment", () => {
      const result = feeAssignmentSchema.safeParse({
        fee_structure_id: VALID_UUID,
        academic_year_id: VALID_UUID,
        financial_year_id: VALID_UUID,
        assignment_type: "automatic",
        status: "active",
        effective_from: "2026-04-01",
        assigned_by: VALID_UUID,
      });
      expect(result.success).toBe(true);
    });
  });

  describe("feeAssignmentHistorySchema", () => {
    it("validates a valid assignment history entry", () => {
      const result = feeAssignmentHistorySchema.safeParse({
        fee_assignment_id: VALID_UUID,
        action: "created",
        performed_by: VALID_UUID,
      });
      expect(result.success).toBe(true);
    });
  });
});