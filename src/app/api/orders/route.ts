import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload } from "@/lib/auth";
import { getEffectivePrice } from "@/lib/format";
import { generateId, generateOrderNumber, mutateDb, readDb } from "@/lib/store";
import { Order, OrderItem, PaymentMethod } from "@/types";

export async function GET() {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const db = await readDb();
  const orders = [...db.orders].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return NextResponse.json({ orders });
}

const CheckoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(7, "Valid Pakistani phone number is required"),
  email: z.string().email("Valid email address is required"),
  city: z.string().min(2, "City is required"),
  address: z.string().min(6, "Complete delivery address is required"),
  postalCode: z.string().optional().default(""),
  deliveryInstructions: z.string().optional().default(""),
  paymentMethod: z.enum(["cod", "bank_transfer", "easypaisa", "jazzcash"]),
  paymentReference: z.string().optional().default(""),
  couponCode: z.string().optional().nullable(),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        variantId: z.string().optional(),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "Your cart is empty"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CheckoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid checkout fields" },
        { status: 400 }
      );
    }

    const session = await getSessionPayload();
    const d = parsed.data;

    const result = await mutateDb((db) => {
      const orderId = generateId("ord");
      let orderNumber = generateOrderNumber();
      while (db.orders.some((o) => o.orderNumber === orderNumber)) {
        orderNumber = generateOrderNumber();
      }

      const orderItems: OrderItem[] = [];
      let subtotalPkr = 0;

      for (const reqItem of d.items) {
        const product = db.products.find((p) => p.id === reqItem.productId);
        if (!product) {
          return { error: "One of the selected products no longer exists.", status: 400 as const };
        }
        const variant = reqItem.variantId
          ? product.variants.find((v) => v.id === reqItem.variantId)
          : product.variants[0];

        const availableStock = variant ? variant.stock : product.stock;
        if (availableStock < reqItem.quantity) {
          return {
            error: `Insufficient stock for ${product.name}. Available: ${availableStock}.`,
            status: 400 as const,
          };
        }

        const unitPrice = variant
          ? getEffectivePrice(variant.pricePkr, variant.discountPricePkr)
          : getEffectivePrice(product.pricePkr, product.discountPricePkr);

        const lineTotal = unitPrice * reqItem.quantity;
        subtotalPkr += lineTotal;

        orderItems.push({
          id: generateId("oi"),
          orderId,
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          productImage: product.images[0] || "/images/prod-whey.jpg",
          variantId: variant?.id || null,
          size: variant?.size || "",
          flavour: variant?.flavour || "",
          unitPricePkr: unitPrice,
          quantity: reqItem.quantity,
          lineTotalPkr: lineTotal,
        });
      }

      // Coupon validation
      let discountPkr = 0;
      let appliedCode: string | null = null;
      if (d.couponCode && d.couponCode.trim()) {
        const coupon = db.coupons.find(
          (c) =>
            c.code.toUpperCase() === d.couponCode!.trim().toUpperCase() &&
            c.active
        );
        if (coupon && subtotalPkr >= coupon.minOrderPkr) {
          appliedCode = coupon.code;
          discountPkr =
            coupon.type === "percent"
              ? Math.round((subtotalPkr * coupon.value) / 100)
              : Math.min(coupon.value, subtotalPkr);
          coupon.usageCount += 1;
        }
      }

      const afterDiscount = Math.max(0, subtotalPkr - discountPkr);
      const shippingPkr =
        afterDiscount >= db.settings.freeShippingThresholdPkr
          ? 0
          : db.settings.shippingFlatPkr;
      const totalPkr = afterDiscount + shippingPkr;

      // Deduct stock after validation passes
      for (const item of orderItems) {
        const product = db.products.find((p) => p.id === item.productId);
        if (product) {
          product.stock = Math.max(0, product.stock - item.quantity);
          if (item.variantId) {
            const v = product.variants.find((vr) => vr.id === item.variantId);
            if (v) v.stock = Math.max(0, v.stock - item.quantity);
          }
        }
      }

      const now = new Date().toISOString();
      const paymentStatus =
        d.paymentMethod === "cod" ? "cod_due" : "awaiting_verification";

      const paymentNoteMap: Record<PaymentMethod, string> = {
        cod: "Order placed via Cash on Delivery.",
        bank_transfer: d.paymentReference
          ? `Order placed via Bank Transfer (Ref: ${d.paymentReference}). Pending manual verification.`
          : "Order placed via Bank Transfer. Awaiting transfer receipt verification.",
        easypaisa: d.paymentReference
          ? `Order placed via Easypaisa (Ref: ${d.paymentReference}). Pending manual verification.`
          : "Order placed via Easypaisa. Awaiting transaction verification.",
        jazzcash: d.paymentReference
          ? `Order placed via JazzCash (Ref: ${d.paymentReference}). Pending manual verification.`
          : "Order placed via JazzCash. Awaiting transaction verification.",
      };

      const order: Order = {
        id: orderId,
        orderNumber,
        userId: session?.sub || null,
        fullName: d.fullName.trim(),
        phone: d.phone.trim(),
        email: d.email.trim(),
        city: d.city.trim(),
        address: d.address.trim(),
        postalCode: d.postalCode?.trim() || "",
        deliveryInstructions: d.deliveryInstructions?.trim() || "",
        paymentMethod: d.paymentMethod,
        paymentReference: d.paymentReference?.trim() || "",
        paymentStatus,
        status: "Order Placed",
        subtotalPkr,
        shippingPkr,
        discountPkr,
        couponCode: appliedCode,
        totalPkr,
        items: orderItems,
        statusHistory: [
          {
            status: "Order Placed",
            note: paymentNoteMap[d.paymentMethod],
            timestamp: now,
          },
        ],
        createdAt: now,
        updatedAt: now,
      };

      db.orders.unshift(order);
      return { order, status: 201 as const };
    });

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ order: result.order }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to place order right now." },
      { status: 500 }
    );
  }
}
