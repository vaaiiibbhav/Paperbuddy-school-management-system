import { describe, expect, it, vi } from "vitest";
import { paymentEngineService } from "@/services/payment-engine/service";

vi.mock("@/repositories/payment-engine/repository", () => {
  return {
    paymentEngineRepository: {
      getPaymentByIdempotencyKey: vi.fn().mockResolvedValue(null),
      createPayment: vi.fn().mockResolvedValue({ id: "pay-1", payment_reference: "PAY-2026-ABC123", status: "draft", amount: 5000, created_by: "user-1" }),
      getPaymentById: vi.fn().mockResolvedValue({ id: "pay-1", payment_reference: "PAY-2026-ABC123", status: "captured", amount: 5000, created_by: "user-1", student_id: "student-1" }),
      updatePayment: vi.fn().mockResolvedValue({ id: "pay-1", status: "captured" }),
      logPaymentAudit: vi.fn().mockResolvedValue(undefined),
      createPaymentAllocation: vi.fn().mockResolvedValue({ id: "alloc-1", payment_id: "pay-1", amount: 5000 }),
      getPaymentAllocationById: vi.fn().mockResolvedValue(null),
      createRefund: vi.fn().mockResolvedValue({ id: "ref-1", refund_number: "REF-2026-XYZ", status: "draft", refund_amount: 1000, payment_id: "pay-1" }),
      updateRefund: vi.fn().mockResolvedValue({ id: "ref-1", status: "approved" }),
      getRefundById: vi.fn().mockResolvedValue({ id: "ref-1", status: "draft" }),
      createReceipt: vi.fn().mockResolvedValue({ id: "rcpt-1", receipt_number: "RCPT-2026-001", payment_id: "pay-1" }),
      getPaymentSummary: vi.fn().mockResolvedValue(null),
      getOutstandingBalance: vi.fn().mockResolvedValue(null),
      getPaymentAttempts: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getPaymentAllocations: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getReceipts: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getRefunds: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
      getPayments: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
    },
  };
});

describe("Payment Engine Service", () => {
  describe("createPaymentRequest", () => {
    it("creates a new payment request", async () => {
      const result = await paymentEngineService.createPaymentRequest({
        student_id: "student-1",
        amount: 5000,
        payment_method_id: "method-1",
        channel: "finance_office",
      });
      expect(result).toHaveProperty("payment");
      expect(result).toHaveProperty("isNew", true);
    });

    it("returns existing payment for duplicate idempotency key", async () => {
      const existingPayment = { id: "existing-pay", payment_reference: "PAY-EXISTING", status: "draft", amount: 5000, created_by: "user-1" };
      const { paymentEngineRepository } = await import("@/repositories/payment-engine/repository");
      vi.mocked(paymentEngineRepository.getPaymentByIdempotencyKey).mockResolvedValue(existingPayment as any);

      const result = await paymentEngineService.createPaymentRequest({
        student_id: "student-1",
        amount: 5000,
        payment_method_id: "method-1",
        channel: "finance_office",
        idempotency_key: "idem-key-1",
      });
      expect(result.isNew).toBe(false);
    });

    it("throws on invalid input", async () => {
      await expect(
        paymentEngineService.createPaymentRequest({ student_id: "invalid" })
      ).rejects.toThrow("Validation failed");
    });
  });

  describe("initiatePayment", () => {
    it("changes status from draft to initiated", async () => {
      const result = await paymentEngineService.initiatePayment("pay-1");
      expect(result.status).toBe("initiated");
    });
  });

  describe("capturePayment", () => {
    it("changes status from authorized to captured", async () => {
      const { paymentEngineRepository } = await import("@/repositories/payment-engine/repository");
      vi.mocked(paymentEngineRepository.getPaymentById).mockResolvedValue({
        id: "pay-1", status: "authorized", amount: 5000, created_by: "user-1",
      } as any);

      const result = await paymentEngineService.capturePayment("pay-1", { transaction_id: "txn-123" });
      expect(result.status).toBe("captured");
    });
  });

  describe("allocatePayment", () => {
    it("creates an allocation for captured payment", async () => {
      const result = await paymentEngineService.allocatePayment({
        payment_id: "pay-1",
        invoice_id: "inv-1",
        amount: 5000,
        allocation_policy: "auto",
      });
      expect(result).toHaveProperty("id");
    });

    it("throws when payment is not captured", async () => {
      const { paymentEngineRepository } = await import("@/repositories/payment-engine/repository");
      vi.mocked(paymentEngineRepository.getPaymentById).mockResolvedValue({
        id: "pay-1", status: "draft", amount: 5000, created_by: "user-1",
      } as any);

      await expect(
        paymentEngineService.allocatePayment({
          payment_id: "pay-1",
          invoice_id: "inv-1",
          amount: 5000,
        })
      ).rejects.toThrow("Payment must be captured first");
    });
  });

  describe("processRefund", () => {
    it("creates a refund for a payment", async () => {
      const result = await paymentEngineService.processRefund({
        payment_id: "pay-1",
        refund_type: "partial",
        reason: "Student dropped",
        refund_amount: 1000,
        refund_method: "bank_transfer",
      });
      expect(result).toHaveProperty("id");
    });

    it("throws when refund exceeds payment amount", async () => {
      await expect(
        paymentEngineService.processRefund({
          payment_id: "pay-1",
          refund_type: "full",
          reason: "Error",
          refund_amount: 10000,
          refund_method: "bank_transfer",
        })
      ).rejects.toThrow("Refund amount cannot exceed payment amount");
    });
  });

  describe("approveRefund", () => {
    it("approves a draft refund", async () => {
      const result = await paymentEngineService.approveRefund("ref-1", "user-1");
      expect(result.status).toBe("approved");
    });
  });

  describe("createReceipt", () => {
    it("creates a receipt for captured payment", async () => {
      const { paymentEngineRepository } = await import("@/repositories/payment-engine/repository");
      vi.mocked(paymentEngineRepository.getPaymentById).mockResolvedValue({
        id: "pay-1", status: "captured", amount: 5000, created_by: "user-1", student_id: "student-1",
      } as any);

      const result = await paymentEngineService.createReceipt("pay-1", {
        created_by: "user-1",
      });
      expect(result).toHaveProperty("receipt_number");
    });
  });
});