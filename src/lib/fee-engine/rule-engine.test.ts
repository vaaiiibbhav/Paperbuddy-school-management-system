import { describe, expect, it } from "vitest";
import { RuleEngine } from "@/lib/fee-engine/rule-engine";

describe("RuleEngine", () => {
  const ruleEngine = new RuleEngine();

  it("evaluates rules with matching conditions", () => {
    ruleEngine.loadRulesFromData(
      [
        {
          id: "rule-1",
          name: "Grade X Applicability",
          code: "G10-APP",
          description: "Applies to Grade 10 students",
          fee_structure_id: "fs-1",
          rule_type: "applicability",
          condition_logic: "AND",
          priority: 10,
          effective_from: "2026-01-01",
          effective_until: null,
          status: "active",
          is_system: false,
        },
      ],
      [
        {
          id: "cond-1",
          fee_rule_id: "rule-1",
          field_name: "grade_id",
          operator: "equals",
          field_value: "grade-x",
          field_value_low: null,
          field_value_high: null,
          sort_order: 0,
        },
      ],
    );

    const results = ruleEngine.evaluate({ grade_id: "grade-x", academic_year_id: "ay-1" });

    expect(results.length).toBe(1);
    expect(results[0].matched).toBe(true);
    expect(results[0].rule.id).toBe("rule-1");
  });

  it("does not match rules with non-matching conditions", () => {
    ruleEngine.loadRulesFromData(
      [
        {
          id: "rule-2",
          name: "Grade XI Applicability",
          code: "G11-APP",
          description: "Applies to Grade 11 students",
          fee_structure_id: "fs-2",
          rule_type: "applicability",
          condition_logic: "AND",
          priority: 5,
          effective_from: "2026-01-01",
          effective_until: null,
          status: "active",
          is_system: false,
        },
      ],
      [
        {
          id: "cond-2",
          fee_rule_id: "rule-2",
          field_name: "grade_id",
          operator: "equals",
          field_value: "grade-xi",
          field_value_low: null,
          field_value_high: null,
          sort_order: 0,
        },
      ],
    );

    const results = ruleEngine.evaluate({ grade_id: "grade-x", academic_year_id: "ay-1" });

    expect(results.length).toBe(1);
    expect(results[0].matched).toBe(false);
  });

  it("evaluates OR conditions correctly", () => {
    ruleEngine.loadRulesFromData(
      [
        {
          id: "rule-3",
          name: "Hostel or Transport",
          code: "HOSTEL-TRANSPORT",
          description: "Applies to hostel or transport students",
          fee_structure_id: "fs-3",
          rule_type: "applicability",
          condition_logic: "OR",
          priority: 8,
          effective_from: "2026-01-01",
          effective_until: null,
          status: "active",
          is_system: false,
        },
      ],
      [
        {
          id: "cond-3a",
          fee_rule_id: "rule-3",
          field_name: "hostel_enabled",
          operator: "equals",
          field_value: "true",
          field_value_low: null,
          field_value_high: null,
          sort_order: 0,
        },
        {
          id: "cond-3b",
          fee_rule_id: "rule-3",
          field_name: "transport_enabled",
          operator: "equals",
          field_value: "true",
          field_value_low: null,
          field_value_high: null,
          sort_order: 1,
        },
      ],
    );

    const results = ruleEngine.evaluate({ transport_enabled: true, hostel_enabled: false });

    expect(results.length).toBe(1);
    expect(results[0].matched).toBe(true);
  });

  it("sorts results by priority descending", () => {
    ruleEngine.loadRulesFromData(
      [
        {
          id: "rule-low",
          name: "Low Priority",
          code: "LOW",
          description: "Low priority rule",
          fee_structure_id: "fs-4",
          rule_type: "applicability",
          condition_logic: "AND",
          priority: 1,
          effective_from: "2026-01-01",
          effective_until: null,
          status: "active",
          is_system: false,
        },
        {
          id: "rule-high",
          name: "High Priority",
          code: "HIGH",
          description: "High priority rule",
          fee_structure_id: "fs-4",
          rule_type: "applicability",
          condition_logic: "AND",
          priority: 100,
          effective_from: "2026-01-01",
          effective_until: null,
          status: "active",
          is_system: false,
        },
      ],
      [
        {
          id: "cond-low",
          fee_rule_id: "rule-low",
          field_name: "grade_id",
          operator: "equals",
          field_value: "grade-x",
          field_value_low: null,
          field_value_high: null,
          sort_order: 0,
        },
        {
          id: "cond-high",
          fee_rule_id: "rule-high",
          field_name: "grade_id",
          operator: "equals",
          field_value: "grade-x",
          field_value_low: null,
          field_value_high: null,
          sort_order: 0,
        },
      ],
    );

    const results = ruleEngine.evaluate({ grade_id: "grade-x" });

    expect(results.length).toBe(2);
    expect(results[0].rule.id).toBe("rule-high");
    expect(results[1].rule.id).toBe("rule-low");
  });

  it("skips inactive rules", () => {
    ruleEngine.loadRulesFromData(
      [
        {
          id: "rule-inactive",
          name: "Inactive Rule",
          code: "INACTIVE",
          description: "An inactive rule",
          fee_structure_id: "fs-5",
          rule_type: "applicability",
          condition_logic: "AND",
          priority: 50,
          effective_from: "2026-01-01",
          effective_until: null,
          status: "draft",
          is_system: false,
        },
      ],
      [
        {
          id: "cond-inactive",
          fee_rule_id: "rule-inactive",
          field_name: "grade_id",
          operator: "equals",
          field_value: "grade-x",
          field_value_low: null,
          field_value_high: null,
          sort_order: 0,
        },
      ],
    );

    const results = ruleEngine.evaluate({ grade_id: "grade-x" });

    expect(results.length).toBe(0);
  });

  it("validates configuration with missing rule names", () => {
    const validation = ruleEngine.validateConfiguration(
      [{ id: "r1", name: "", code: "EMPTY", rule_type: "applicability", condition_logic: "AND", priority: 0, effective_from: "2026-01-01", effective_until: null, status: "draft", is_system: false }],
      new Map(),
    );

    expect(validation.valid).toBe(false);
    expect(validation.errors.length).toBeGreaterThan(0);
  });

  it("validates configuration with missing operators", () => {
    const validation = ruleEngine.validateConfiguration(
      [{ id: "r1", name: "Test Rule", code: "TEST", rule_type: "applicability", condition_logic: "AND", priority: 0, effective_from: "2026-01-01", effective_until: null, status: "draft", is_system: false }],
      new Map([["r1", [{ id: "c1", fee_rule_id: "r1", field_name: "grade", operator: "", field_value: null, field_value_low: null, field_value_high: null, sort_order: 0 }]]]),
    );

    expect(validation.valid).toBe(false);
  });

  it("returns null for evaluateSingle when no rules match", () => {
    ruleEngine.loadRulesFromData(
      [
        {
          id: "rule-nomatch",
          name: "No Match Rule",
          code: "NOMATCH",
          description: "Rule that does not match",
          fee_structure_id: "fs-6",
          rule_type: "applicability",
          condition_logic: "AND",
          priority: 5,
          effective_from: "2026-01-01",
          effective_until: null,
          status: "active",
          is_system: false,
        },
      ],
      [
        {
          id: "cond-nomatch",
          fee_rule_id: "rule-nomatch",
          field_name: "grade_id",
          operator: "equals",
          field_value: "grade-xi",
          field_value_low: null,
          field_value_high: null,
          sort_order: 0,
        },
      ],
    );

    const result = ruleEngine.evaluateSingle({ grade_id: "grade-x" });
    expect(result).toBeNull();
  });
});