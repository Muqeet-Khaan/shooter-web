import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload } from "@/lib/auth";
import { getEffectivePrice } from "@/lib/format";
import { generateId, mutateDb, readDb } from "@/lib/store";
import { CategorySlug, FitnessGoalSlug, Product } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const category = searchParams.get("category") || "";
  const goal = searchParams.get("goal") || "";
  const minPrice = Number(searchParams.get("minPrice") || 0);
  const maxPrice = Number(searchParams.get("maxPrice") || 0);
  const sort = searchParams.get("sort") || "popular";

  const db = await readDb();
  let list = [...db.products];

  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.categorySlug.toLowerCase().includes(q)
    );
  }

  if (category && category !== "all") {
    list = list.filter((p) => p.categorySlug === category);
  }

  if (goal && goal !== "all") {
    list = list.filter((p) => p.goals.includes(goal as FitnessGoalSlug));
  }

  if (minPrice > 0) {
    list = list.filter(
      (p) => getEffectivePrice(p.pricePkr, p.discountPricePkr) >= minPrice
    );
  }

  if (maxPrice > 0) {
    list = list.filter(
      (p) => getEffectivePrice(p.pricePkr, p.discountPricePkr) <= maxPrice
    );
  }

  if (sort === "price-asc") {
    list.sort(
      (a, b) =>
        getEffectivePrice(a.pricePkr, a.discountPricePkr) -
        getEffectivePrice(b.pricePkr, b.discountPricePkr)
    );
  } else if (sort === "price-desc") {
    list.sort(
      (a, b) =>
        getEffectivePrice(b.pricePkr, b.discountPricePkr) -
        getEffectivePrice(a.pricePkr, a.discountPricePkr)
    );
  } else if (sort === "newest") {
    list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } else {
    list.sort((a, b) => b.popularityScore - a.popularityScore);
  }

  return NextResponse.json({ products: list, categories: db.categories });
}

const ProductCreateSchema = z.object({
  name: z.string().min(2),
  brand: z.string().min(2).default("FitFuel Pakistan"),
  categorySlug: z.string().min(2),
  pricePkr: z.number().int().positive(),
  discountPricePkr: z.number().int().positive().nullable().optional(),
  stock: z.number().int().min(0),
  shortDescription: z.string().min(5),
  description: z.string().min(10),
  goals: z.array(z.string()).default(["daily-protein"]),
  images: z.array(z.string()).min(1),
  isBestSeller: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  servingSize: z.string().default("1 Scoop (30g) — Sample Spec"),
  servingsCount: z.string().default("30 Servings"),
  recommendedUsage: z
    .string()
    .default("Mix 1 scoop with 250–300ml cold water daily."),
  ingredients: z
    .string()
    .default("Sample label placeholder — update verified ingredients."),
  keyBenefits: z.array(z.string()).default(["Supports daily nutrition goals"]),
  sizeLabel: z.string().default("1 kg"),
  flavourLabel: z.string().default("Rich Chocolate"),
});

export async function POST(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = ProductCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product data" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const baseSlug = d.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const created = await mutateDb((db) => {
      const cat = db.categories.find((c) => c.slug === d.categorySlug);
      const id = generateId("prod");
      const slug = db.products.some((p) => p.slug === baseSlug)
        ? `${baseSlug}-${Date.now().toString(36).slice(-4)}`
        : baseSlug;

      const product: Product = {
        id,
        slug,
        name: d.name.trim(),
        brand: d.brand.trim(),
        categoryId: cat?.id || "cat-other",
        categorySlug: (d.categorySlug as CategorySlug) || "other-supplements",
        pricePkr: d.pricePkr,
        discountPricePkr: d.discountPricePkr ?? null,
        stock: d.stock,
        rating: 5.0,
        reviewCount: 0,
        popularityScore: 75,
        isBestSeller: d.isBestSeller,
        isFeatured: d.isFeatured,
        goals: d.goals as FitnessGoalSlug[],
        images: d.images,
        shortDescription: d.shortDescription,
        description: d.description,
        keyBenefits: d.keyBenefits,
        ingredients: d.ingredients,
        nutritionSampleNote:
          "Sample demonstration values — update verified product label specs in Admin.",
        nutritionFacts: [
          { label: "Serving Size (Sample)", amount: d.servingSize },
          { label: "Servings Per Container", amount: d.servingsCount },
        ],
        servingSize: d.servingSize,
        servingsCount: d.servingsCount,
        recommendedUsage: d.recommendedUsage,
        targetAudience: ["Fitness enthusiasts in Pakistan"],
        variants: [
          {
            id: generateId("var"),
            productId: id,
            size: d.sizeLabel,
            flavour: d.flavourLabel,
            sku: `FF-${id.slice(-5).toUpperCase()}`,
            pricePkr: d.pricePkr,
            discountPricePkr: d.discountPricePkr ?? null,
            stock: d.stock,
          },
        ],
        isDemoData: true,
        createdAt: new Date().toISOString(),
      };

      db.products.unshift(product);
      return product;
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create product." },
      { status: 500 }
    );
  }
}
