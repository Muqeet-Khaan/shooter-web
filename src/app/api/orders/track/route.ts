import { NextResponse } from "next/server";
import { getSessionPayload } from "@/lib/auth";
import { readDb } from "@/lib/store";

function normalizePhone(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  return digits.slice(-10);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderNumber = (searchParams.get("orderNumber") || "").trim().toUpperCase();
  const phone = (searchParams.get("phone") || "").trim();

  if (!orderNumber) {
    return NextResponse.json(
      { error: "Please provide an order number." },
      { status: 400 }
    );
  }

  const db = await readDb();
  const order = db.orders.find(
    (o) => o.orderNumber.toUpperCase() === orderNumber
  );

  if (!order) {
    return NextResponse.json(
      { error: "No order found with that order number." },
      { status: 404 }
    );
  }

  const session = await getSessionPayload();
  const isOwner =
    session &&
    (session.role === "admin" ||
      order.userId === session.sub ||
      order.email.toLowerCase() === session.email.toLowerCase());

  if (!isOwner) {
    if (!phone) {
      return NextResponse.json(
        { error: "Please enter the phone number used on this order." },
        { status: 400 }
      );
    }
    if (normalizePhone(order.phone) !== normalizePhone(phone)) {
      return NextResponse.json(
        { error: "Order number and phone number do not match." },
        { status: 403 }
      );
    }
  }

  return NextResponse.json({ order });
}
