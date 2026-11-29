"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/types";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlistIds } = useStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .finally(() => setLoading(false));
  }, []);

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          Saved Supplements
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
          Your Wishlist ({savedProducts.length})
        </h1>
      </div>

      {loading ? (
        <p className="text-sm text-[#A5AAA6]">Loading wishlist...</p>
      ) : savedProducts.length === 0 ? (
        <div className="rounded-3xl border border-[#262B28] bg-[#171B19] p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#262B28] bg-[#0B0D0C]">
            <Heart className="h-7 w-7 text-[#A5AAA6]" />
          </div>
          <h2 className="font-display text-xl font-bold text-white">
            No saved supplements yet
          </h2>
          <p className="mt-2 text-sm text-[#A5AAA6]">
            Tap the heart icon on any product card to save it here for later.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3 text-sm font-extrabold text-[#0B0D0C]"
          >
            Explore Supplements <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
