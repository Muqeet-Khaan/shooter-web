import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionPayload } from "@/lib/auth";
import { generateId, mutateDb, readDb } from "@/lib/store";
import { CategorySlug } from "@/types";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ categories: db.categories });
}

const CategorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(4),
  image: z.string().default("/images/prod-whey.jpg"),
});

export async function POST(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = CategorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid category data" }, { status: 400 });
  }

  const created = await mutateDb((db) => {
    const cat = {
      id: generateId("cat"),
      name: parsed.data.name.trim(),
      slug: parsed.data.slug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-") as CategorySlug,
      description: parsed.data.description.trim(),
      image: parsed.data.image,
    };
    db.categories.push(cat);
    return cat;
  });

  return NextResponse.json({ category: created }, { status: 201 });
}

export async function DELETE(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Category id required" }, { status: 400 });
  }

  await mutateDb((db) => {
    db.categories = db.categories.filter((c) => c.id !== id);
  });

  return NextResponse.json({ ok: true });
}
