import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const article = db.blogArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const article = db.blogArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B7F532] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Guides
      </Link>

      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#A5AAA6]">
          <span className="rounded-md bg-[#B7F532]/15 px-2.5 py-1 font-bold text-[#B7F532]">
            {article.category}
          </span>
          <span>{article.readTime}</span>
          <span>•</span>
          <span>{article.author}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-base text-[#A5AAA6]">{article.excerpt}</p>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-[#262B28] bg-[#171B19]">
        <img
          src={article.image}
          alt={article.title}
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      <div className="mt-10 space-y-8">
        {article.sections.map((sec) => (
          <section
            key={sec.heading}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-white">
              {sec.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#A5AAA6] sm:text-base">
              {sec.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-5 text-xs text-amber-200">
          {article.disclaimer}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#B7F532]/30 bg-[#171B19] p-6">
          <div>
            <p className="font-display text-lg font-bold text-white">
              Ready to build your supplement stack?
            </p>
            <p className="text-xs text-[#A5AAA6]">
              Explore FitFuel Whey, Creatine, and Mass Gainers in PKR.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-5 py-3 text-xs font-extrabold uppercase text-[#0B0D0C]"
          >
            Shop Supplements <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
