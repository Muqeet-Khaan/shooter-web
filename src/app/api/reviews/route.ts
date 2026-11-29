import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload } from "@/lib/auth";
import { generateId, mutateDb, readDb } from "@/lib/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId");
  const includeAll = searchParams.get("all") === "1";

  const session = await getSessionPayload();
  const isAdmin = session?.role === "admin";
  const db = await readDb();

  let list = [...db.reviews];
  if (productId) {
    list = list.filter((r) => r.productId === productId);
  }
  if (!(includeAll && isAdmin)) {
    list = list.filter((r) => r.status === "approved");
  }

  return NextResponse.json({ reviews: list });
}

const ReviewSchema = z.object({
  productId: z.string().min(1),
  authorName: z.string().min(2),
  city: z.string().optional().default("Pakistan"),
  rating: z.number().int().min(1).max(5),
  title: z.string().min(3),
  comment: z.string().min(8),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = ReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please fill in all review fields." },
      { status: 400 }
    );
  }

  const session = await getSessionPayload();

  const created = await mutateDb((db) => {
    const product = db.products.find((p) => p.id === parsed.data.productId);
    if (!product) return null;

    const review = {
      id: generateId("rev"),
      productId: product.id,
      productName: product.name,
      userId: session?.sub || null,
      authorName: parsed.data.authorName.trim(),
      city: parsed.data.city?.trim() || "Pakistan",
      rating: parsed.data.rating,
      title: parsed.data.title.trim(),
      comment: parsed.data.comment.trim(),
      isDemoReview: false,
      verifiedPurchase: Boolean(session),
      status: "approved" as const,
      createdAt: new Date().toISOString(),
    };
    db.reviews.unshift(review);

    const approved = db.reviews.filter(
      (r) => r.productId === product.id && r.status === "approved"
    );
    product.reviewCount = approved.length;
    product.rating = Number(
      (
        approved.reduce((sum, r) => sum + r.rating, 0) /
        Math.max(1, approved.length)
      ).toFixed(1)
    );

    return review;
  });

  if (!created) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ review: created }, { status: 201 });
}

export async function PATCH(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const { id, status } = await request.json();
  if (!["approved", "pending", "hidden"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const rev = db.reviews.find((r) => r.id === id);
    if (!rev) return null;
    rev.status = status;
    return rev;
  });

  return NextResponse.json({ review: updated });
}
