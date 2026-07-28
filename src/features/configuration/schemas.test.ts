import { describe, expect, it } from "vitest";

import { configurationModules, getDefaultValues } from "./schemas";

describe("configuration module schemas", () => {
  it("defines every Configuration Engine frontend module", () => {
    expect(Object.keys(configurationModules)).toEqual([
      "institution",
      "academic-years",
      "financial-years",
      "campuses",
      "classes",
      "fee-categories",
      "fee-components",
      "billing-schedules",
      "concession-types",
      "scholarship-types",
      "tax-configuration",
    ]);
  });

  it("keeps every module connected to an API path, schema and visible columns", () => {
    for (const definition of Object.values(configurationModules)) {
      expect(definition.apiPath).toMatch(/^\/api\/configuration\//);
      expect(definition.fields.length).toBeGreaterThan(0);
      expect(definition.listColumns.length).toBeGreaterThan(0);
      expect(definition.schema.safeParse(getDefaultValues(definition)).success).toBe(false);
    }
  });

  it("validates institution settings from the Financial Domain Bible fields", () => {
    const result = configurationModules.institution.schema.safeParse({
      schoolName: "Smart Public School",
      schoolCode: "SPS",
      logoUrl: "https://example.com/logo.png",
      address: "1 Finance Road",
      city: "Pune",
      state: "Maharashtra",
      country: "India",
      postalCode: "411001",
      contactNumber: "+91 9876543210",
      email: "admin@example.com",
      website: "https://example.com",
      currencyCode: "INR",
      currencySymbol: "₹",
      timezone: "Asia/Kolkata",
      status: "active",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid tax percentages", () => {
    const result = configurationModules["tax-configuration"].schema.safeParse({
      name: "GST",
      code: "GST",
      rate: 150,
      effectiveFrom: "2026-04-01",
      effectiveUntil: "",
      status: "active",
    });

    expect(result.success).toBe(false);
  });
});
