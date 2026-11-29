import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload, hashPassword, sanitizeUser } from "@/lib/auth";
import { generateId, mutateDb, readDb } from "@/lib/store";

export async function GET() {
  const session = await getSessionPayload();
  if (!session) {
    return NextResponse.json({ user: null, addresses: [], orders: [] });
  }

  const db = await readDb();
  const user = db.users.find((u) => u.id === session.sub);
  if (!user) {
    return NextResponse.json({ user: null, addresses: [], orders: [] });
  }

  const addresses = db.addresses.filter((a) => a.userId === user.id);
  const orders = db.orders
    .filter(
      (o) =>
        o.userId === user.id ||
        o.email.toLowerCase() === user.email.toLowerCase()
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return NextResponse.json({
    user: sanitizeUser(user),
    addresses,
    orders,
  });
}

const UpdateAccountSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("update_profile"),
    fullName: z.string().min(2),
    phone: z.string().min(7),
  }),
  z.object({
    action: z.literal("change_password"),
    newPassword: z.string().min(6),
  }),
  z.object({
    action: z.literal("add_address"),
    label: z.string().min(1),
    fullName: z.string().min(2),
    phone: z.string().min(7),
    city: z.string().min(2),
    address: z.string().min(5),
    postalCode: z.string().optional(),
  }),
  z.object({
    action: z.literal("delete_address"),
    addressId: z.string().min(1),
  }),
  z.object({
    action: z.literal("sync_wishlist"),
    productIds: z.array(z.string()),
  }),
]);

export async function PATCH(request: Request) {
  const session = await getSessionPayload();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = UpdateAccountSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const newHash =
      data.action === "change_password"
        ? await hashPassword(data.newPassword)
        : null;

    const updated = await mutateDb((db) => {
      const user = db.users.find((u) => u.id === session.sub);
      if (!user) return null;

      if (data.action === "update_profile") {
        user.fullName = data.fullName.trim();
        user.phone = data.phone.trim();
      } else if (data.action === "change_password" && newHash) {
        user.passwordHash = newHash;
      } else if (data.action === "add_address") {
        const hasAny = db.addresses.some((a) => a.userId === user.id);
        db.addresses.push({
          id: generateId("addr"),
          userId: user.id,
          label: data.label.trim(),
          fullName: data.fullName.trim(),
          phone: data.phone.trim(),
          city: data.city.trim(),
          address: data.address.trim(),
          postalCode: data.postalCode?.trim() || "",
          isDefault: !hasAny,
        });
      } else if (data.action === "delete_address") {
        const addressIdToRemove = data.addressId;
        db.addresses = db.addresses.filter(
          (a) => !(a.id === addressIdToRemove && a.userId === user.id)
        );
      } else if (data.action === "sync_wishlist") {
        user.wishlistProductIds = Array.from(new Set(data.productIds));
      }

      return {
        user: sanitizeUser(user),
        addresses: db.addresses.filter((a) => a.userId === user.id),
      };
    });

    if (!updated) {
      return NextResponse.json({ error: "Account not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "Unable to update account." },
      { status: 500 }
    );
  }
}
