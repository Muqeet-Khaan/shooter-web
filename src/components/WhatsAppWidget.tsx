"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, PackageSearch, Sparkles, Headphones, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/format";

export function WhatsAppWidget() {
  const { settings } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [orderLookup, setOrderLookup] = useState("");

  const openWhatsApp = (message: string) => {
    const url = buildWhatsAppUrl(settings.whatsappNumber, message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div className="mb-3 w-80 overflow-hidden rounded-2xl border border-[#262B28] bg-[#171B19] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#262B28] bg-[#0B0D0C] px-4 py-3">
            <div>
              <p className="font-display text-sm font-bold text-white">
                FitFuel WhatsApp Concierge
              </p>
              <p className="text-[11px] text-[#A5AAA6]">
                Product advice, orders & Pakistan support
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp menu"
              className="rounded-lg p-1 text-[#A5AAA6] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2 p-3">
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  `Assalam-o-Alaikum FitFuel Pakistan! I have a question about a product I'm viewing (${pathname}).`
                )
              }
              className="flex w-full items-center gap-3 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2.5 text-left text-xs text-white transition hover:border-[#B7F532]/50"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#B7F532]" />
              <span>Ask about a product</span>
            </button>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  "Assalam-o-Alaikum FitFuel Pakistan! Please recommend supplements for my fitness goal (Muscle Gain / Weight Gain / Fat Loss)."
                )
              }
              className="flex w-full items-center gap-3 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2.5 text-left text-xs text-white transition hover:border-[#B7F532]/50"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#B7F532]" />
              <span>Request supplement recommendations</span>
            </button>

            <div className="rounded-xl border border-[#262B28] bg-[#0B0D0C] p-2.5">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white">
                <PackageSearch className="h-4 w-4 text-[#B7F532]" />
                <span>Ask about an existing order</span>
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={orderLookup}
                  onChange={(e) => setOrderLookup(e.target.value)}
                  placeholder="Order # (e.g. FF-PK-261001)"
                  className="flex-1 rounded-lg border border-[#262B28] bg-[#171B19] px-2.5 py-1.5 text-xs text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      orderLookup.trim()
                        ? `Assalam-o-Alaikum FitFuel Pakistan! I would like an update on my order ${orderLookup.trim().toUpperCase()}.`
                        : "Assalam-o-Alaikum FitFuel Pakistan! I would like to check on my existing order."
                    )
                  }
                  className="rounded-lg bg-[#B7F532] px-2.5 py-1.5 text-xs font-bold text-[#0B0D0C]"
                >
                  Chat
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  "Assalam-o-Alaikum FitFuel Pakistan! I would like to speak with customer support."
                )
              }
              className="flex w-full items-center gap-3 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2.5 text-left text-xs text-white transition hover:border-[#B7F532]/50"
            >
              <Headphones className="h-4 w-4 shrink-0 text-[#B7F532]" />
              <span>Contact customer support</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="WhatsApp customer support"
        className="flex h-14 items-center gap-2.5 rounded-full bg-[#B7F532] px-4 font-display text-sm font-extrabold text-[#0B0D0C] shadow-[0_10px_30px_rgba(183,245,50,0.3)] transition hover:scale-105 hover:bg-[#c8f95b]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Help</span>
      </button>
    </div>
  );
}
