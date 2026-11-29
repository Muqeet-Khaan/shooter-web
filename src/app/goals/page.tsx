import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDb } from "@/lib/store";
import { FITNESS_GOALS } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Shop by Fitness Goal",
  description:
    "Choose supplements matched to Muscle Gain, Weight Gain, Weight Loss, Strength & Performance, Daily Protein, or Beginner Fitness.",
};

export const dynamic = "force-dynamic";

export default async function GoalsPage() {
  const db = await readDb();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          Goal-Based Supplement Stacks
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Shop by Fitness Goal
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#A5AAA6]">
          Select your primary training or nutrition objective below to discover
          recommended FitFuel supplements in Pakistan.
        </p>
      </div>

      <div className="space-y-14">
        {FITNESS_GOALS.map((goal) => {
          const matching = db.products.filter((p) =>
            p.goals.includes(goal.slug)
          );
          return (
            <section
              key={goal.slug}
              id={goal.slug}
              className="rounded-3xl border border-[#262B28] bg-[#111412] p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-block rounded-md border border-[#B7F532]/30 bg-[#B7F532]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#B7F532]">
                    {goal.badge}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                    {goal.title}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-[#A5AAA6]">
                    {goal.description}
                  </p>
                </div>
                <Link
                  href={`/shop?goal=${goal.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#262B28] bg-[#171B19] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#B7F532] hover:border-[#B7F532]/50"
                >
                  Filter in Shop <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {matching.slice(0, 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
