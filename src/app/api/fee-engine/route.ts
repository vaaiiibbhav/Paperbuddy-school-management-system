import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { errorResponse, successResponse } from "@/lib/api/response";
import { handleApiError } from "@/lib/api/handle-api-error";
import { feeEngineService } from "@/services/fee-engine/service";

export async function GET(request: NextRequest, { params }: { params: Promise<{ module: string }> }) {
  try {
    await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"]);
    const { module } = await params;
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") ?? "1", 10);
    const pageSize = parseInt(searchParams.get("pageSize") ?? "25", 10);
    const search = searchParams.get("search") ?? undefined;
    const status = searchParams.get("status") ?? undefined;
    const sortBy = searchParams.get("sortBy") ?? undefined;
    const sortOrder = (searchParams.get("sortOrder") ?? "asc") as "asc" | "desc";

    let result;

    switch (module) {
      case "categories":
        result = await feeEngineService.listCategories({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "structures":
        result = await feeEngineService.listStructures({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "plans":
        result = await feeEngineService.listPlans({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "rules":
        result = await feeEngineService.listRules({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "discounts":
        result = await feeEngineService.listDiscounts({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "scholarships":
        result = await feeEngineService.listScholarships({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "concessions":
        result = await feeEngineService.listConcessions({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "tax-rules":
        result = await feeEngineService.listTaxRules({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      case "assignments":
        result = await feeEngineService.listAssignments({ page, pageSize, search, status, sortBy, sortOrder });
        break;
      default:
        return errorResponse("Unknown module.", 400);
    }

    return successResponse(result);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ module: string }> }) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT"]);
    const { module } = await params;
    const body = await request.json();

    switch (module) {
      case "categories": {
        const result = await feeEngineService.createCategory(body);
        return successResponse(result, { status: 201 });
      }
      case "structures": {
        const result = await feeEngineService.createStructure(body, session.user.id);
        return successResponse(result, { status: 201 });
      }
      case "plans": {
        const result = await feeEngineService.createPlan(body);
        return successResponse(result, { status: 201 });
      }
      case "rules": {
        const result = await feeEngineService.createRule(body);
        return successResponse(result, { status: 201 });
      }
      case "discounts": {
        const result = await feeEngineService.createDiscount(body);
        return successResponse(result, { status: 201 });
      }
      case "scholarships": {
        const result = await feeEngineService.createScholarship(body);
        return successResponse(result, { status: 201 });
      }
      case "concessions": {
        const result = await feeEngineService.createConcession(body);
        return successResponse(result, { status: 201 });
      }
      case "tax-rules": {
        const result = await feeEngineService.createTaxRule(body);
        return successResponse(result, { status: 201 });
      }
      case "assignments": {
        const result = await feeEngineService.createAssignment(body);
        return successResponse(result, { status: 201 });
      }
      default:
        return errorResponse("Unknown module.", 400);
    }
  } catch (error) {
    return handleApiError(error);
  }
}