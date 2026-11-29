"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl, formatPkr } from "@/lib/format";

export default function FaqPage() {
  const { settings } = useStore();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do you deliver across Pakistan?",
      a: `Yes! FitFuel Pakistan ships nationwide including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, and other cities. Flat delivery is ${formatPkr(settings.shippingFlatPkr)}, and orders above ${formatPkr(settings.freeShippingThresholdPkr)} qualify for free shipping.`,
    },
    {
      q: "What payment methods do you accept?",
      a: "We support Cash on Delivery (COD), Bank Transfer (IBFT), Easypaisa, and JazzCash. For digital wallet or bank transfers, account details are displayed at checkout and orders are verified manually prior to dispatch.",
    },
    {
      q: "Are the nutritional facts and reviews on this site live commercial data?",
      a: "In demonstration mode, products, nutritional tables, and sample reviews are clearly marked as sample demonstration content. Administrators can replace or update verified product labels, stock, and batch authenticity info directly from the Admin Dashboard.",
    },
    {
      q: "Should beginners start with Whey Protein or Creatine?",
      a: "Both are foundational. Whey Protein helps you reach daily protein goals conveniently, while 5g daily of Micronized Creatine Monohydrate supports gym strength and training performance. Read our Beginner Guides in the Blog or message us on WhatsApp for tailored suggestions.",
    },
    {
      q: "How do I track my order?",
      a: "Visit the Track Order page and enter your Order Number (e.g. FF-PK-261001) along with your checkout phone number, or sign in to your Customer Account to view live status history.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          Help Center
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-[#262B28] bg-[#171B19]"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="font-display text-base font-bold text-white">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#B7F532] transition ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#262B28] px-6 py-4 text-sm leading-relaxed text-[#A5AAA6]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
        <div>
          <h2 className="font-display text-lg font-bold text-white">
            Still have questions?
          </h2>
          <p className="text-xs text-[#A5AAA6]">
            Reach our support team on WhatsApp or visit the Contact page.
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href={buildWhatsAppUrl(
              settings.whatsappNumber,
              "Assalam-o-Alaikum FitFuel Pakistan! I have a question from the FAQ page."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-4 py-2.5 text-xs font-extrabold text-[#0B0D0C]"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </a>
          <Link
            href="/contact"
            className="rounded-xl border border-[#262B28] px-4 py-2.5 text-xs font-bold text-white"
          >
            Contact Form
          </Link>
        </div>
      </div>
    </div>
  );
}
