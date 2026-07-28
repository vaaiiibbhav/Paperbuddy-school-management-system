import { paymentEngineRepository } from "@/repositories/payment-engine/repository";
import { logger } from "@/lib/logging/logger";
import { createPaymentRequestSchema, allocatePaymentSchema, processRefundSchema } from "@/schemas/payment-engine/payment-requests";
import type { Database } from "@/lib/supabase/types";

type PaymentRow = Database["public"]["Tables"]["payments"]["Row"];
type PaymentAllocationRow = Database["public"]["Tables"]["payment_allocations"]["Row"];
type RefundRow = Database["public"]["Tables"]["refunds"]["Row"];
type ReceiptRow = Database["public"]["Tables"]["receipts"]["Row"];

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  draft: ["initiated", "cancelled"],
  initiated: ["pending", "failed", "cancelled"],
  pending: ["authorized", "captured", "failed", "expired", "cancelled"],
  authorized: ["captured", "cancelled", "expired"],
  captured: ["allocated", "refunded"],
  allocated: ["completed", "partially_refunded", "refunded"],
  completed: ["partially_refunded", "refunded"],
  failed: [],
  cancelled: [],
  expired: [],
  partially_refunded: ["refunded"],
  refunded: [],
  disputed: [],
};

export const paymentEngineService = {
  async createPaymentRequest(input: unknown) {
    const validated = createPaymentRequestSchema.safeParse(input);
    if (!validated.success) {
      throw new Error(`Validation failed: ${validated.error.issues.map((i) => i.message).join(", ")}`);
    }

    const { idempotency_key } = validated.data;
    if (idempotency_key) {
      const existing = await paymentEngineRepository.getPaymentByIdempotencyKey(idempotency_key);
      if (existing) {
        return { payment: existing, isNew: false };
      }
    }

    const paymentReference = await generatePaymentReference();

    const payment = await paymentEngineRepository.createPayment({
      ...validated.data,
      payment_reference: paymentReference,
      payment_date: validated.data.payment_date ?? new Date().toISOString().split("T")[0],
      status: "draft",
      amount: validated.data.amount,
      currency: validated.data.currency ?? "INR",
    });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      event_type: "payment_created",
      event_data: { reference: paymentReference, amount: payment.amount, student_id: payment.student_id },
      performed_by: validated.data.student_id,
    });

    return { payment, isNew: true };
  },

  async getPaymentById(payment_id: string) {
    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    return payment;
  },

  async initiatePayment(payment_id: string) {
    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (payment.status !== "draft") {
      throw new Error(`Cannot initiate payment from status: ${payment.status}`);
    }

    const updated = await paymentEngineRepository.updatePayment(payment_id, { status: "initiated" });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      event_type: "payment_initiated",
      performed_by: updated.created_by,
    });

    return updated;
  },

  async authorizePayment(payment_id: string, gateway_data?: { transaction_id?: string; auth_id?: string }) {
    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (!ALLOWED_TRANSITIONS[payment.status]?.includes("authorized")) {
      throw new Error(`Cannot authorize payment from status: ${payment.status}`);
    }

    const updated = await paymentEngineRepository.updatePayment(payment_id, {
      status: "authorized",
      authorization_id: gateway_data?.auth_id ?? null,
      gateway_transaction_id: gateway_data?.transaction_id ?? null,
    });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      event_type: "payment_authorized",
      event_data: { gateway_data },
      performed_by: payment.created_by,
    });

    return updated;
  },

  async capturePayment(payment_id: string, gateway_data?: { transaction_id?: string }) {
    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (!ALLOWED_TRANSITIONS[payment.status]?.includes("captured")) {
      throw new Error(`Cannot capture payment from status: ${payment.status}`);
    }

    const updated = await paymentEngineRepository.updatePayment(payment_id, {
      status: "captured",
      captured_at: new Date().toISOString(),
      gateway_transaction_id: gateway_data?.transaction_id ?? payment.gateway_transaction_id,
    });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      event_type: "payment_captured",
      event_data: { captured_at: updated.captured_at, transaction_id: gateway_data?.transaction_id },
      performed_by: payment.created_by,
    });

    return updated;
  },

  async allocatePayment(input: unknown) {
    const validated = allocatePaymentSchema.safeParse(input);
    if (!validated.success) {
      throw new Error(`Validation failed: ${validated.error.issues.map((i) => i.message).join(", ")}`);
    }

    const { payment_id, invoice_id, amount, allocation_policy, notes } = validated.data;

    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (payment.status !== "captured") {
      throw new Error(`Cannot allocate payment from status: ${payment.status}. Payment must be captured first.`);
    }
    if (amount > payment.amount) {
      throw new Error("Allocation amount cannot exceed payment amount");
    }

    const allocation = await paymentEngineRepository.createPaymentAllocation({
      payment_id,
      invoice_id,
      amount,
      allocated_amount: amount,
      outstanding_before_allocation: 0,
      outstanding_after_allocation: 0,
      allocation_policy,
      notes,
      created_by: payment.created_by,
    });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      allocation_id: allocation.id,
      event_type: "payment_allocated",
      event_data: { invoice_id, amount, policy: allocation_policy },
      performed_by: payment.created_by,
    });

    return allocation;
  },

  async completePayment(payment_id: string) {
    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (!ALLOWED_TRANSITIONS[payment.status]?.includes("completed")) {
      throw new Error(`Cannot complete payment from status: ${payment.status}`);
    }

    const updated = await paymentEngineRepository.updatePayment(payment_id, { status: "completed" });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      event_type: "payment_completed",
      performed_by: payment.created_by,
    });

    return updated;
  },

  async cancelPayment(payment_id: string, reason: string, performed_by: string) {
    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (!ALLOWED_TRANSITIONS[payment.status]?.includes("cancelled")) {
      throw new Error(`Cannot cancel payment from status: ${payment.status}`);
    }

    const updated = await paymentEngineRepository.updatePayment(payment_id, {
      status: "cancelled",
      cancelled_at: new Date().toISOString(),
      cancelled_reason: reason,
    });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      event_type: "payment_cancelled",
      event_data: { reason },
      performed_by,
    });

    return updated;
  },

  async processRefund(input: unknown) {
    const validated = processRefundSchema.safeParse(input);
    if (!validated.success) {
      throw new Error(`Validation failed: ${validated.error.issues.map((i) => i.message).join(", ")}`);
    }

    const { payment_id, refund_type, reason, refund_amount, refund_method, refund_channel, notes } = validated.data;

    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (refund_amount > payment.amount) {
      throw new Error("Refund amount cannot exceed payment amount");
    }

    const refundNumber = await generateRefundNumber();

    const refund = await paymentEngineRepository.createRefund({
      payment_id,
      student_id: payment.student_id,
      invoice_id: payment.invoice_id,
      refund_number: refundNumber,
      refund_type,
      reason,
      refund_amount,
      refund_method,
      refund_channel,
      status: "draft",
      notes,
      created_by: payment.created_by,
    });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      refund_id: refund.id,
      event_type: "refund_created",
      event_data: { refund_number: refundNumber, amount: refund_amount, type: refund_type },
      performed_by: payment.created_by,
    });

    return refund;
  },

  async approveRefund(refund_id: string, performed_by: string) {
    const refund = await paymentEngineRepository.getRefundById(refund_id);
    if (!refund) {
      throw new Error("Refund not found");
    }
    if (refund.status !== "draft" && refund.status !== "pending_approval") {
      throw new Error(`Cannot approve refund from status: ${refund.status}`);
    }

    const updated = await paymentEngineRepository.updateRefund(refund_id, {
      status: "approved",
      approved_by: performed_by,
      approved_at: new Date().toISOString(),
    });

    await paymentEngineRepository.logPaymentAudit({
      refund_id,
      event_type: "refund_approved",
      performed_by,
    });

    return updated;
  },

  async processRefundExecution(refund_id: string) {
    const refund = await paymentEngineRepository.getRefundById(refund_id);
    if (!refund) {
      throw new Error("Refund not found");
    }
    if (refund.status !== "approved") {
      throw new Error(`Cannot process refund from status: ${refund.status}`);
    }

    const updated = await paymentEngineRepository.updateRefund(refund_id, {
      status: "processed",
      processed_at: new Date().toISOString(),
    });

    await paymentEngineRepository.logPaymentAudit({
      refund_id,
      event_type: "refund_processed",
      event_data: { refund_number: refund.refund_number, amount: refund.refund_amount },
      performed_by: refund.approved_by ?? undefined,
    });

    return updated;
  },

  async createReceipt(payment_id: string, input: { receipt_date?: string; institution_name?: string; notes?: string; created_by: string }) {
    const payment = await paymentEngineRepository.getPaymentById(payment_id);
    if (!payment) {
      throw new Error("Payment not found");
    }
    if (payment.status !== "captured" && payment.status !== "completed" && payment.status !== "allocated") {
      throw new Error(`Cannot generate receipt for payment in status: ${payment.status}`);
    }

    const receiptNumber = await generateReceiptNumber();

    const receipt = await paymentEngineRepository.createReceipt({
      receipt_number: receiptNumber,
      payment_id,
      student_id: payment.student_id,
      receipt_date: input.receipt_date ?? new Date().toISOString().split("T")[0],
      total_amount: payment.amount,
      total_allocated: payment.amount,
      payment_method: payment.payment_method_id,
      collection_channel: payment.channel,
      institution_name: input.institution_name ?? null,
      student_name: payment.student_name ?? null,
      student_admission_number: payment.student_admission_number ?? null,
      parent_name: payment.parent_name ?? null,
      notes: input.notes ?? null,
      created_by: input.created_by,
    });

    await paymentEngineRepository.logPaymentAudit({
      payment_id,
      event_type: "receipt_generated",
      event_data: { receipt_number: receiptNumber },
      performed_by: input.created_by,
    });

    return receipt;
  },

  async getPaymentSummary(student_id: string) {
    return paymentEngineRepository.getPaymentSummary(student_id);
  },

  async getOutstandingBalance(student_id: string) {
    return paymentEngineRepository.getOutstandingBalance(student_id);
  },
};

async function generatePaymentReference(): Promise<string> {
  const now = new Date();
  const year = now.getFullYear().toString();
  const prefix = `PAY-${year}-`;
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `${prefix}${random}`;
}

async function generateRefundNumber(): Promise<string> {
  const now = new Date();
  const year = now.getFullYear().toString();
  const prefix = `REF-${year}-`;
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `${prefix}${random}`;
}

async function generateReceiptNumber(): Promise<string> {
  const now = new Date();
  const year = now.getFullYear().toString();
  const prefix = `RCPT-${year}-`;
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `${prefix}${random}`;
}