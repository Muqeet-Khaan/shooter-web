import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { readDb } from "@/lib/store";

export const metadata: Metadata = {
  title: "Blog & Fitness Guides",
  description:
    "Practical beginner supplement guides on whey protein, creatine, mass gainers, daily protein intake, muscle gain, and sustainable dieting in Pakistan.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const db = await readDb();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          FitFuel Knowledge Hub
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Fitness & Nutrition Guides
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#A5AAA6]">
          Straightforward, hype-free nutrition articles designed for Pakistani
          gym-goers and beginners.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {db.blogArticles.map((article) => (
          <Link
            key={article.id}
            href={`/blog/${article.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#262B28] bg-[#171B19] transition hover:border-[#B7F532]/50"
          >
            <div className="aspect-[16/9] overflow-hidden bg-[#0B0D0C]">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between text-xs text-[#A5AAA6]">
                <span className="font-bold text-[#B7F532]">
                  {article.category}
                </span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-extrabold text-white group-hover:text-[#B7F532]">
                {article.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A5AAA6]">
                {article.excerpt}
              </p>
              <div className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B7F532]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Read Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
