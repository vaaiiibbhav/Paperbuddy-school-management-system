import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth/session";
import { paymentEngineService } from "@/services/payment-engine/service";
import { allocatePaymentSchema, processRefundSchema } from "@/schemas/payment-engine/payment-requests";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"]);
  const { id } = await params;
  try {
    const payment = await paymentEngineService.getPaymentById(id);
    return NextResponse.json({ success: true, data: { payment } });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: error.message === "Payment not found" ? 404 : 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"]);
  const { id } = await params;

  try {
    const body = await request.json();
    const { action, ...rest } = body;

    let result;
    switch (action) {
      case "initiate":
        result = await paymentEngineService.initiatePayment(id);
        break;
      case "authorize":
        result = await paymentEngineService.authorizePayment(id, rest);
        break;
      case "capture":
        result = await paymentEngineService.capturePayment(id, rest);
        break;
      case "complete":
        result = await paymentEngineService.completePayment(id);
        break;
      case "cancel":
        result = await paymentEngineService.cancelPayment(id, rest.reason ?? "", rest.userId ?? "system");
        break;
      case "allocate":
        result = await paymentEngineService.allocatePayment(rest);
        break;
      case "refund":
        result = await paymentEngineService.processRefund(rest);
        break;
      case "approve_refund":
        result = await paymentEngineService.approveRefund(rest.refund_id ?? "", rest.userId ?? "system");
        break;
      case "process_refund":
        result = await paymentEngineService.processRefundExecution(rest.refund_id ?? "");
        break;
      case "create_receipt":
        result = await paymentEngineService.createReceipt(id, { ...rest, created_by: rest.userId ?? "system" });
        break;
      default:
        return NextResponse.json({ error: `Unknown action: ${action}` }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await requireRole(["SUPER_ADMIN", "SCHOOL_ADMIN", "ACCOUNTANT", "CASHIER"]);
  const { id } = await params;

  try {
    await paymentEngineService.cancelPayment(id, "Deleted by user", "system");
    return NextResponse.json({ success: true, message: "Payment cancelled successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}