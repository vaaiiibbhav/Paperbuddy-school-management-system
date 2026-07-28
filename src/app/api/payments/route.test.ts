import { describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/payments/route";

vi.mock("@/lib/auth/session", () => ({
  requireRole: vi.fn().mockResolvedValue({ user: { id: "user-1", role: "ACCOUNTANT" } }),
}));

vi.mock("@/services/payment-engine/service", () => {
  return {
    paymentEngineService: {
      createPaymentRequest: vi.fn().mockResolvedValue({
        payment: { id: "pay-1", payment_reference: "PAY-TEST", status: "draft", amount: 5000 },
        isNew: true,
      }),
      getPayments: vi.fn().mockResolvedValue({
        data: [
          { id: "pay-1", payment_reference: "PAY-001", student_id: "s1", amount: 5000, status: "captured", payment_date: "2026-07-28" },
          { id: "pay-2", payment_reference: "PAY-002", student_id: "s2", amount: 3000, status: "completed", payment_date: "2026-07-27" },
        ],
        pagination: { page: 1, pageSize: 25, totalRecords: 2, totalPages: 1 },
      }),
    },
  };
});

describe("GET /api/payments", () => {
  it("returns paginated payment list", async () => {
    const request = new Request("http://localhost/api/payments?page=1&pageSize=25");
    const response = await GET(request);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data).toHaveLength(2);
  });
});

describe("POST /api/payments", () => {
  it("creates a new payment request", async () => {
    const request = new Request("http://localhost/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id: "student-1",
        amount: 5000,
        payment_method_id: "method-1",
        channel: "finance_office",
      }),
    });
    const response = await POST(request);
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data).toHaveProperty("payment");
  });

  it("returns 400 for invalid input", async () => {
    const request = new Request("http://localhost/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_id: "invalid" }),
    });
    const response = await POST(request);
    expect(response.status).toBe(400);
  });
});