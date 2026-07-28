import { createAdminClient } from "@/lib/supabase/admin";
import { logger } from "@/lib/logging/logger";
import type { Database } from "@/lib/supabase/types";

const db = createAdminClient();

type FeeCategoryRow = Database["public"]["Tables"]["fee_categories"]["Row"];
type FeeStructureRow = Database["public"]["Tables"]["fee_structures"]["Row"];
type FeeStructureVersionRow = Database["public"]["Tables"]["fee_structure_versions"]["Row"];
type FeeStructureComponentRow = Database["public"]["Tables"]["fee_structure_components"]["Row"];
type FeePlanRow = Database["public"]["Tables"]["fee_plans"]["Row"];
type FeePlanInstallmentRow = Database["public"]["Tables"]["fee_plan_installments"]["Row"];
type FeeRuleRow = Database["public"]["Tables"]["fee_rules"]["Row"];
type FeeRuleConditionRow = Database["public"]["Tables"]["fee_rule_conditions"]["Row"];
type FeeDiscountRow = Database["public"]["Tables"]["fee_discounts"]["Row"];
type FeeScholarshipRow = Database["public"]["Tables"]["fee_scholarships"]["Row"];
type FeeConcessionRow = Database["public"]["Tables"]["fee_concessions"]["Row"];
type FeeTaxRuleRow = Database["public"]["Tables"]["fee_tax_rules"]["Row"];
type FeeAssignmentRow = Database["public"]["Tables"]["fee_assignments"]["Row"];
type FeeAssignmentHistoryRow = Database["public"]["Tables"]["fee_assignment_history"]["Row"];

