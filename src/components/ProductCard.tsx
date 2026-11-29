"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/types";
import {
  formatPkr,
  getDiscountPercent,
  getEffectivePrice,
} from "@/lib/format";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const effectivePrice = getEffectivePrice(
    product.pricePkr,
    product.discountPricePkr
  );
  const discountPct = getDiscountPercent(
    product.pricePkr,
    product.discountPricePkr
  );
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 8;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#262B28] bg-[#171B19] transition duration-300 hover:-translate-y-0.5 hover:border-[#B7F532]/45">
      {/* Top Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[#0B0D0C]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0] || "/images/prod-whey.jpg"}
            alt={`${product.name} — ${product.brand}`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <span className="rounded-lg bg-[#B7F532] px-2.5 py-1 text-[11px] font-extrabold text-[#0B0D0C]">
              -{discountPct}%
            </span>
          )}
          {product.isBestSeller && (
            <span className="rounded-lg border border-white/15 bg-[#0B0D0C]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border transition ${
            wishlisted
              ? "border-[#B7F532] bg-[#B7F532] text-[#0B0D0C]"
              : "border-[#262B28] bg-[#0B0D0C]/80 text-white hover:border-[#B7F532]/60"
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A5AAA6]">
            {product.brand}
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-white">
            <Star className="h-3.5 w-3.5 fill-[#B7F532] text-[#B7F532]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 font-display text-sm font-bold text-white transition group-hover:text-[#B7F532] sm:text-base"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-xs text-[#A5AAA6]">
          {product.shortDescription}
        </p>

        {/* Stock & Variant hint */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <span
            className={`font-medium ${
              outOfStock
                ? "text-red-400"
                : lowStock
                  ? "text-amber-300"
                  : "text-emerald-400"
            }`}
          >
            {outOfStock
              ? "Out of Stock"
              : lowStock
                ? `Low Stock (${product.stock} left)`
                : "In Stock"}
          </span>
          {product.variants[0]?.size && (
            <span className="text-[#A5AAA6]">{product.variants[0].size}</span>
          )}
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="font-display text-lg font-extrabold text-white">
              {formatPkr(effectivePrice)}
            </span>
            {discountPct > 0 && (
              <span className="text-xs text-[#A5AAA6] line-through">
                {formatPkr(product.pricePkr)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addToCart(product, product.variants[0], 1, true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7F532] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#0B0D0C] transition hover:bg-[#c8f95b] disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
