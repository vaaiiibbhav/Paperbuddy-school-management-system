import { createAdminClient } from "@/lib/supabase/admin";
import { logger } from "@/lib/logging/logger";
import type { Database } from "@/lib/supabase/types";

const db = createAdminClient();

type PaymentMethodRow = Database["public"]["Tables"]["payment_methods"]["Row"];
type PaymentInstrumentRow = Database["public"]["Tables"]["payment_instruments"]["Row"];
type PaymentRow = Database["public"]["Tables"]["payments"]["Row"];
type PaymentAttemptRow = Database["public"]["Tables"]["payment_attempts"]["Row"];
type PaymentAllocationRow = Database["public"]["Tables"]["payment_allocations"]["Row"];
type ReceiptRow = Database["public"]["Tables"]["receipts"]["Row"];
type ReceiptLineRow = Database["public"]["Tables"]["receipt_lines"]["Row"];
type RefundRow = Database["public"]["Tables"]["refunds"]["Row"];
type RefundLineRow = Database["public"]["Tables"]["refund_lines"]["Row"];
type PaymentSummaryRow = Database["public"]["Tables"]["payment_summaries"]["Row"];

export const paymentEngineRepository = {
  async getPaymentMethods(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    category?: string;
    isActive?: boolean;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, category, isActive, sortBy = "sort_order", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("payment_methods").select("*", { count: "exact" }).neq("deleted_at", "null").is("deleted_at", null);

    if (search) {
      queryBuilder = queryBuilder.or(`name.ilike.%${search}%,code.ilike.%${search}%,description.ilike.%${search}%`);
    }
    if (category) {
      queryBuilder = queryBuilder.eq("category", category);
    }
    if (isActive !== undefined) {
      queryBuilder = queryBuilder.eq("is_active", isActive);
    }

    const { data, count, error } = await queryBuilder
      .order(sortBy, { ascending: sortOrder === "asc" })
      .range(from, to);

    if (error) {
      logger.error("Failed to fetch payment methods", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as PaymentMethodRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getPaymentMethodById(id: string) {
    const { data, error } = await db.from("payment_methods").select("*").eq("id", id).eq("deleted_at", null).single();
    if (error) {
      logger.error("Failed to fetch payment method", { id, error: error.message });
      throw error;
    }
    return data as PaymentMethodRow | null;
  },

  async createPaymentMethod(input: { code: string; name: string; category: string; description?: string; created_by: string }) {
    const { data, error } = await db.from("payment_methods").insert(input).select().single();
    if (error) {
      logger.error("Failed to create payment method", { error: error.message });
      throw error;
    }
    return data as PaymentMethodRow;
  },

  async updatePaymentMethod(id: string, input: Partial<PaymentMethodRow>) {
    const { data, error } = await db.from("payment_methods").update(input).eq("id", id).eq("deleted_at", null).select().single();
    if (error) {
      logger.error("Failed to update payment method", { id, error: error.message });
      throw error;
    }
    return data as PaymentMethodRow;
  },

  async deletePaymentMethod(id: string, deleted_by: string) {
    const { error } = await db.from("payment_methods").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id).eq("deleted_at", null);
    if (error) {
      logger.error("Failed to delete payment method", { id, error: error.message });
      throw error;
    }
  },

  async getPaymentInstruments(query: {
    page?: number;
    pageSize?: number;
    payment_method_id?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, payment_method_id, search, sortBy = "instrument_name", sortOrder = "asc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("payment_instruments").select("*", { count: "exact" }).neq("deleted_at", "null").is("deleted_at", null);

    if (payment_method_id) {
      queryBuilder = queryBuilder.eq("payment_method_id", payment_method_id);
    }
    if (search) {
      queryBuilder = queryBuilder.or(`instrument_name.ilike.%${search}%,institution_name.ilike.%${search}%`);
    }

    const { data, count, error } = await queryBuilder
      .order(sortBy, { ascending: sortOrder === "asc" })
      .range(from, to);

    if (error) {
      logger.error("Failed to fetch payment instruments", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as PaymentInstrumentRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getPaymentInstrumentById(id: string) {
    const { data, error } = await db.from("payment_instruments").select("*").eq("id", id).eq("deleted_at", null).single();
    if (error) {
      logger.error("Failed to fetch payment instrument", { id, error: error.message });
      throw error;
    }
    return data as PaymentInstrumentRow | null;
  },

  async createPaymentInstrument(input: { payment_method_id: string; institution_name: string; instrument_name: string; instrument_details?: object; created_by: string }) {
    const { data, error } = await db.from("payment_instruments").insert(input).select().single();
    if (error) {
      logger.error("Failed to create payment instrument", { error: error.message });
      throw error;
    }
    return data as PaymentInstrumentRow;
  },

  async updatePaymentInstrument(id: string, input: Partial<PaymentInstrumentRow>) {
    const { data, error } = await db.from("payment_instruments").update(input).eq("id", id).eq("deleted_at", null).select().single();
    if (error) {
      logger.error("Failed to update payment instrument", { id, error: error.message });
      throw error;
    }
    return data as PaymentInstrumentRow;
  },

  async deletePaymentInstrument(id: string, deleted_by: string) {
    const { error } = await db.from("payment_instruments").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id).eq("deleted_at", null);
    if (error) {
      logger.error("Failed to delete payment instrument", { id, error: error.message });
      throw error;
    }
  },

  async getPayments(query: {
    page?: number;
    pageSize?: number;
    search?: string;
    status?: string;
    student_id?: string;
    invoice_id?: string;
    payment_method_id?: string;
    channel?: string;
    date_from?: string;
    date_to?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}) {
    const { page = 1, pageSize = 25, search, status, student_id, invoice_id, payment_method_id, channel, date_from, date_to, sortBy = "payment_date", sortOrder = "desc" } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("payments").select("*", { count: "exact" }).neq("deleted_at", "null").is("deleted_at", null);

    if (search) {
      queryBuilder = queryBuilder.or(`payment_reference.ilike.%${search}%,student_name.ilike.%${search}%,parent_name.ilike.%${search}%`);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }
    if (student_id) {
      queryBuilder = queryBuilder.eq("student_id", student_id);
    }
    if (invoice_id) {
      queryBuilder = queryBuilder.eq("invoice_id", invoice_id);
    }
    if (payment_method_id) {
      queryBuilder = queryBuilder.eq("payment_method_id", payment_method_id);
    }
    if (channel) {
      queryBuilder = queryBuilder.eq("channel", channel);
    }
    if (date_from) {
      queryBuilder = queryBuilder.gte("payment_date", date_from);
    }
    if (date_to) {
      queryBuilder = queryBuilder.lte("payment_date", date_to);
    }

    const { data, count, error } = await queryBuilder
      .order(sortBy, { ascending: sortOrder === "asc" })
      .range(from, to);

    if (error) {
      logger.error("Failed to fetch payments", { error: error.message });
      throw error;
    }

    return {
      data: (data ?? []) as PaymentRow[],
      pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) },
    };
  },

  async getPaymentById(id: string) {
    const { data, error } = await db.from("payments").select("*").eq("id", id).eq("deleted_at", null).single();
    if (error) {
      logger.error("Failed to fetch payment", { id, error: error.message });
      throw error;
    }
    return data as PaymentRow | null;
  },

  async getPaymentByReference(reference: string) {
    const { data, error } = await db.from("payments").select("*").eq("payment_reference", reference).eq("deleted_at", null).single();
    if (error) {
      return null;
    }
    return data as PaymentRow | null;
  },

  async getPaymentByIdempotencyKey(key: string) {
    if (!key) return null;
    const { data, error } = await db.from("payments").select("*").eq("idempotency_key", key).neq("deleted_at", "null").is("deleted_at", null).single();
    if (error) {
      return null;
    }
    return data as PaymentRow | null;
  },

  async createPayment(input: Record<string, unknown>) {
    const { data, error } = await db.from("payments").insert(input).select().single();
    if (error) {
      logger.error("Failed to create payment", { error: error.message });
      throw error;
    }
    return data as PaymentRow;
  },

  async updatePayment(id: string, input: Partial<PaymentRow>) {
    const { data, error } = await db.from("payments").update(input).eq("id", id).eq("deleted_at", null).select().single();
    if (error) {
      logger.error("Failed to update payment", { id, error: error.message });
      throw error;
    }
    return data as PaymentRow;
  },

  async deletePayment(id: string, deleted_by: string) {
    const { error } = await db.from("payments").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id).eq("deleted_at", null);
    if (error) {
      logger.error("Failed to delete payment", { id, error: error.message });
      throw error;
    }
  },

  async getPaymentAttempts(query: { payment_id?: string; page?: number; pageSize?: number } = {}) {
    const { payment_id, page = 1, pageSize = 25 } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("payment_attempts").select("*", { count: "exact" });

    if (payment_id) {
      queryBuilder = queryBuilder.eq("payment_id", payment_id);
    }

    const { data, count, error } = await queryBuilder.order("created_at", { ascending: false }).range(from, to);

    if (error) {
      logger.error("Failed to fetch payment attempts", { error: error.message });
      throw error;
    }

    return { data: (data ?? []) as PaymentAttemptRow[], pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) } };
  },

  async createPaymentAttempt(input: Record<string, unknown>) {
    const { data, error } = await db.from("payment_attempts").insert(input).select().single();
    if (error) {
      logger.error("Failed to create payment attempt", { error: error.message });
      throw error;
    }
    return data as PaymentAttemptRow;
  },

  async getPaymentAllocations(query: { payment_id?: string; invoice_id?: string; page?: number; pageSize?: number } = {}) {
    const { payment_id, invoice_id, page = 1, pageSize = 25 } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("payment_allocations").select("*", { count: "exact" }).neq("deleted_at", "null").is("deleted_at", null);

    if (payment_id) {
      queryBuilder = queryBuilder.eq("payment_id", payment_id);
    }
    if (invoice_id) {
      queryBuilder = queryBuilder.eq("invoice_id", invoice_id);
    }

    const { data, count, error } = await queryBuilder.order("created_at", { ascending: false }).range(from, to);

    if (error) {
      logger.error("Failed to fetch payment allocations", { error: error.message });
      throw error;
    }

    return { data: (data ?? []) as PaymentAllocationRow[], pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) } };
  },

  async getPaymentAllocationById(id: string) {
    const { data, error } = await db.from("payment_allocations").select("*").eq("id", id).eq("deleted_at", null).single();
    if (error) {
      logger.error("Failed to fetch payment allocation", { id, error: error.message });
      throw error;
    }
    return data as PaymentAllocationRow | null;
  },

  async createPaymentAllocation(input: Record<string, unknown>) {
    const { data, error } = await db.from("payment_allocations").insert(input).select().single();
    if (error) {
      logger.error("Failed to create payment allocation", { error: error.message });
      throw error;
    }
    return data as PaymentAllocationRow;
  },

  async updatePaymentAllocation(id: string, input: Partial<PaymentAllocationRow>) {
    const { data, error } = await db.from("payment_allocations").update(input).eq("id", id).eq("deleted_at", null).select().single();
    if (error) {
      logger.error("Failed to update payment allocation", { id, error: error.message });
      throw error;
    }
    return data as PaymentAllocationRow;
  },

  async deletePaymentAllocation(id: string, deleted_by: string) {
    const { error } = await db.from("payment_allocations").update({ deleted_at: new Date().toISOString(), deleted_by }).eq("id", id).eq("deleted_at", null);
    if (error) {
      logger.error("Failed to delete payment allocation", { id, error: error.message });
      throw error;
    }
  },

  async getReceipts(query: { page?: number; pageSize?: number; student_id?: string; payment_id?: string; date_from?: string; date_to?: string } = {}) {
    const { page = 1, pageSize = 25, student_id, payment_id, date_from, date_to } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("receipts").select("*", { count: "exact" }).neq("deleted_at", "null").is("deleted_at", null);

    if (student_id) {
      queryBuilder = queryBuilder.eq("student_id", student_id);
    }
    if (payment_id) {
      queryBuilder = queryBuilder.eq("payment_id", payment_id);
    }
    if (date_from) {
      queryBuilder = queryBuilder.gte("receipt_date", date_from);
    }
    if (date_to) {
      queryBuilder = queryBuilder.lte("receipt_date", date_to);
    }

    const { data, count, error } = await queryBuilder.order("receipt_date", { ascending: false }).range(from, to);

    if (error) {
      logger.error("Failed to fetch receipts", { error: error.message });
      throw error;
    }

    return { data: (data ?? []) as ReceiptRow[], pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) } };
  },

  async getReceiptById(id: string) {
    const { data, error } = await db.from("receipts").select("*").eq("id", id).eq("deleted_at", null).single();
    if (error) {
      logger.error("Failed to fetch receipt", { id, error: error.message });
      throw error;
    }
    return data as ReceiptRow | null;
  },

  async createReceipt(input: Record<string, unknown>) {
    const { data, error } = await db.from("receipts").insert(input).select().single();
    if (error) {
      logger.error("Failed to create receipt", { error: error.message });
      throw error;
    }
    return data as ReceiptRow;
  },

  async getReceiptLines(receipt_id: string) {
    const { data, error } = await db.from("receipt_lines").select("*").eq("receipt_id", receipt_id);
    if (error) {
      logger.error("Failed to fetch receipt lines", { receipt_id, error: error.message });
      throw error;
    }
    return (data ?? []) as ReceiptLineRow[];
  },

  async getRefunds(query: { page?: number; pageSize?: number; student_id?: string; payment_id?: string; status?: string } = {}) {
    const { page = 1, pageSize = 25, student_id, payment_id, status } = query;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let queryBuilder = db.from("refunds").select("*", { count: "exact" }).neq("deleted_at", "null").is("deleted_at", null);

    if (student_id) {
      queryBuilder = queryBuilder.eq("student_id", student_id);
    }
    if (payment_id) {
      queryBuilder = queryBuilder.eq("payment_id", payment_id);
    }
    if (status && status !== "all") {
      queryBuilder = queryBuilder.eq("status", status);
    }

    const { data, count, error } = await queryBuilder.order("created_at", { ascending: false }).range(from, to);

    if (error) {
      logger.error("Failed to fetch refunds", { error: error.message });
      throw error;
    }

    return { data: (data ?? []) as RefundRow[], pagination: { page, pageSize, totalRecords: count ?? 0, totalPages: Math.ceil((count ?? 0) / pageSize) } };
  },

  async getRefundById(id: string) {
    const { data, error } = await db.from("refunds").select("*").eq("id", id).eq("deleted_at", null).single();
    if (error) {
      logger.error("Failed to fetch refund", { id, error: error.message });
      throw error;
    }
    return data as RefundRow | null;
  },

  async createRefund(input: Record<string, unknown>) {
    const { data, error } = await db.from("refunds").insert(input).select().single();
    if (error) {
      logger.error("Failed to create refund", { error: error.message });
      throw error;
    }
    return data as RefundRow;
  },

  async updateRefund(id: string, input: Partial<RefundRow>) {
    const { data, error } = await db.from("refunds").update(input).eq("id", id).eq("deleted_at", null).select().single();
    if (error) {
      logger.error("Failed to update refund", { id, error: error.message });
      throw error;
    }
    return data as RefundRow;
  },

  async getRefundLines(refund_id: string) {
    const { data, error } = await db.from("refund_lines").select("*").eq("refund_id", refund_id);
    if (error) {
      logger.error("Failed to fetch refund lines", { refund_id, error: error.message });
      throw error;
    }
    return (data ?? []) as RefundLineRow[];
  },

  async getPaymentSummary(student_id: string, academic_year_id?: string, financial_year_id?: string) {
    const { data, error } = await db.from("payment_summaries")
      .select("*")
      .eq("student_id", student_id)
      .eq("academic_year_id", academic_year_id ?? null)
      .eq("financial_year_id", financial_year_id ?? null)
      .single();

    if (error) {
      return null;
    }
    return data as PaymentSummaryRow | null;
  },

  async upsertPaymentSummary(input: Record<string, unknown>) {
    const { data, error } = await db.from("payment_summaries").upsert(input).select().single();
    if (error) {
      logger.error("Failed to upsert payment summary", { error: error.message });
      throw error;
    }
    return data as PaymentSummaryRow;
  },

  async getOutstandingBalance(student_id: string) {
    const { data, error } = await db.rpc("get_student_outstanding_balance", { p_student_id: student_id });
    if (error) {
      logger.error("Failed to get outstanding balance", { student_id, error: error.message });
      throw error;
    }
    return data as { total_outstanding: number } | null;
  },

  async logPaymentAudit(event: { payment_id?: string; refund_id?: string; allocation_id?: string; event_type: string; event_data?: object; performed_by?: string; ip_address?: string }) {
    const { error } = await db.from("payment_audit_log").insert({
      payment_id: event.payment_id ?? null,
      refund_id: event.refund_id ?? null,
      allocation_id: event.allocation_id ?? null,
      event_type: event.event_type,
      event_data: event.event_data ?? {},
      performed_by: event.performed_by ?? null,
      ip_address: event.ip_address ?? null,
    });
    if (error) {
      logger.error("Failed to log payment audit", { error: error.message });
    }
  },
};