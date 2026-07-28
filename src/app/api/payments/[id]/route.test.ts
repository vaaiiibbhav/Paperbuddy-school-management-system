import { describe, expect, it, vi } from "vitest";
import { GET, PATCH, DELETE } from "@/app/api/payments/[id]/route";

vi.mock("@/lib/auth/session", () => ({
  requireRole: vi.fn().mockResolvedValue({ user: { id: "user-1", role: "ACCOUNTANT" } }),
}));

vi.mock("@/services/payment-engine/service", () => {
  return {
    paymentEngineService: {
      getPaymentById: vi.fn().mockResolvedValue({ id: "pay-1", payment_reference: "PAY-001", status: "captured", amount: 5000, student_id: "s1" }),
      initiatePayment: vi.fn().mockResolvedValue({ id: "pay-1", status: "initiated" }),
      authorizePayment: vi.fn().mockResolvedValue({ id: "pay-1", status: "authorized" }),
      capturePayment: vi.fn().mockResolvedValue({ id: "pay-1", status: "captured" }),
      completePayment: vi.fn().mockResolvedValue({ id: "pay-1", status: "completed" }),
      cancelPayment: vi.fn().mockResolvedValue({ id: "pay-1", status: "cancelled" }),
      allocatePayment: vi.fn().mockResolvedValue({ id: "alloc-1", payment_id: "pay-1", amount: 5000 }),
      processRefund: vi.fn().mockResolvedValue({ id: "ref-1", refund_number: "REF-001", status: "draft" }),
      approveRefund: vi.fn().mockResolvedValue({ id: "ref-1", status: "approved" }),
      processRefundExecution: vi.fn().mockResolvedValue({ id: "ref-1", status: "processed" }),
      createReceipt: vi.fn().mockResolvedValue({ id: "rcpt-1", receipt_number: "RCPT-001" }),
    },
  };
});

describe("GET /api/payments/[id]", () => {
  it("returns a single payment", async () => {
    const request = new Request("http://localhost/api/payments/pay-1");
    const response = await GET(request, { params: Promise.resolve({ id: "pay-1" }) });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.payment).toHaveProperty("payment_reference", "PAY-001");
  });
});

describe("PATCH /api/payments/[id]", () => {
  it("initiates a draft payment", async () => {
    const request = new Request("http://localhost/api/payments/pay-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "initiate" }),
    });
    const response = await PATCH(request, { params: Promise.resolve({ id: "pay-1" }) });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data.status).toBe("initiated");
  });

  it("captures a payment", async () => {
    const request = new Request("http://localhost/api/payments/pay-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "capture", gateway_data: { transaction_id: "txn-123" } }),
    });
    const response = await PATCH(request, { params: Promise.resolve({ id: "pay-1" }) });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data.status).toBe("captured");
  });

  it("cancels a payment", async () => {
    const request = new Request("http://localhost/api/payments/pay-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "cancel", reason: "User request" }),
    });
    const response = await PATCH(request, { params: Promise.resolve({ id: "pay-1" }) });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data.status).toBe("cancelled");
  });
});

describe("DELETE /api/payments/[id]", () => {
  it("cancels a payment", async () => {
    const request = new Request("http://localhost/api/payments/pay-1", { method: "DELETE" });
    const response = await DELETE(request, { params: Promise.resolve({ id: "pay-1" }) });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
  });
});