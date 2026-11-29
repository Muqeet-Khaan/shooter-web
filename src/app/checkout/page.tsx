"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Lock,
  MessageCircle,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl, formatPkr, PAKISTAN_CITIES } from "@/lib/format";
import { Order, PaymentMethod, SavedAddress } from "@/types";

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    appliedCoupon,
    clearCart,
    settings,
    user,
    showToast,
  } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Lahore");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [paymentReference, setPaymentReference] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.fullName);
      setPhone((prev) => prev || user.phone);
      setEmail((prev) => prev || user.email);
      fetch("/api/auth/me")
        .then((r) => r.json())
        .then((d) => {
          if (d.addresses?.length) {
            setSavedAddresses(d.addresses);
            const def =
              d.addresses.find((a: SavedAddress) => a.isDefault) ||
              d.addresses[0];
            if (def) {
              setCity((c) => c || def.city);
              setAddress((a) => a || def.address);
              setPostalCode((p) => p || def.postalCode || "");
            }
          }
        })
        .catch(() => undefined);
    }
  }, [user]);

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

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Your cart is empty.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          city,
          address,
          postalCode,
          deliveryInstructions,
          paymentMethod,
          paymentReference,
          couponCode: appliedCoupon?.code || null,
          items: cart.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Unable to place order", "error");
        return;
      }

      setPlacedOrder(data.order);
      clearCart();
      showToast(`Order ${data.order.orderNumber} placed successfully!`);
    } catch {
      showToast("Network error while placing order.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    const waConfirmUrl = buildWhatsAppUrl(
      settings.whatsappNumber,
      `Assalam-o-Alaikum FitFuel Pakistan! I just placed order ${placedOrder.orderNumber} (${formatPkr(placedOrder.totalPkr)}) via ${placedOrder.paymentMethod.toUpperCase()} for delivery to ${placedOrder.city}.`
    );

    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[#B7F532]/40 bg-[#171B19] p-8 sm:p-10">
          <div className="flex items-center gap-3 text-[#B7F532]">
            <CheckCircle2 className="h-8 w-8" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">
              Order Confirmed
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold text-white">
            Thank you, {placedOrder.fullName}!
          </h1>
          <p className="mt-2 text-sm text-[#A5AAA6]">
            Your order has been recorded. Keep your order number handy to track
            delivery progress across Pakistan.
          </p>

          <div className="mt-6 grid gap-4 rounded-2xl border border-[#262B28] bg-[#0B0D0C] p-5 sm:grid-cols-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#A5AAA6]">
                Order Number
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-[#B7F532]">
                {placedOrder.orderNumber}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#A5AAA6]">
                Payment Method
              </p>
              <p className="mt-1 text-sm font-bold uppercase text-white">
                {placedOrder.paymentMethod.replace("_", " ")}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#A5AAA6]">
                Total Payable / Paid
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-white">
                {formatPkr(placedOrder.totalPkr)}
              </p>
            </div>
          </div>

          {placedOrder.paymentMethod !== "cod" && (
            <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-950/30 p-4 text-xs text-amber-200">
              Your order is marked{" "}
              <strong>Awaiting Manual Transfer Verification</strong>. No real
              automated gateway charge was processed in this storefront. Please
              share your payment screenshot on WhatsApp if needed.
            </div>
          )}

          {/* Items Summary */}
          <div className="mt-6 space-y-2.5 border-t border-[#262B28] pt-5">
            {placedOrder.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-[#A5AAA6]">
                  {item.quantity}x {item.productName}{" "}
                  <span className="text-xs">({item.size})</span>
                </span>
                <span className="font-semibold text-white">
                  {formatPkr(item.lineTotalPkr)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/track-order?orderNumber=${encodeURIComponent(placedOrder.orderNumber)}&phone=${encodeURIComponent(placedOrder.phone)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3 text-sm font-extrabold text-[#0B0D0C]"
            >
              Track Order <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-5 py-3 text-sm font-bold text-white hover:border-[#B7F532]/50"
            >
              <MessageCircle className="h-4 w-4 text-[#B7F532]" />
              Confirm on WhatsApp
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center rounded-xl border border-[#262B28] px-5 py-3 text-sm font-semibold text-[#A5AAA6] hover:text-white"
            >
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          Pakistan Nationwide Delivery
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
          Checkout
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-10 text-center">
          <p className="font-display text-lg font-bold text-white">
            Your cart is empty
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3 text-sm font-extrabold text-[#0B0D0C]"
          >
            Browse Supplements
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handlePlaceOrder}
          className="grid gap-8 lg:grid-cols-12"
        >
          {/* Left Form */}
          <div className="space-y-6 lg:col-span-7">
            {/* Saved Address Quick Picker */}
            {savedAddresses.length > 0 && (
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#B7F532]">
                  Use Saved Address
                </p>
                <div className="flex flex-wrap gap-2">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => {
                        setFullName(addr.fullName);
                        setPhone(addr.phone);
                        setCity(addr.city);
                        setAddress(addr.address);
                        setPostalCode(addr.postalCode || "");
                      }}
                      className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2 text-left text-xs text-white hover:border-[#B7F532]"
                    >
                      <span className="font-bold">{addr.label}</span> —{" "}
                      <span className="text-[#A5AAA6]">{addr.city}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Shipping Details */}
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
              <h2 className="font-display text-xl font-bold text-white">
                1. Delivery Details
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Hamza Tariq"
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    Mobile Number (Pakistan) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    City *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white focus:border-[#B7F532] focus:outline-none"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    Complete Delivery Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat #, Street, Sector / Block, Landmark"
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    Postal Code (Optional)
                  </label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="e.g. 54000"
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    Delivery Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={deliveryInstructions}
                    onChange={(e) => setDeliveryInstructions(e.target.value)}
                    placeholder="Call before arrival, gate instructions..."
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
              <h2 className="font-display text-xl font-bold text-white">
                2. Payment Method
              </h2>
              <p className="mt-1 text-xs text-[#A5AAA6]">
                Select Cash on Delivery or manual transfer via Bank, Easypaisa,
                or JazzCash.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    id: "cod" as const,
                    label: "Cash on Delivery (COD)",
                    sub: "Pay in PKR at your doorstep",
                    icon: Truck,
                  },
                  {
                    id: "bank_transfer" as const,
                    label: "Bank Transfer (IBFT)",
                    sub: settings.paymentAccounts.bankName,
                    icon: Building2,
                  },
                  {
                    id: "easypaisa" as const,
                    label: "Easypaisa",
                    sub: "Mobile wallet transfer",
                    icon: Smartphone,
                  },
                  {
                    id: "jazzcash" as const,
                    label: "JazzCash",
                    sub: "Mobile wallet transfer",
                    icon: Wallet,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                        active
                          ? "border-[#B7F532] bg-[#B7F532]/10"
                          : "border-[#262B28] bg-[#0B0D0C] hover:border-[#A5AAA6]/50"
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          active ? "text-[#B7F532]" : "text-[#A5AAA6]"
                        }`}
                      />
                      <div>
                        <p className="text-sm font-bold text-white">
                          {opt.label}
                        </p>
                        <p className="text-xs text-[#A5AAA6]">{opt.sub}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Conditional Payment Instructions */}
              {paymentMethod !== "cod" && (
                <div className="mt-5 rounded-xl border border-[#B7F532]/30 bg-[#0B0D0C] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B7F532]">
                    Transfer Instructions (Configurable in Admin)
                  </p>

                  {paymentMethod === "bank_transfer" && (
                    <div className="mt-2 space-y-1 text-xs text-[#A5AAA6]">
                      <p>
                        Bank:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.bankName}
                        </strong>
                      </p>
                      <p>
                        Account Title:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.bankAccountTitle}
                        </strong>
                      </p>
                      <p>
                        Account #:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.bankAccountNumber}
                        </strong>
                      </p>
                      <p>
                        IBAN:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.bankIban}
                        </strong>
                      </p>
                    </div>
                  )}

                  {paymentMethod === "easypaisa" && (
                    <div className="mt-2 space-y-1 text-xs text-[#A5AAA6]">
                      <p>
                        Easypaisa Title:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.easypaisaTitle}
                        </strong>
                      </p>
                      <p>
                        Account Number:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.easypaisaNumber}
                        </strong>
                      </p>
                    </div>
                  )}

                  {paymentMethod === "jazzcash" && (
                    <div className="mt-2 space-y-1 text-xs text-[#A5AAA6]">
                      <p>
                        JazzCash Title:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.jazzcashTitle}
                        </strong>
                      </p>
                      <p>
                        Account Number:{" "}
                        <strong className="text-white">
                          {settings.paymentAccounts.jazzcashNumber}
                        </strong>
                      </p>
                    </div>
                  )}

                  <div className="mt-4">
                    <label className="mb-1 block text-xs font-semibold text-white">
                      Transaction ID / Reference Number (Optional)
                    </label>
                    <input
                      type="text"
                      value={paymentReference}
                      onChange={(e) => setPaymentReference(e.target.value)}
                      placeholder="Enter TID / Reference if already transferred"
                      className="w-full rounded-xl border border-[#262B28] bg-[#171B19] px-3.5 py-2 text-xs text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                    />
                    <p className="mt-2 text-[11px] text-[#A5AAA6]">
                      Note: Transfers are manually verified by our dispatch team
                      before shipment; no automated card/wallet charge occurs
                      here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
              <h2 className="font-display text-xl font-bold text-white">
                Order Summary
              </h2>

              <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#262B28] bg-[#0B0D0C] p-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-xs font-bold text-white">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#A5AAA6]">
                          {item.quantity}x • {item.size} ({item.flavour})
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-white">
                      {formatPkr(item.unitPricePkr * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#262B28] pt-4 text-sm">
                <div className="flex justify-between text-[#A5AAA6]">
                  <span>Subtotal</span>
                  <span className="text-white">{formatPkr(cartSubtotal)}</span>
                </div>
                {discountPkr > 0 && (
                  <div className="flex justify-between text-[#B7F532]">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span>-{formatPkr(discountPkr)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#A5AAA6]">
                  <span>Delivery Across Pakistan</span>
                  <span className="text-white">
                    {shippingPkr === 0 ? "FREE" : formatPkr(shippingPkr)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#262B28] pt-3 font-display text-xl font-extrabold text-white">
                  <span>Total</span>
                  <span className="text-[#B7F532]">{formatPkr(totalPkr)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7F532] py-4 font-display text-sm font-extrabold uppercase tracking-wide text-[#0B0D0C] transition hover:bg-[#c8f95b] disabled:opacity-60"
              >
                <Lock className="h-4 w-4" />
                {submitting ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
