import { describe, expect, it, vi } from "vitest";
import { paymentEngineRepository } from "@/repositories/payment-engine/repository";

vi.mock("@/lib/supabase/admin", () => {
  return {
    createAdminClient: vi.fn(() => ({
      from: vi.fn(() => ({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        neq: vi.fn().mockReturnThis(),
        is: vi.fn().mockReturnThis(),
        order: vi.fn().mockReturnThis(),
        range: vi.fn().mockReturnThis(),
        insert: vi.fn().mockReturnThis(),
        update: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({ data: null, error: null }),
        or: vi.fn().mockReturnThis(),
        gte: vi.fn().mockReturnThis(),
        lte: vi.fn().mockReturnThis(),
        upsert: vi.fn().mockReturnThis(),
        count: vi.fn().mockResolvedValue({ data: [], count: 0, error: null }),
      })),
      rpc: vi.fn().mockResolvedValue(null),
    })),
  };
});

vi.mock("@/lib/logging/logger", () => {
  return {
    logger: {
      error: vi.fn(),
    },
  };
});

describe("Payment Engine Repository", () => {
  describe("getPaymentMethods", () => {
    it("returns paginated payment methods", async () => {
      const result = await paymentEngineRepository.getPaymentMethods();
      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("pagination");
    });
  });

  describe("createPaymentMethod", () => {
    it("creates a new payment method", async () => {
      const result = await paymentEngineRepository.createPaymentMethod({
        code: "CASH",
        name: "Cash",
        category: "offline",
        created_by: "test-user-id",
      });
      expect(result).toBeDefined();
    });
  });

  describe("getPayments", () => {
    it("returns paginated payments", async () => {
      const result = await paymentEngineRepository.getPayments();
      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("pagination");
    });
  });

  describe("getPaymentByIdempotencyKey", () => {
    it("returns null for empty key", async () => {
      const result = await paymentEngineRepository.getPaymentByIdempotencyKey("");
      expect(result).toBeNull();
    });

    it("returns null for null key", async () => {
      const result = await paymentEngineRepository.getPaymentByIdempotencyKey(null as any);
      expect(result).toBeNull();
    });
  });

  describe("getPaymentAttempts", () => {
    it("returns paginated payment attempts", async () => {
      const result = await paymentEngineRepository.getPaymentAttempts();
      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("pagination");
    });
  });

  describe("getPaymentAllocations", () => {
    it("returns paginated payment allocations", async () => {
      const result = await paymentEngineRepository.getPaymentAllocations();
      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("pagination");
    });
  });

  describe("getReceipts", () => {
    it("returns paginated receipts", async () => {
      const result = await paymentEngineRepository.getReceipts();
      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("pagination");
    });
  });

  describe("getRefunds", () => {
    it("returns paginated refunds", async () => {
      const result = await paymentEngineRepository.getRefunds();
      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("pagination");
    });
  });

  describe("logPaymentAudit", () => {
    it("logs audit event without throwing", async () => {
      await expect(
        paymentEngineRepository.logPaymentAudit({ event_type: "test_event" })
      ).resolves.not.toThrow();
    });
  });

  describe("upsertPaymentSummary", () => {
    it("upserts payment summary", async () => {
      await expect(
        paymentEngineRepository.upsertPaymentSummary({
          student_id: "test-student-id",
          total_paid: 0,
          total_refunded: 0,
          total_outstanding: 0,
          payment_count: 0,
          refund_count: 0,
        })
      ).resolves.not.toThrow();
    });
  });
});