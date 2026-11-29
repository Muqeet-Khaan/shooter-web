import type { Metadata } from "next";
import { readDb } from "@/lib/store";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop All Supplements",
  description:
    "Browse whey protein, creatine monohydrate, mass gainers, plant protein, and meal replacements in Pakistan with transparent PKR pricing.",
};

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    goal?: string;
    sort?: string;
  }>;
}) {
  const params = await searchParams;
  const db = await readDb();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#262B28] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
            FitFuel Pakistan Store
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Shop Sports Nutrition
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A5AAA6]">
            All prices are shown in PKR. Sample product specifications are clearly
            marked for demonstration and can be updated anytime in the Admin Dashboard.
          </p>
        </div>
      </div>

      <ShopCatalog
        initialProducts={db.products}
        categories={db.categories}
        initialQuery={params.q || ""}
        initialCategory={params.category || "all"}
        initialGoal={params.goal || "all"}
        initialSort={params.sort || "popular"}
      />
    </div>
  );
}