export const feeEngineRepository = {
  async getFeeCategories(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, status, sortBy = "name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_categories").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder
      .order(sortBy, { ascending: sortOrder === "asc" })
      .range(from, to);

    if (error) {
      logger.error("Failed to fetch fee categories", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeCategoryRow[],
      pagination: {
        page,
        pageSize,
        totalRecords: count ?? 0,
        totalPages: Math.ceil((count ?? 0) / pageSize),
      },
    };
  },

  async getFeeCategoryById(id: string) {
    const { data, error } = await db.from("fee_categories").select("*").eq("id", id). Single();

    if (error) {
      logger.error("Failed to fetch fee category", { id, error: error.message });
      throw error;
    }

    return data as FeeCategoryRow | null;
  },

  async createFeeCategory(input: { name: string; code: string; description?: string; created_by: string }) {
    const { data, error } = await db.from("fee_categories").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee category", { error: error.message });
      throw error;
    }

    return data as FeeCategoryRow;
  },

  async updateFeeCategory(id: string, input: Partial<{ name: string; code: string; description: string; sort_order: number; is_active: boolean; status: string; updated_by: string }>) {
    const { data, error } = await db.from("fee_categories").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee category", { id, error: error.message });
      throw error;
    }

    return data as FeeCategoryRow;
  },

  async deleteFeeCategory(id: string, deleted_by: string) {
    const { error } = await db.from("fee_categories").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee category", { id, error: error.message });
      throw error;
    }
  },

  async getFeeStructures(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    category_id?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, category_id, status, sortBy = "name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_structures").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (category_id) {
      queryBuilder = queryBuilder.eq("category_id", category_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder
      .order(sortBy, { ascending: sortOrder === "asc" })
      .range(from, to);

    if (error) {
      logger.error("Failed to fetch fee structures", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeStructureRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getFeeStructureById(id: string) {
    const { data, error } = await db.from("fee_structures").select("*").eq("id", id).single();

    if (error) {
      logger.error("Failed to fetch fee structure", { id, error: error.message });
      throw error;
    }

    return data as FeeStructureRow | null;
  },

  async createFeeStructure(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_structures").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee structure", { error: error.message });
      throw error;
    }

    return data as FeeStructureRow;
  },

  async updateFeeStructure(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_structures").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee structure", { id, error: error.message });
      throw error;
    }

    return data as FeeStructureRow;
  },

  async deleteFeeStructure(id: string, deleted_by: string) {
    const { error } = await db.from("fee_structures").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee structure", { id, error: error.message });
      throw error;
    }
  },

  async getFeeStructureVersions(feeStructureId: string) {
    const { data, error } = await db.from("fee_structure_versions").select("*").eq("fee_structure_id", feeStructureId).order("version", { ascending: true });

    if (error) {
      logger.error("Failed to fetch fee structure versions", { feeStructureId, error: error.message });
      throw error;
    }

    return (data ?? []) as FeeStructureVersionRow[];
  },

  async getFeeStructureComponents(feeStructureId: string) {
    const { data, error } = await db.from("fee_structure_components").select("*").eq("fee_structure_id", feeStructureId).order("sort_order", { ascending: true });

    if (error) {
      logger.error("Failed to fetch fee structure components", { feeStructureId, error: error.message });
      throw error;
    }

    return (data ?? []) as FeeStructureComponentRow[];
  },

  async createFeePlan(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_plans").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee plan", { error: error.message });
      throw error;
    }

    return data as FeePlanRow;
  },

  async updateFeePlan(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_plans").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee plan", { id, error: error.message });
      throw error;
    }

    return data as FeePlanRow;
  },

  async deleteFeePlan(id: string, deleted_by: string) {
    const { error } = await db.from("fee_plans").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee plan", { id, error: error.message });
      throw error;
    }
  },

  async getFeePlans(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    fee_structure_id?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, fee_structure_id, status, sortBy = "name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_plans").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (fee_structure_id) {
      queryBuilder = queryBuilder.eq("fee_structure_id", fee_structure_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder.order(sortBy, { ascending: sortOrder === "asc" }).range(from, to);

    if (error) {
      logger.error("Failed to fetch fee plans", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeePlanRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getFeePlanById(id: string) {
    const { data, error } = await db.from("fee_plans").select("*").eq("id", id).single();

    if (error) {
      logger.error("Failed to fetch fee plan", { id, error: error.message });
      throw error;
    }

    return data as FeePlanRow | null;
  },

  async getFeePlanInstallments(feePlanId: string) {
    const { data, error } = await db.from("fee_plan_installments").select("*").eq("fee_plan_id", feePlanId).order("installment_number", { ascending: true });

    if (error) {
      logger.error("Failed to fetch fee plan installments", { feePlanId, error: error.message });
      throw error;
    }

    return (data ?? []) as FeePlanInstallmentRow[];
  },

  async createFeeRule(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_rules").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee rule", { error: error.message });
      throw error;
    }

    return data as FeeRuleRow;
  },

  async updateFeeRule(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_rules").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee rule", { id, error: error.message });
      throw error;
    }

    return data as FeeRuleRow;
  },

  async deleteFeeRule(id: string, deleted_by: string) {
    const { error } = await db.from("fee_rules").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee rule", { id, error: error.message });
      throw error;
    }
  },

  async getFeeRules(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    fee_structure_id?: string;
    rule_type?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, fee_structure_id, rule_type, status, sortBy = "priority", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_rules").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (fee_structure_id) {
      queryBuilder = queryBuilder.eq("fee_structure_id", fee_structure_id);
    }
    if (rule_type) {
      queryBuilder = queryBuilder.eq("rule_type", rule_type);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder.order(sortBy, { ascending: sortOrder === "asc" }).range(from, to);

    if (error) {
      logger.error("Failed to fetch fee rules", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeRuleRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getFeeRuleConditions(feeRuleId: string) {
    const { data, error } = await db.from("fee_rule_conditions").select("*").eq("fee_rule_id", feeRuleId).order("sort_order", { ascending: true });

    if (error) {
      logger.error("Failed to fetch fee rule conditions", { feeRuleId, error: error.message });
      throw error;
    }

    return (data ?? []) as FeeRuleConditionRow[];
  },

  async getActiveFeeRules(feeStructureId?: string) {
    let queryBuilder = db.from("fee_rules").select("*").eq("status", "active").is("deleted_at", null);

    if (feeStructureId) {
      queryBuilder = queryBuilder.eq("fee_structure_id", feeStructureId);
    }

    const { data, error } = await queryBuilder.order("priority", { ascending: false });

    if (error) {
      logger.error("Failed to fetch active fee rules", { error: error.message });
      throw error;
    }

    return (data ?? []) as FeeRuleRow[];
  },

  async getFeeRuleById(id: string) {
    const { data, error } = await db.from("fee_rules").select("*").eq("id", id).single();

    if (error) {
      logger.error("Failed to fetch fee rule", { id, error: error.message });
      throw error;
    }

    return data as FeeRuleRow | null;
  },

  async createFeeDiscount(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_discounts").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee discount", { error: error.message });
      throw error;
    }

    return data as FeeDiscountRow;
  },

  async updateFeeDiscount(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_discounts").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee discount", { id, error: error.message });
      throw error;
    }

    return data as FeeDiscountRow;
  },

  async deleteFeeDiscount(id: string, deleted_by: string) {
    const { error } = await db.from("fee_discounts").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee discount", { id, error: error.message });
      throw error;
    }
  },

  async getFeeDiscounts(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    fee_structure_id?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, fee_structure_id, status, sortBy = "name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_discounts").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (fee_structure_id) {
      queryBuilder = queryBuilder.eq("fee_structure_id", fee_structure_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder.order(sortBy, { ascending: sortOrder === "asc" }).range(from, to);

    if (error) {
      logger.error("Failed to fetch fee discounts", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeDiscountRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async createFeeScholarship(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_scholarships").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee scholarship", { error: error.message });
      throw error;
    }

    return data as FeeScholarshipRow;
  },

  async updateFeeScholarship(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_scholarships").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee scholarship", { id, error: error.message });
      throw error;
    }

    return data as FeeScholarshipRow;
  },

  async deleteFeeScholarship(id: string, deleted_by: string) {
    const { error } = await db.from("fee_scholarships").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee scholarship", { id, error: error.message });
      throw error;
    }
  },

  async getFeeScholarships(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    fee_structure_id?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, fee_structure_id, status, sortBy = "name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_scholarships").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (fee_structure_id) {
      queryBuilder = queryBuilder.eq("fee_structure_id", fee_structure_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder.order(sortBy, { ascending: sortOrder === "asc" }).range(from, to);

    if (error) {
      logger.error("Failed to fetch fee scholarships", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeScholarshipRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async createFeeConcession(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_concessions").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee concession", { error: error.message });
      throw error;
    }

    return data as FeeConcessionRow;
  },

  async updateFeeConcession(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_concessions").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee concession", { id, error: error.message });
      throw error;
    }

    return data as FeeConcessionRow;
  },

  async deleteFeeConcession(id: string, deleted_by: string) {
    const { error } = await db.from("fee_concessions").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee concession", { id, error: error.message });
      throw error;
    }
  },

  async getFeeConcessions(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    fee_structure_id?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, fee_structure_id, status, sortBy = "name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_concessions").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (fee_structure_id) {
      queryBuilder = queryBuilder.eq("fee_structure_id", fee_structure_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder.order(sortBy, { ascending: sortOrder === "asc" }).range(from, to);

    if (error) {
      logger.error("Failed to fetch fee concessions", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeConcessionRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async createFeeTaxRule(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_tax_rules").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee tax rule", { error: error.message });
      throw error;
    }

    return data as FeeTaxRuleRow;
  },

  async updateFeeTaxRule(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_tax_rules").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee tax rule", { id, error: error.message });
      throw error;
    }

    return data as FeeTaxRuleRow;
  },

  async deleteFeeTaxRule(id: string, deleted_by: string) {
    const { error } = await db.from("fee_tax_rules").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee tax rule", { id, error: error.message });
      throw error;
    }
  },

  async getFeeTaxRules(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    fee_structure_id?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, fee_structure_id, status, sortBy = "name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_tax_rules").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%`);
    }
    if (fee_structure_id) {
      queryBuilder = queryBuilder.eq("fee_structure_id", fee_structure_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder.order(sortBy, { ascending: sortOrder === "asc" }).range(from, to);

    if (error) {
      logger.error("Failed to fetch fee tax rules", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeTaxRuleRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getFeeAssignments(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    fee_structure_id?: string;
    student_id?: string;
    class_id?: string;
    grade_id?: string;
    status?: string;
    academic_year_id?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, fee_structure_id, student_id, class_id, grade_id, status, academic_year_id, sortBy = "created_at", sortOrder = "desc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("fee_assignments").select("*", { count: "exact" }).neq("deleted_at", "true");

    if (search) {
      queryBuilder = queryBuilder.or(`fee_structure_id.ilike.%${search}%`);
    }
    if (fee_structure_id) {
      queryBuilder = queryBuilder.eq("fee_structure_id", fee_structure_id);
    }
    if (student_id) {
      queryBuilder = queryBuilder.eq("student_id", student_id);
    }
    if (class_id) {
      queryBuilder = queryBuilder.eq("class_id", class_id);
    }
    if (grade_id) {
      queryBuilder = queryBuilder.eq("grade_id", grade_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }
    if (academic_year_id) {
      queryBuilder = queryBuilder.eq("academic_year_id", academic_year_id);
    }

    const { data, count, error } = await queryBuilder.order(sortBy, { ascending: sortOrder === "asc" }).range(from, to);

    if (error) {
      logger.error("Failed to fetch fee assignments", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as FeeAssignmentRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getFeeAssignmentById(id: string) {
    const { data, error } = await db.from("fee_assignments").select("*").eq("id", id).single();

    if (error) {
      logger.error("Failed to fetch fee assignment", { id, error: error.message });
      throw error;
    }

    return data as FeeAssignmentRow | null;
  },

  async createFeeAssignment(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_assignments").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee assignment", { error: error.message });
      throw error;
    }

    return data as FeeAssignmentRow;
  },

  async updateFeeAssignment(id: string, input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_assignments").update(input).eq("id", id).select().single();

    if (error) {
      logger.error("Failed to update fee assignment", { id, error: error.message });
      throw error;
    }

    return data as FeeAssignmentRow;
  },

  async deleteFeeAssignment(id: string, deleted_by: string) {
    const { error } = await db.from("fee_assignments").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id);

    if (error) {
      logger.error("Failed to delete fee assignment", { id, error: error.message });
      throw error;
    }
  },

  async createFeeAssignmentHistory(input: Record<string, unknown>) {
    const { data, error } = await db.from("fee_assignment_history").insert(input).select().single();

    if (error) {
      logger.error("Failed to create fee assignment history", { error: error.message });
      throw error;
    }

    return data as FeeAssignmentHistoryRow;
  },

  async getFeeAssignmentHistory(feeAssignmentId: string) {
    const { data, error } = await db.from("fee_assignment_history").select("*").eq("fee_assignment_id", feeAssignmentId).order("performed_at", { ascending: false });

    if (error) {
      logger.error("Failed to fetch fee assignment history", { feeAssignmentId, error: error.message });
      throw error;
    }

    return (data ?? []) as FeeAssignmentHistoryRow[];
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
    const { error } = await db.from("fee_engine_audit_log").insert({
      entity_type: input.entity_type,
      entity_id: input.entity_id,
      action: input.action,
      old_values: input.old_values ?? null,
      new_values: input.new_values ?? null,
      reason: input.reason ?? null,
      performed_by: input.performed_by,
      performed_at: new Date().toISOString(),
      correlation_id: input.correlation_id ?? null,
      metadata: input.metadata ?? null,
    });

    if (error) {
      logger.error("Failed to log audit event", { error: error.message });
      throw error;
    }
  },

  async checkDuplicateAssignment(feeStructureId: string, studentId: string | null, classId: string | null, academicYearId: string) {
    const { data, error } = await db.from("fee_assignments")
      .select("id")
      .eq("fee_structure_id", feeStructureId)
      .eq("academic_year_id", academicYearId)
      .eq("status", "active")
      .is("deleted_at", null);

    if (error) {
      logger.error("Failed to check duplicate assignment", { error: error.message });
      throw error;
    }

    return (data ?? []).length > 0;
  },
};