"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPkr } from "@/lib/format";

export default function CartPage() {
  const {
    cart,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    appliedCoupon,
    setAppliedCoupon,
    settings,
    showToast,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  const discountPkr = appliedCoupon
    ? Math.min(appliedCoupon.discountPkr, cartSubtotal)
    : 0;
  const afterDiscount = Math.max(0, cartSubtotal - discountPkr);
  const shippingPkr =
    cart.length === 0
      ? 0
      : afterDiscount >= settings.freeShippingThresholdPkr
        ? 0
        : settings.shippingFlatPkr;
  const totalPkr = afterDiscount + shippingPkr;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: couponInput.trim(),
          subtotalPkr: cartSubtotal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Invalid coupon", "error");
        return;
      }
      setAppliedCoupon(data.coupon);
      setCouponInput("");
      showToast(`Applied ${data.coupon.code}!`);
    } catch {
      showToast("Unable to validate coupon.", "error");
    } finally {
      setCouponLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          Review Your Stack
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
          Shopping Cart
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-[#262B28] bg-[#171B19] p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#262B28] bg-[#0B0D0C]">
            <ShoppingBag className="h-7 w-7 text-[#A5AAA6]" />
          </div>
          <h2 className="font-display text-xl font-bold text-white">
            Your shopping cart is empty
          </h2>
          <p className="mt-2 text-sm text-[#A5AAA6]">
            Browse FitFuel whey protein, micronized creatine, and clean gainers.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3 text-sm font-extrabold text-[#0B0D0C]"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Items List */}
          <div className="space-y-4 lg:col-span-8">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex flex-col gap-4 rounded-2xl border border-[#262B28] bg-[#171B19] p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#262B28] bg-[#0B0D0C]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B7F532]">
                    {item.brand}
                  </p>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-base font-bold text-white hover:text-[#B7F532]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs text-[#A5AAA6]">
                    {item.size} • {item.flavour}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {formatPkr(item.unitPricePkr)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-xl border border-[#262B28] bg-[#0B0D0C]">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="px-3 py-2 text-[#A5AAA6] hover:text-white"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-bold text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="px-3 py-2 text-[#A5AAA6] hover:text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="min-w-28 text-right">
                    <p className="font-display text-base font-extrabold text-white">
                      {formatPkr(item.unitPricePkr * item.quantity)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label="Remove item"
                    className="rounded-lg p-2 text-[#A5AAA6] hover:bg-[#0B0D0C] hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B7F532] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>

          {/* Summary Column */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
              <h2 className="font-display text-xl font-bold text-white">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="mt-5">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#A5AAA6]">
                  <Tag className="h-3.5 w-3.5 text-[#B7F532]" />
                  Discount Code (Try: FITFUEL10 or WELCOME500)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm uppercase text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={couponLoading}
                    className="rounded-xl border border-[#B7F532]/50 bg-[#0B0D0C] px-4 py-2.5 text-xs font-bold uppercase text-[#B7F532] hover:bg-[#B7F532]/10"
                  >
                    Apply
                  </button>
                </div>
              </form>

              {appliedCoupon && (
                <div className="mt-3 flex items-center justify-between rounded-xl border border-[#B7F532]/40 bg-[#B7F532]/10 px-3 py-2 text-xs">
                  <span className="font-semibold text-[#B7F532]">
                    {appliedCoupon.code}: {appliedCoupon.description}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAppliedCoupon(null)}
                    aria-label="Remove coupon"
                    className="text-white hover:text-red-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="mt-6 space-y-3 border-t border-[#262B28] pt-4 text-sm">
                <div className="flex justify-between text-[#A5AAA6]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">
                    {formatPkr(cartSubtotal)}
                  </span>
                </div>
                {discountPkr > 0 && (
                  <div className="flex justify-between text-[#B7F532]">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span>-{formatPkr(discountPkr)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#A5AAA6]">
                  <span className="flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-[#B7F532]" /> Shipping
                  </span>
                  <span className="font-semibold text-white">
                    {shippingPkr === 0 ? "FREE" : formatPkr(shippingPkr)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#262B28] pt-3 font-display text-lg font-extrabold text-white">
                  <span>Total</span>
                  <span>{formatPkr(totalPkr)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7F532] py-3.5 font-display text-sm font-extrabold uppercase text-[#0B0D0C] transition hover:bg-[#c8f95b]"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
