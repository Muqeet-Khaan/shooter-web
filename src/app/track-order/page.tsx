"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Package,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  formatPkr,
  ORDER_STATUS_BADGE,
  ORDER_STATUS_SEQUENCE,
} from "@/lib/format";
import { Order } from "@/types";
import { useStore } from "@/context/StoreContext";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const { settings } = useStore();

  const [orderNumber, setOrderNumber] = useState(
    searchParams.get("orderNumber") || ""
  );
  const [phone, setPhone] = useState(searchParams.get("phone") || "");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const performLookup = useCallback(
    async (num: string, ph: string) => {
      if (!num.trim()) return;
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `/api/orders/track?orderNumber=${encodeURIComponent(num.trim())}&phone=${encodeURIComponent(ph.trim())}`,
          { cache: "no-store" }
        );
        const data = await res.json();
        if (!res.ok) {
          setOrder(null);
          setError(data.error || "Order could not be found.");
          return;
        }
        setOrder(data.order);
      } catch {
        setError("Unable to reach tracking service.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const initialNum = searchParams.get("orderNumber");
    const initialPhone = searchParams.get("phone") || "";
    if (initialNum) {
      performLookup(initialNum, initialPhone);
    }
  }, [searchParams, performLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(orderNumber, phone);
  };

  const currentStepIndex = order
    ? ORDER_STATUS_SEQUENCE.indexOf(order.status)
    : -1;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          Real-Time Dispatch Status
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-[#A5AAA6]">
          Enter your FitFuel order number and phone number (or try demo order{" "}
          <button
            type="button"
            onClick={() => {
              setOrderNumber("FF-PK-261001");
              setPhone("0321-5550192");
              performLookup("FF-PK-261001", "0321-5550192");
            }}
            className="font-semibold text-[#B7F532] underline"
          >
            FF-PK-261001
          </button>
          ).
        </p>
      </div>

      {/* Lookup Form */}
      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-2xl border border-[#262B28] bg-[#171B19] p-5 sm:grid-cols-12"
      >
        <div className="sm:col-span-5">
          <label className="mb-1 block text-xs font-semibold text-[#A5AAA6]">
            Order Number *
          </label>
          <input
            type="text"
            required
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="e.g. FF-PK-261001"
            className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm uppercase text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-5">
          <label className="mb-1 block text-xs font-semibold text-[#A5AAA6]">
            Phone Number (optional if signed in)
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="03XX-XXXXXXX"
            className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
          />
        </div>

        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7F532] py-2.5 text-sm font-extrabold text-[#0B0D0C] transition hover:bg-[#c8f95b]"
          >
            <Search className="h-4 w-4" />
            {loading ? "..." : "Track"}
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-5 rounded-xl border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-200">
          {error}
        </div>
      )}

      {order && (
        <div className="mt-8 space-y-6">
          {/* Header Summary */}
          <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262B28] pb-4">
              <div>
                <p className="text-xs text-[#A5AAA6]">Order Number</p>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  {order.orderNumber}
                </h2>
              </div>
              <span
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${ORDER_STATUS_BADGE[order.status]}`}
              >
                {order.status}
              </span>
            </div>

            {/* 6-step Progress */}
            {order.status === "Cancelled" ? (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200">
                <XCircle className="h-5 w-5 shrink-0" />
                <span>This order has been cancelled.</span>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-6">
                {ORDER_STATUS_SEQUENCE.map((step, idx) => {
                  const reached = idx <= currentStepIndex;
                  return (
                    <div
                      key={step}
                      className={`rounded-xl border p-3 text-center ${
                        reached
                          ? "border-[#B7F532]/50 bg-[#B7F532]/10"
                          : "border-[#262B28] bg-[#0B0D0C] opacity-55"
                      }`}
                    >
                      <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0B0D0C]">
                        {reached ? (
                          <CheckCircle2 className="h-4 w-4 text-[#B7F532]" />
                        ) : (
                          <Clock className="h-4 w-4 text-[#A5AAA6]" />
                        )}
                      </div>
                      <p className="text-[11px] font-bold text-white">{step}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Timeline + Items */}
          <div className="grid gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 md:col-span-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Truck className="h-5 w-5 text-[#B7F532]" />
                Tracking Timeline
              </h3>
              <div className="mt-4 space-y-4">
                {[...order.statusHistory].reverse().map((ev, i) => (
                  <div
                    key={i}
                    className="border-l-2 border-[#B7F532]/50 pl-4"
                  >
                    <p className="text-sm font-bold text-white">{ev.status}</p>
                    <p className="text-xs text-[#A5AAA6]">{ev.note}</p>
                    <p className="mt-0.5 text-[11px] text-[#A5AAA6]/70">
                      {new Date(ev.timestamp).toLocaleString("en-PK")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 md:col-span-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Package className="h-5 w-5 text-[#B7F532]" />
                Order Summary
              </h3>
              <div className="mt-4 space-y-2.5 text-sm">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b border-[#262B28] pb-2"
                  >
                    <span className="text-[#A5AAA6]">
                      {item.quantity}x {item.productName}
                    </span>
                    <span className="font-semibold text-white">
                      {formatPkr(item.lineTotalPkr)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 font-display text-base font-extrabold text-white">
                  <span>Total ({order.paymentMethod.toUpperCase()})</span>
                  <span className="text-[#B7F532]">
                    {formatPkr(order.totalPkr)}
                  </span>
                </div>
                <p className="pt-2 text-xs text-[#A5AAA6]">
                  Delivering to: {order.fullName}, {order.address}, {order.city}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  `Assalam-o-Alaikum FitFuel Pakistan! I need help with my order ${order.orderNumber} (Current status: ${order.status}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#262B28] bg-[#0B0D0C] py-3 text-xs font-bold text-white hover:border-[#B7F532]/50"
              >
                <MessageCircle className="h-4 w-4 text-[#B7F532]" />
                Ask About This Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-14 text-sm text-[#A5AAA6]">
          Loading order tracking...
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
