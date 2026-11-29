import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload } from "@/lib/auth";
import { mutateDb } from "@/lib/store";
import { OrderStatus } from "@/types";

const OrderStatusSchema = z.object({
  status: z.enum([
    "Order Placed",
    "Confirmed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
  ]),
  note: z.string().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json();
  const parsed = OrderStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const order = db.orders.find((o) => o.id === id || o.orderNumber === id);
    if (!order) return null;
    const now = new Date().toISOString();
    order.status = parsed.data.status as OrderStatus;
    order.updatedAt = now;
    order.statusHistory.push({
      status: order.status,
      note:
        parsed.data.note?.trim() ||
        `Status updated to ${order.status} by administrator.`,
      timestamp: now,
    });
    return order;
  });

  if (!updated) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order: updated });
}
