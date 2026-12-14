import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";

const statuses = ["pending_confirmation", "confirmed", "packed", "shipped", "delivered", "cancelled", "returned"];

export async function PATCH(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not logged in." }, { status: 401 });
  const { id, status } = await request.json().catch(() => ({}));
  if (!id || !statuses.includes(status)) return NextResponse.json({ error: "Bad request." }, { status: 400 });
  const { db } = await import("@/lib/db");
  const now = new Date();
  const previous = await db.order.findUnique({ where: { id }, select: { orderStatus: true } });
  await db.$transaction(async (tx: any) => {
    const order = await tx.order.update({
      where: { id },
      data: {
        orderStatus: status,
        paymentStatus: status === "delivered" ? "paid" : undefined,
        confirmedAt: status === "confirmed" ? now : undefined,
        shippedAt: status === "shipped" ? now : undefined,
        deliveredAt: status === "delivered" ? now : undefined,
        cancelledAt: status === "cancelled" ? now : undefined,
      },
    });
    await tx.orderStatusHistory.create({ data: { orderId: order.id, oldStatus: previous?.orderStatus, newStatus: status, note: "Updated in admin" } });
  });
  return NextResponse.json({ ok: true, status });
}
