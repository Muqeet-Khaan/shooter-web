import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload } from "@/lib/auth";
import { generateId, mutateDb, readDb } from "@/lib/store";

export async function GET() {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const db = await readDb();
  return NextResponse.json({ coupons: db.coupons });
}

const CouponCreateSchema = z.object({
  code: z.string().min(3).max(24),
  type: z.enum(["percent", "fixed"]),
  value: z.number().int().positive(),
  minOrderPkr: z.number().int().min(0).default(0),
  description: z.string().default(""),
});

export async function POST(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = CouponCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid coupon details" }, { status: 400 });
  }

  const code = parsed.data.code.trim().toUpperCase();
  const created = await mutateDb((db) => {
    if (db.coupons.some((c) => c.code === code)) return null;
    const coupon = {
      id: generateId("coup"),
      code,
      type: parsed.data.type,
      value: parsed.data.value,
      minOrderPkr: parsed.data.minOrderPkr,
      active: true,
      description:
        parsed.data.description.trim() ||
        (parsed.data.type === "percent"
          ? `${parsed.data.value}% discount`
          : `PKR ${parsed.data.value} off`),
      usageCount: 0,
    };
    db.coupons.unshift(coupon);
    return coupon;
  });

  if (!created) {
    return NextResponse.json(
      { error: "Coupon code already exists." },
      { status: 409 }
    );
  }
  return NextResponse.json({ coupon: created }, { status: 201 });
}

export async function PATCH(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const { id, active } = await request.json();
  const updated = await mutateDb((db) => {
    const c = db.coupons.find((cp) => cp.id === id);
    if (!c) return null;
    c.active = Boolean(active);
    return c;
  });
  return NextResponse.json({ coupon: updated });
}

export async function DELETE(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  await mutateDb((db) => {
    db.coupons = db.coupons.filter((c) => c.id !== id);
  });
  return NextResponse.json({ ok: true });
}
