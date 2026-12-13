import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, phone, address, city, district, note, items } = body ?? {};
    if (!customerName || !phone || !address || !city || !district || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Please fill name, phone, address, city and district." }, { status: 400 });
    }
    const { db } = await import("@/lib/db");
    const order = await db.$transaction(async (tx: any) => {
      let subtotal = 0;
      const lines: any[] = [];
      for (const item of items) {
        const variant = await tx.productVariant.findFirst({
          where: { size: item.size, isActive: true, product: { slug: item.slug, status: "active" } },
          include: { product: { include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } } } },
        });
        if (!variant) throw new Error("Jacket not found. Please refresh and try again.");
        if (variant.stockQuantity < item.quantity) throw new Error(`Only ${variant.stockQuantity} left in size ${item.size}.`);
        const lineTotal = variant.priceLkr * item.quantity;
        subtotal += lineTotal;
        lines.push({ variant, quantity: item.quantity, lineTotal });
      }
      const deliveryFeeLkr = 400;
      const created = await tx.order.create({
        data: {
          orderNumber: `JJ-${Date.now().toString().slice(-8)}`,
          customerName, phoneWhatsapp: phone, addressLine: address, city, district,
          customerNote: note || null,
          subtotalLkr: subtotal, deliveryFeeLkr, totalLkr: subtotal + deliveryFeeLkr,
          paymentMethod: "cod", paymentStatus: "unpaid", orderStatus: "pending_confirmation",
          idempotencyKey: crypto.randomUUID(),
        },
      });
      for (const line of lines) {
        await tx.orderItem.create({
          data: {
            orderId: created.id, variantId: line.variant.id,
            productNameSnapshot: line.variant.product.name,
            colourSnapshot: line.variant.colour, sizeSnapshot: line.variant.size,
            skuSnapshot: line.variant.sku,
            imageUrlSnapshot: line.variant.product.images[0]?.url ?? null,
            unitPriceLkr: line.variant.priceLkr, quantity: line.quantity, lineTotalLkr: line.lineTotal,
          },
        });
        await tx.productVariant.update({ where: { id: line.variant.id }, data: { stockQuantity: { decrement: line.quantity } } });
        await tx.inventoryMovement.create({ data: { variantId: line.variant.id, orderId: created.id, changeQuantity: -line.quantity, reason: "order_reserved", note: created.orderNumber } });
      }
      await tx.orderStatusHistory.create({ data: { orderId: created.id, newStatus: "pending_confirmation", note: "Order placed on website" } });
      return created;
    });
    return NextResponse.json({ orderNumber: order.orderNumber, totalLkr: order.totalLkr });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Order failed. Please try WhatsApp." }, { status: 500 });
  }
}
