import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { readDb } from "@/lib/store";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about FITFUEL PAKISTAN — helping Pakistan reach fitness goals with trusted protein, creatine, and nutrition products at affordable prices.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const db = await readDb();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
            Our Story
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Helping Pakistan Reach Fitness Goals.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A5AAA6]">
            FITFUEL PAKISTAN is built on a straightforward Direct-to-Consumer
            (D2C) mission: deliver clean, reliable protein, creatine, and
            everyday nutrition products across Pakistan at honest PKR prices.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#A5AAA6]">
            Whether you are stepping into a gym for the first time in Lahore,
            building strength in Karachi, or managing daily protein targets in
            Islamabad, we cut out confusing jargon and focus on essentials that
            support real consistency.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3 text-sm font-extrabold text-[#0B0D0C]"
            >
              Shop Supplements <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center rounded-xl border border-[#262B28] bg-[#171B19] px-5 py-3 text-sm font-bold text-white"
            >
              Beginner Guides
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#262B28] bg-[#171B19]">
            <img
              src="/images/hero-supplements.jpg"
              alt="FitFuel Pakistan supplement lineup"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {[
          {
            title: "Direct-to-Consumer Value",
            desc: "No unnecessary middleman markups—transparent PKR pricing built for Pakistani students, professionals, and athletes.",
          },
          {
            title: "Beginner-Friendly Clarity",
            desc: "Every product page outlines serving size, recommended usage, and who it fits best—no aggressive hype.",
          },
          {
            title: "Nationwide Convenience",
            desc: "Cash on Delivery, Bank Transfer, Easypaisa, and JazzCash paired with live order tracking and WhatsApp support.",
          },
        ].map((p) => (
          <div
            key={p.title}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6"
          >
            <CheckCircle2 className="h-6 w-6 text-[#B7F532]" />
            <h2 className="mt-3 font-display text-lg font-bold text-white">
              {p.title}
            </h2>
            <p className="mt-2 text-sm text-[#A5AAA6]">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Verification Placeholder & Future Roadmap */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
          <div className="flex items-center gap-2 text-[#B7F532]">
            <ShieldAlert className="h-5 w-5" />
            <h3 className="font-display text-base font-bold text-white">
              Quality & Authenticity Placeholder
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#A5AAA6]">
            {db.settings.authenticityPlaceholderNote}
          </p>
        </div>

        <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
          <h3 className="font-display text-base font-bold text-white">
            Planned Future Enhancements (Roadmap)
          </h3>
          <p className="mt-2 text-sm text-[#A5AAA6]">
            Our platform architecture is structured to support upcoming Phase 2
            capabilities (not yet active in v1):
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-1.5 text-xs text-[#A5AAA6]">
            <li>• Subscribe & Save (30/45/60 days)</li>
            <li>• Monthly Protein & Creatine Plans</li>
            <li>• Downloadable Diet Plans</li>
            <li>• Loyalty Points & Referrals</li>
            <li>• Goal-Based Product Bundles</li>
            <li>• Replenishment Reminders</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
