import { NextResponse } from "next/server";
import { z } from "zod";
import { formatPkr } from "@/lib/format";
import { readDb } from "@/lib/store";

const ValidateSchema = z.object({
  code: z.string().min(1),
  subtotalPkr: z.number().min(0),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = ValidateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid coupon code." },
      { status: 400 }
    );
  }

  const db = await readDb();
  const coupon = db.coupons.find(
    (c) =>
      c.code.toUpperCase() === parsed.data.code.trim().toUpperCase() &&
      c.active
  );

  if (!coupon) {
    return NextResponse.json(
      { error: "Coupon code is invalid or inactive." },
      { status: 404 }
    );
  }

  if (parsed.data.subtotalPkr < coupon.minOrderPkr) {
    return NextResponse.json(
      {
        error: `Minimum order of ${formatPkr(coupon.minOrderPkr)} required for ${coupon.code}.`,
      },
      { status: 400 }
    );
  }

  const discountPkr =
    coupon.type === "percent"
      ? Math.round((parsed.data.subtotalPkr * coupon.value) / 100)
      : Math.min(coupon.value, parsed.data.subtotalPkr);

  return NextResponse.json({
    coupon: {
      code: coupon.code,
      description: coupon.description,
      discountPkr,
    },
  });
}
