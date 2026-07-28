import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { validateRequest } from "@/lib/api/validate-request";
import { errorResponse, successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/handle-api-error";
import { feeEngineService } from "@/services/fee-engine/service";

export async function GET(request: NextRequest, { params }: { params: Promise<{ module: string; id: string }> }) {
  try {
    await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"]);
    const { module, id } = await params;

    switch (module) {
      case "categories": {
        const result = await feeEngineService.getCategory(id);
        if (!result) return errorResponse("Category not found.", 404);
        return successResponse(result);
      }
      case "structures": {
        const result = await feeEngineService.getStructure(id);
        if (!result) return errorResponse("Structure not found.", 404);
        return successResponse(result);
      }
      case "plans": {
        const result = await feeEngineService.getPlan(id);
        if (!result) return errorResponse("Plan not found.", 404);
        return successResponse(result);
      }
      case "rules": {
        const result = await feeEngineService.getRule(id);
        if (!result) return errorResponse("Rule not found.", 404);
        return successResponse(result);
      }
      case "assignments": {
        const result = await feeEngineService.getAssignment(id);
        if (!result) return errorResponse("Assignment not found.", 404);
        return successResponse(result);
      }
      default:
        return errorResponse("Unknown module.", 400);
    }
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ module: string; id: string }> }) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT"]);
    const { module, id } = await params;
    const body = await request.json();

    switch (module) {
      case "categories": {
        await feeEngineService.updateCategory(id, body, session.user.id);
        return successResponse({ id });
      }
      case "structures": {
        await feeEngineService.updateStructure(id, body, session.user.id);
        return successResponse({ id });
      }
      case "plans": {
        await feeEngineService.updatePlan(id, body);
        return successResponse({ id });
      }
      case "rules": {
        await feeEngineService.updateRule(id, body);
        return successResponse({ id });
      }
      case "discounts": {
        await feeEngineService.updateDiscount(id, body);
        return successResponse({ id });
      }
      case "scholarships": {
        await feeEngineService.updateScholarship(id, body);
        return successResponse({ id });
      }
      case "concessions": {
        await feeEngineService.updateConcession(id, body);
        return successResponse({ id });
      }
      case "tax-rules": {
        await feeEngineService.updateTaxRule(id, body);
        return successResponse({ id });
      }
      case "assignments": {
        await feeEngineService.updateAssignment(id, body, session.user.id);
        return successResponse({ id });
      }
      default:
        return errorResponse("Unknown module.", 400);
    }
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ module: string; id: string }> }) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN"]);
    const { module, id } = await params;

    switch (module) {
      case "categories": {
        await feeEngineService.deleteCategory(id, session.user.id);
        return successResponse({ id });
      }
      case "structures": {
        await feeEngineService.deleteStructure(id, session.user.id);
        return successResponse({ id });
      }
      case "plans": {
        await feeEngineService.deletePlan(id, session.user.id);
        return successResponse({ id });
      }
      case "rules": {
        await feeEngineService.deleteRule(id, session.user.id);
        return successResponse({ id });
      }
      case "discounts": {
        await feeEngineService.deleteDiscount(id, session.user.id);
        return successResponse({ id });
      }
      case "scholarships": {
        await feeEngineService.deleteScholarship(id, session.user.id);
        return successResponse({ id });
      }
      case "concessions": {
        await feeEngineService.deleteConcession(id, session.user.id);
        return successResponse({ id });
      }
      case "tax-rules": {
        await feeEngineService.deleteTaxRule(id, session.user.id);
        return successResponse({ id });
      }
      case "assignments": {
        await feeEngineService.deleteAssignment(id, session.user.id);
        return successResponse({ id });
      }
      default:
        return errorResponse("Unknown module.", 400);
    }
  } catch (error) {
    return handleApiError(error);
  }
}