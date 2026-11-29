import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/store";
import { CategorySlug, FitnessGoalSlug } from "@/types";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.id === id || p.slug === id);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  const reviews = db.reviews.filter(
    (r) => r.productId === product.id && r.status === "approved"
  );
  return NextResponse.json({ product, reviews });
}

const ProductPatchSchema = z.object({
  name: z.string().min(2).optional(),
  brand: z.string().min(2).optional(),
  categorySlug: z.string().optional(),
  pricePkr: z.number().int().positive().optional(),
  discountPricePkr: z.number().int().positive().nullable().optional(),
  stock: z.number().int().min(0).optional(),
  shortDescription: z.string().optional(),
  description: z.string().optional(),
  isBestSeller: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  goals: z.array(z.string()).optional(),
  images: z.array(z.string()).optional(),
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
  try {
    const body = await request.json();
    const parsed = ProductPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
    }

    const updated = await mutateDb((db) => {
      const product = db.products.find((p) => p.id === id || p.slug === id);
      if (!product) return null;

      const d = parsed.data;
      if (d.name !== undefined) product.name = d.name;
      if (d.brand !== undefined) product.brand = d.brand;
      if (d.categorySlug !== undefined) {
        product.categorySlug = d.categorySlug as CategorySlug;
        const cat = db.categories.find((c) => c.slug === d.categorySlug);
        if (cat) product.categoryId = cat.id;
      }
      if (d.pricePkr !== undefined) {
        product.pricePkr = d.pricePkr;
        if (product.variants[0]) product.variants[0].pricePkr = d.pricePkr;
      }
      if (d.discountPricePkr !== undefined) {
        product.discountPricePkr = d.discountPricePkr;
        if (product.variants[0]) {
          product.variants[0].discountPricePkr = d.discountPricePkr;
        }
      }
      if (d.stock !== undefined) {
        product.stock = d.stock;
        if (product.variants[0]) product.variants[0].stock = d.stock;
      }
      if (d.shortDescription !== undefined) {
        product.shortDescription = d.shortDescription;
      }
      if (d.description !== undefined) product.description = d.description;
      if (d.isBestSeller !== undefined) product.isBestSeller = d.isBestSeller;
      if (d.isFeatured !== undefined) product.isFeatured = d.isFeatured;
      if (d.goals !== undefined) product.goals = d.goals as FitnessGoalSlug[];
      if (d.images !== undefined && d.images.length > 0) {
        product.images = d.images;
      }
      return product;
    });

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ product: updated });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const { id } = await params;
  const removed = await mutateDb((db) => {
    const before = db.products.length;
    db.products = db.products.filter((p) => p.id !== id && p.slug !== id);
    return db.products.length < before;
  });

  if (!removed) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
