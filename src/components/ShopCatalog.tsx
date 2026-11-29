"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Category, Product } from "@/types";
import { FITNESS_GOALS, getEffectivePrice } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

interface ShopCatalogProps {
  initialProducts: Product[];
  categories: Category[];
  initialQuery?: string;
  initialCategory?: string;
  initialGoal?: string;
  initialSort?: string;
}

export function ShopCatalog({
  initialProducts,
  categories,
  initialQuery = "",
  initialCategory = "all",
  initialGoal = "all",
  initialSort = "popular",
}: ShopCatalogProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [goal, setGoal] = useState(initialGoal);
  const [priceRange, setPriceRange] = useState("all");
  const [sort, setSort] = useState(initialSort);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = initialProducts.filter((p) => {
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q)
        )
      ) {
        return false;
      }

      if (category !== "all" && p.categorySlug !== category) return false;
      if (goal !== "all" && !p.goals.includes(goal as never)) return false;

      const price = getEffectivePrice(p.pricePkr, p.discountPricePkr);
      if (priceRange === "under-6000" && price >= 6000) return false;
      if (priceRange === "6000-12000" && (price < 6000 || price > 12000)) {
        return false;
      }
      if (priceRange === "above-12000" && price <= 12000) return false;

      return true;
    });

    const sorted = [...list];
    if (sort === "price-asc") {
      sorted.sort(
        (a, b) =>
          getEffectivePrice(a.pricePkr, a.discountPricePkr) -
          getEffectivePrice(b.pricePkr, b.discountPricePkr)
      );
    } else if (sort === "price-desc") {
      sorted.sort(
        (a, b) =>
          getEffectivePrice(b.pricePkr, b.discountPricePkr) -
          getEffectivePrice(a.pricePkr, a.discountPricePkr)
      );
    } else if (sort === "newest") {
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } else {
      sorted.sort((a, b) => b.popularityScore - a.popularityScore);
    }

    return sorted;
  }, [initialProducts, query, category, goal, priceRange, sort]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setGoal("all");
    setPriceRange("all");
    setSort("popular");
  };

  const hasActiveFilters =
    query !== "" ||
    category !== "all" ||
    goal !== "all" ||
    priceRange !== "all";

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="mb-8 rounded-2xl border border-[#262B28] bg-[#171B19] p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          {/* Search */}
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A5AAA6]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search protein, creatine, gainers..."
              className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
            />
          </div>

          {/* Category */}
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white focus:border-[#B7F532] focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Fitness Goal */}
          <select
            aria-label="Filter by fitness goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white focus:border-[#B7F532] focus:outline-none"
          >
            <option value="all">All Fitness Goals</option>
            {FITNESS_GOALS.map((g) => (
              <option key={g.slug} value={g.slug}>
                {g.title}
              </option>
            ))}
          </select>

          {/* Price Range */}
          <select
            aria-label="Filter by price range"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white focus:border-[#B7F532] focus:outline-none"
          >
            <option value="all">Any Price (PKR)</option>
            <option value="under-6000">Under PKR 6,000</option>
            <option value="6000-12000">PKR 6,000 – 12,000</option>
            <option value="above-12000">Above PKR 12,000</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#262B28] pt-3.5">
          <div className="flex items-center gap-2 text-xs text-[#A5AAA6]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#B7F532]" />
            <span>
              Showing <strong className="text-white">{filteredProducts.length}</strong>{" "}
              product{filteredProducts.length === 1 ? "" : "s"}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-2 inline-flex items-center gap-1 rounded-lg border border-[#262B28] bg-[#0B0D0C] px-2.5 py-1 text-[11px] font-semibold text-[#B7F532] hover:border-[#B7F532]/50"
              >
                <X className="h-3 w-3" /> Reset Filters
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="shop-sort" className="text-xs text-[#A5AAA6]">
              Sort by:
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-[#262B28] bg-[#0B0D0C] px-3 py-1.5 text-xs font-medium text-white focus:border-[#B7F532] focus:outline-none"
            >
              <option value="popular">Popularity</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid: 2 cols mobile, 3 cols md, 4 cols xl */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-12 text-center">
          <p className="font-display text-lg font-bold text-white">
            No supplements matched your filters
          </p>
          <p className="mt-2 text-sm text-[#A5AAA6]">
            Try clearing your search or selecting another category or PKR price bracket.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-xl bg-[#B7F532] px-5 py-2.5 text-sm font-bold text-[#0B0D0C]"
          >
            Show All Supplements
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
