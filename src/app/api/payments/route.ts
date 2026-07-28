import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { paymentEngineService } from "@/services/payment-engine/service";
import { createPaymentRequestSchema, paymentFilterSchema } from "@/schemas/payment-engine/payment-requests";

export async function GET(request: NextRequest) {
  await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"]);

  const { searchParams } = new URL(request.url);
  const query = {
    page: searchParams.get("page"),
    pageSize: searchParams.get("pageSize"),
    search: searchParams.get("search"),
    status: searchParams.get("status"),
    student_id: searchParams.get("student_id"),
    invoice_id: searchParams.get("invoice_id"),
    payment_method_id: searchParams.get("payment_method_id"),
    channel: searchParams.get("channel"),
    date_from: searchParams.get("date_from"),
    date_to: searchParams.get("date_to"),
    sortBy: searchParams.get("sortBy"),
    sortOrder: searchParams.get("sortOrder"),
  };

  const filter = paymentFilterSchema.parse(query);

  try {
    const result = await paymentEngineService.getPayments(filter as any);
    return NextResponse.json({ success: true, data: result.data, pagination: result.pagination });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"]);

  try {
    const body = await request.json();
    const validated = createPaymentRequestSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: validated.error.issues.map((i) => i.message).join(", ") }, { status: 400 });
    }

    const result = await paymentEngineService.createPaymentRequest(body);
    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}