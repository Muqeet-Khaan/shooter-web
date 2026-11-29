"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPkr } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQty,
    settings,
  } = useStore();

  if (!isCartOpen) return null;

  const freeThreshold = settings.freeShippingThresholdPkr;
  const remainingForFree = Math.max(0, freeThreshold - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / freeThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#262B28] bg-[#0B0D0C] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262B28] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B7F532]" />
            <h2 className="font-display text-lg font-bold text-white">
              Your Cart ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="rounded-lg border border-[#262B28] bg-[#171B19] p-2 text-[#A5AAA6] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="border-b border-[#262B28] bg-[#171B19] px-5 py-3">
          <div className="mb-1.5 flex items-center gap-2 text-xs text-[#A5AAA6]">
            <Truck className="h-4 w-4 text-[#B7F532]" />
            {remainingForFree === 0 ? (
              <span className="font-semibold text-[#B7F532]">
                You unlocked FREE delivery across Pakistan!
              </span>
            ) : (
              <span>
                Add{" "}
                <strong className="text-white">
                  {formatPkr(remainingForFree)}
                </strong>{" "}
                more for free nationwide shipping
              </span>
            )}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0B0D0C]">
            <div
              className="h-full rounded-full bg-[#B7F532] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#262B28] bg-[#171B19]">
                <ShoppingBag className="h-7 w-7 text-[#A5AAA6]" />
              </div>
              <p className="font-display text-base font-bold text-white">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#A5AAA6]">
                Explore FitFuel whey proteins, creatine, and clean nutrition essentials.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-5 rounded-xl bg-[#B7F532] px-5 py-2.5 text-sm font-bold text-[#0B0D0C] transition hover:bg-[#c8f95b]"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 rounded-2xl border border-[#262B28] bg-[#171B19] p-3"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#262B28] bg-[#0B0D0C]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="line-clamp-1 text-sm font-semibold text-white hover:text-[#B7F532]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#A5AAA6]">
                          {item.size} • {item.flavour}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#A5AAA6] transition hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#262B28] bg-[#0B0D0C]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-[#A5AAA6] hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-[#A5AAA6] hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-white">
                        {formatPkr(item.unitPricePkr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#262B28] bg-[#131614] p-5">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-[#A5AAA6]">Subtotal</span>
              <span className="font-display text-lg font-bold text-white">
                {formatPkr(cartSubtotal)}
              </span>
            </div>
            <p className="mb-4 text-xs text-[#A5AAA6]">
              Shipping & discount codes calculated at checkout. COD available across Pakistan.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center rounded-xl border border-[#262B28] bg-[#171B19] py-3 text-sm font-semibold text-white transition hover:border-[#B7F532]/50"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center rounded-xl bg-[#B7F532] py-3 text-sm font-bold text-[#0B0D0C] transition hover:bg-[#c8f95b]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
