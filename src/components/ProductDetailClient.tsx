"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { Product, Review } from "@/types";
import {
  buildWhatsAppUrl,
  formatPkr,
  getDiscountPercent,
  getEffectivePrice,
} from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailClient({
  product,
  initialReviews,
  relatedProducts,
}: {
  product: Product;
  initialReviews: Review[];
  relatedProducts: Product[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, settings, showToast, user } =
    useStore();

  const [selectedImage, setSelectedImage] = useState(
    product.images[0] || "/images/prod-whey.jpg"
  );
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  // Review form state
  const [revName, setRevName] = useState(user?.fullName || "");
  const [revCity, setRevCity] = useState("Lahore");
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState("");
  const [revComment, setRevComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const selectedVariant = useMemo(
    () =>
      product.variants.find((v) => v.id === selectedVariantId) ||
      product.variants[0],
    [product.variants, selectedVariantId]
  );

  const basePrice = selectedVariant
    ? selectedVariant.pricePkr
    : product.pricePkr;
  const discountPrice = selectedVariant
    ? selectedVariant.discountPricePkr
    : product.discountPricePkr;
  const effectivePrice = getEffectivePrice(basePrice, discountPrice);
  const discountPct = getDiscountPercent(basePrice, discountPrice);
  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;
  const wishlisted = isWishlisted(product.id);

  const uniqueSizes = Array.from(new Set(product.variants.map((v) => v.size)));
  const uniqueFlavours = Array.from(
    new Set(product.variants.map((v) => v.flavour))
  );

  const handleSelectSize = (size: string) => {
    const match =
      product.variants.find(
        (v) => v.size === size && v.flavour === selectedVariant?.flavour
      ) || product.variants.find((v) => v.size === size);
    if (match) setSelectedVariantId(match.id);
  };

  const handleSelectFlavour = (flavour: string) => {
    const match =
      product.variants.find(
        (v) => v.flavour === flavour && v.size === selectedVariant?.size
      ) || product.variants.find((v) => v.flavour === flavour);
    if (match) setSelectedVariantId(match.id);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity, false);
    router.push("/checkout");
  };

  const whatsappInquiryUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Assalam-o-Alaikum FitFuel Pakistan! I want to inquire about: ${product.name} (${selectedVariant?.size || "Standard"}, ${selectedVariant?.flavour || "Classic"}) priced at ${formatPkr(effectivePrice)}.`
  );

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          authorName: revName,
          city: revCity,
          rating: revRating,
          title: revTitle,
          comment: revComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Unable to submit review", "error");
        return;
      }
      setReviews((prev) => [data.review, ...prev]);
      setRevTitle("");
      setRevComment("");
      showToast("Thank you! Your review has been posted.");
    } catch {
      showToast("Failed to submit review.", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#A5AAA6]">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-white">
          Shop
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${product.categorySlug}`}
          className="capitalize hover:text-white"
        >
          {product.categorySlug.replace(/-/g, " ")}
        </Link>
        <span>/</span>
        <span className="text-white">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#262B28] bg-[#171B19]">
            <img
              src={selectedImage}
              alt={`${product.name} — ${selectedVariant?.flavour || ""}`}
              className="aspect-square w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className={`h-20 w-20 overflow-hidden rounded-xl border transition ${
                    selectedImage === img
                      ? "border-[#B7F532]"
                      : "border-[#262B28] opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Buy Box */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#B7F532]/30 bg-[#B7F532]/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#B7F532]">
              {product.brand}
            </span>
            {product.isDemoData && (
              <span className="rounded-md border border-[#262B28] bg-[#171B19] px-2.5 py-1 text-[11px] font-medium text-[#A5AAA6]">
                Sample Demo Catalog Item
              </span>
            )}
          </div>

          <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-4xl">
            {product.name}
          </h1>

          {/* Rating & Stock */}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-[#B7F532] text-[#B7F532]" />
              <span className="font-bold text-white">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[#A5AAA6]">({reviews.length} reviews)</span>
            </div>
            <span className="text-[#262B28]">|</span>
            <span
              className={`font-semibold ${
                currentStock <= 0
                  ? "text-red-400"
                  : currentStock <= 8
                    ? "text-amber-300"
                    : "text-emerald-400"
              }`}
            >
              {currentStock <= 0
                ? "Out of Stock"
                : currentStock <= 8
                  ? `Low Stock — Only ${currentStock} left`
                  : `In Stock (${currentStock} available)`}
            </span>
          </div>

          {/* Price */}
          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-3xl font-extrabold text-white">
              {formatPkr(effectivePrice)}
            </span>
            {discountPct > 0 && (
              <>
                <span className="text-base text-[#A5AAA6] line-through">
                  {formatPkr(basePrice)}
                </span>
                <span className="rounded-lg bg-[#B7F532] px-2.5 py-1 text-xs font-extrabold text-[#0B0D0C]">
                  Save {discountPct}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#A5AAA6]">
            {product.shortDescription}
          </p>

          {/* Size Selection */}
          {uniqueSizes.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white">
                Select Size:{" "}
                <span className="text-[#B7F532]">{selectedVariant?.size}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {uniqueSizes.map((size) => {
                  const active = selectedVariant?.size === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => handleSelectSize(size)}
                      className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                        active
                          ? "border-[#B7F532] bg-[#B7F532]/15 text-[#B7F532]"
                          : "border-[#262B28] bg-[#171B19] text-white hover:border-[#A5AAA6]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Flavour Selection */}
          {uniqueFlavours.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white">
                Select Flavour:{" "}
                <span className="text-[#B7F532]">
                  {selectedVariant?.flavour}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {uniqueFlavours.map((flavour) => {
                  const active = selectedVariant?.flavour === flavour;
                  return (
                    <button
                      key={flavour}
                      type="button"
                      onClick={() => handleSelectFlavour(flavour)}
                      className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                        active
                          ? "border-[#B7F532] bg-[#B7F532]/15 text-[#B7F532]"
                          : "border-[#262B28] bg-[#171B19] text-white hover:border-[#A5AAA6]"
                      }`}
                    >
                      {flavour}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + CTAs */}
          <div className="mt-7 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-xl border border-[#262B28] bg-[#171B19]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-3 text-[#A5AAA6] hover:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-bold text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(Math.max(1, currentStock), q + 1))
                  }
                  aria-label="Increase quantity"
                  className="px-3.5 py-3 text-[#A5AAA6] hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={currentStock <= 0}
                onClick={() => addToCart(product, selectedVariant, quantity, true)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3.5 font-display text-sm font-extrabold uppercase tracking-wide text-[#0B0D0C] transition hover:bg-[#c8f95b] disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Toggle wishlist"
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition ${
                  wishlisted
                    ? "border-[#B7F532] bg-[#B7F532] text-[#0B0D0C]"
                    : "border-[#262B28] bg-[#171B19] text-white hover:border-[#B7F532]/50"
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={currentStock <= 0}
                onClick={handleBuyNow}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#B7F532]/50 bg-[#171B19] px-5 py-3 text-sm font-bold text-[#B7F532] transition hover:bg-[#B7F532]/10 disabled:opacity-50"
              >
                <Zap className="h-4 w-4" />
                Buy Now (Express Checkout)
              </button>

              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#262B28] bg-[#171B19] px-5 py-3 text-sm font-bold text-white transition hover:border-[#B7F532]/50"
              >
                <MessageCircle className="h-4 w-4 text-[#B7F532]" />
                WhatsApp Inquiry
              </a>
            </div>
          </div>

          {/* Delivery & Authenticity Card */}
          <div className="mt-6 space-y-2.5 rounded-2xl border border-[#262B28] bg-[#171B19] p-4 text-xs text-[#A5AAA6]">
            <p className="flex items-center gap-2 text-white">
              <Truck className="h-4 w-4 text-[#B7F532]" />
              <span>
                Nationwide Pakistan delivery ({formatPkr(settings.shippingFlatPkr)}{" "}
                flat rate, FREE above {formatPkr(settings.freeShippingThresholdPkr)})
              </span>
            </p>
            <p className="flex items-start gap-2">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F532]" />
              <span>{settings.authenticityPlaceholderNote}</span>
            </p>
          </div>
        </div>
      </div>

      {/* 10 Detailed Sections Below Main Product Info */}
      <div className="mt-16 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          {/* 1. Product Description */}
          <section className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
            <h2 className="font-display text-xl font-bold text-white">
              1. Product Description
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A5AAA6]">
              {product.description}
            </p>
          </section>

          {/* 2. Key Benefits */}
          <section className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
            <h2 className="font-display text-xl font-bold text-white">
              2. Key Benefits
            </h2>
            <ul className="mt-4 space-y-2.5">
              {product.keyBenefits.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-[#A5AAA6]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F532]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Ingredients */}
          <section className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
            <h2 className="font-display text-xl font-bold text-white">
              3. Ingredients
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A5AAA6]">
              {product.ingredients}
            </p>
          </section>

          {/* 7 & 8. Recommended Usage & Who Should Use */}
          <section className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
              <h2 className="font-display text-lg font-bold text-white">
                7. Recommended Usage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A5AAA6]">
                {product.recommendedUsage}
              </p>
            </div>
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
              <h2 className="font-display text-lg font-bold text-white">
                8. Who Should Use This Product?
              </h2>
              <ul className="mt-3 space-y-2">
                {product.targetAudience.map((t, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-[#A5AAA6]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F532]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Right Column: 4. Nutritional Info, 5. Serving Size, 6. Number of Servings */}
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-white">
                4. Nutritional Information
              </h2>
              <span className="rounded-md border border-amber-500/30 bg-amber-950/50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-300">
                Sample Data
              </span>
            </div>
            <p className="mt-2 text-xs text-[#A5AAA6]">
              {product.nutritionSampleNote}
            </p>

            {/* 5 & 6 Quick Specs */}
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#262B28] bg-[#0B0D0C] p-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A5AAA6]">
                  5. Serving Size
                </p>
                <p className="mt-1 text-xs font-bold text-white">
                  {product.servingSize}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A5AAA6]">
                  6. Number of Servings
                </p>
                <p className="mt-1 text-xs font-bold text-white">
                  {product.servingsCount}
                </p>
              </div>
            </div>

            <div className="mt-4 divide-y divide-[#262B28] rounded-xl border border-[#262B28] bg-[#0B0D0C]">
              {product.nutritionFacts.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between px-4 py-2.5 text-sm"
                >
                  <span className="text-[#A5AAA6]">{row.label}</span>
                  <span className="font-bold text-white">{row.amount}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* 9. Customer Reviews */}
      <section className="mt-16 border-t border-[#262B28] pt-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
              Verified & Sample Feedback
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
              9. Customer Reviews ({reviews.length})
            </h2>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 text-sm text-[#A5AAA6]">
                No reviews yet for this supplement. Be the first to share your
                experience!
              </div>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[#262B28] bg-[#171B19] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#B7F532] text-[#B7F532]"
                        />
                      ))}
                    </div>
                    {rev.isDemoReview && (
                      <span className="rounded-md border border-[#262B28] bg-[#0B0D0C] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#A5AAA6]">
                        Sample Demo Review
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {rev.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A5AAA6]">{rev.comment}</p>
                  <p className="mt-3 text-xs text-white/80">
                    {rev.authorName} • {rev.city || "Pakistan"}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Write a Review Form */}
          <form
            onSubmit={handleSubmitReview}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-5"
          >
            <h3 className="font-display text-lg font-bold text-white">
              Write a Review
            </h3>
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Your Name"
                  className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                />
                <input
                  type="text"
                  value={revCity}
                  onChange={(e) => setRevCity(e.target.value)}
                  placeholder="City (e.g. Lahore)"
                  className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#A5AAA6]">
                  Rating
                </label>
                <select
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white focus:border-[#B7F532] focus:outline-none"
                >
                  <option value={5}>5 Stars — Excellent</option>
                  <option value={4}>4 Stars — Very Good</option>
                  <option value={3}>3 Stars — Good</option>
                  <option value={2}>2 Stars — Fair</option>
                  <option value={1}>1 Star — Poor</option>
                </select>
              </div>

              <input
                type="text"
                required
                value={revTitle}
                onChange={(e) => setRevTitle(e.target.value)}
                placeholder="Review headline"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
              />

              <textarea
                required
                rows={3}
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Share taste, mixability, and delivery experience..."
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
              />

              <button
                type="submit"
                disabled={submittingReview}
                className="w-full rounded-xl bg-[#B7F532] py-3 text-sm font-extrabold text-[#0B0D0C] transition hover:bg-[#c8f95b] disabled:opacity-60"
              >
                {submittingReview ? "Posting..." : "Submit Review"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 10. Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#262B28] pt-12">
          <h2 className="mb-6 font-display text-2xl font-extrabold text-white">
            10. Related Products
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {relatedProducts.map((rp) => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
