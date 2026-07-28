import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  requireRole: vi.fn().mockResolvedValue({ user: { id: "user-1", role: "SUPER_ADMIN" } }),
}));

vi.mock("@/services/fee-engine/service", () => ({
  feeEngineService: {
    listCategories: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
    getCategory: vi.fn().mockResolvedValue(null),
    createCategory: vi.fn().mockResolvedValue({ id: "cat-1" }),
    updateCategory: vi.fn().mockResolvedValue(undefined),
    deleteCategory: vi.fn().mockResolvedValue(undefined),
    listStructures: vi.fn().mockResolvedValue({ data: [], pagination: { page: 1, pageSize: 25, totalRecords: 0, totalPages: 0 } }),
    getStructure: vi.fn().mockResolvedValue(null),
    createStructure: vi.fn().mockResolvedValue({ id: "struct-1" }),
    updateStructure: vi.fn().mockResolvedValue(undefined),
    deleteStructure: vi.fn().mockResolvedValue(undefined),
    evaluateRules: vi.fn().mockResolvedValue([]),
  },
}));

import { GET, POST } from "@/app/api/fee-engine/route";

describe("GET /api/fee-engine", () => {
  it("returns 400 for unknown module", async () => {
    const request = new Request("http://localhost/api/fee-engine/unknown");
    const response = await GET(request, { params: Promise.resolve({ module: "unknown" }) });
    expect(response.status).toBe(400);
  });

  it("returns paginated results for categories", async () => {
    const request = new Request("http://localhost/api/fee-engine/categories");
    const response = await GET(request, { params: Promise.resolve({ module: "categories" }) });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
  });
});

describe("POST /api/fee-engine", () => {
  it("creates a category", async () => {
    const request = new Request("http://localhost/api/fee-engine/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Tuition", code: "TUIT" }),
    });
    const response = await POST(request, { params: Promise.resolve({ module: "categories" }) });
    expect(response.status).toBe(201);
  });
});