import type { FeeRule, FeeRuleCondition } from "@/schemas/fee-engine";

interface RuleEvaluationContext {
  fee_structure_id?: string;
  class_id?: string;
  grade_id?: string;
  student_id?: string;
  academic_year_id?: string;
  financial_year_id?: string;
  section_id?: string;
  transport_enabled?: boolean;
  hostel_enabled?: boolean;
  scholarship_status?: string;
  admission_date?: string;
  category_id?: string;
  component_type?: string;
  [key: string]: unknown;
}

interface RuleResult {
  rule: FeeRule;
  conditions: FeeRuleCondition[];
  matched: boolean;
  matchedConditions: number;
  totalConditions: number;
  score: number;
  priority: number;
}

export class RuleEngine {
  private rules: FeeRule[] = [];
  private conditions: Map<string, FeeRuleCondition[]> = new Map();

  loadRules(rules: FeeRule[], conditionsMap: Map<string, FeeRuleCondition[]>): void {
    this.rules = rules;
    this.conditions = conditionsMap;
  }

  loadRulesFromData(
    rules: Array<{
      id: string;
      name: string;
      code: string;
      description: string | null;
      fee_structure_id: string | null;
      rule_type: string;
      condition_logic: string;
      priority: number;
      effective_from: string;
      effective_until: string | null;
      status: string;
      is_system: boolean;
    }>,
    conditions: Array<{
      id: string;
      fee_rule_id: string;
      field_name: string;
      operator: string;
      field_value: string | null;
      field_value_low: string | null;
      field_value_high: string | null;
      sort_order: number;
    }>,
  ): void {
    this.rules = rules as FeeRule[];
    this.conditions = new Map();
    for (const condition of conditions) {
      const existing = this.conditions.get(condition.fee_rule_id) ?? [];
      existing.push(condition as FeeRuleCondition);
      this.conditions.set(condition.fee_rule_id, existing);
    }
  }

  evaluate(context: RuleEvaluationContext): RuleResult[] {
    const results: RuleResult[] = [];

    for (const rule of this.rules) {
      if (rule.status !== "active") continue;
      if (!this.isEffective(rule.effective_from, rule.effective_until)) continue;

      const ruleConditions = this.conditions.get(rule.id) ?? [];
      const matched = this.evaluateConditions(ruleConditions, context, rule.condition_logic);
      const matchedCount = ruleConditions.filter((c) => this.evaluateCondition(c, context)).length;

      results.push({
        rule,
        conditions: ruleConditions,
        matched,
        matchedConditions: matchedCount,
        totalConditions: ruleConditions.length,
        score: matchedCount / Math.max(ruleConditions.length, 1),
        priority: rule.priority,
      });
    }

    results.sort((a, b) => b.priority - a.priority);

    return results;
  }

  evaluateSingle(context: RuleEvaluationContext): FeeRule | null {
    const results = this.evaluate(context);
    const matched = results.find((r) => r.matched);
    return matched?.rule ?? null;
  }

  resolveConflicts(results: RuleResult[]): RuleResult[] {
    const matched = results.filter((r) => r.matched);

    if (matched.length <= 1) return matched;

    const byPriority = matched.sort((a, b) => {
      if (a.rule.priority !== b.rule.priority) {
        return b.rule.priority - a.rule.priority;
      }
      return b.score - a.score;
    });

    const resolved: RuleResult[] = [byPriority[0]];

    for (let i = 1; i < byPriority.length; i++) {
      const current = byPriority[i];
      const lastResolved = resolved[resolved.length - 1];

      if (current.rule.rule_type === lastResolved.rule.rule_type) {
        if (current.rule.priority < lastResolved.rule.priority) {
          continue;
        }
      }

      resolved.push(current);
    }

    return resolved;
  }

  validateConfiguration(rules: FeeRule[], conditionsMap: Map<string, FeeRuleCondition[]>): {
    valid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    for (const rule of rules) {
      if (!rule.name?.trim()) {
        errors.push(`Rule is missing a name.`);
      }
      if (!rule.code?.trim()) {
        errors.push(`Rule "${rule.name ?? "unknown"}" is missing a code.`);
      }
      if (!rule.rule_type) {
        errors.push(`Rule "${rule.name ?? rule.code}" is missing a rule type.`);
      }
      if (!rule.effective_from) {
        errors.push(`Rule "${rule.name ?? rule.code}" is missing an effective date.`);
      }
      if (!["applicability", "discount", "concession", "scholarship", "tax", "penalty", "priority"].includes(rule.rule_type)) {
        errors.push(`Rule "${rule.name ?? rule.code}" has an invalid rule type: ${rule.rule_type}.`);
      }
    }

    for (const [ruleId, conditions] of conditionsMap) {
      const rule = rules.find((r) => r.id === ruleId);
      if (!rule) {
        errors.push(`Conditions reference a non-existent rule: ${ruleId}.`);
      }

      for (const condition of conditions) {
        if (!condition.field_name?.trim()) {
          errors.push(`Condition in rule "${rule?.name ?? ruleId}" is missing a field name.`);
        }
        if (!condition.operator) {
          errors.push(`Condition "${condition.field_name}" in rule "${rule?.name ?? ruleId}" is missing an operator.`);
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  private isEffective(effectiveFrom: string, effectiveUntil: string | null): boolean {
    const now = new Date();
    const from = new Date(effectiveFrom);

    if (now < from) return false;

    if (effectiveUntil) {
      const until = new Date(effectiveUntil);
      if (now > until) return false;
    }

    return true;
  }

  private evaluateConditions(
    conditions: FeeRuleCondition[],
    context: RuleEvaluationContext,
    logic: string,
  ): boolean {
    if (conditions.length === 0) return true;

    if (logic === "AND") {
      return conditions.every((c) => this.evaluateCondition(c, context));
    }

    return conditions.some((c) => this.evaluateCondition(c, context));
  }

  private evaluateCondition(condition: FeeRuleCondition, context: RuleEvaluationContext): boolean {
    const contextValue = context[condition.field_name as string];

    switch (condition.operator) {
      case "equals":
        return String(contextValue ?? "") === condition.field_value;
      case "not_equals":
        return String(contextValue ?? "") !== condition.field_value;
      case "greater_than":
        return Number(contextValue ?? 0) > Number(condition.field_value);
      case "less_than":
        return Number(contextValue ?? 0) < Number(condition.field_value);
      case "greater_than_or_equal":
        return Number(contextValue ?? 0) >= Number(condition.field_value);
      case "less_than_or_equal":
        return Number(contextValue ?? 0) <= Number(condition.field_value);
      case "in":
        return condition.field_value
          ?.split(",")
          .map((v) => v.trim())
          .includes(String(contextValue ?? ""));
      case "not_in":
        return !(
          condition.field_value
            ?.split(",")
            .map((v) => v.trim())
            .includes(String(contextValue ?? "")) ?? false
        );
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
          Number(contextValue) >= Number(condition.field_value_low ?? 0) &&
          Number(contextValue) <= Number(condition.field_value_high ?? Infinity)
        );
      default:
        return true;
    }
  }
}

export const ruleEngine = new RuleEngine();