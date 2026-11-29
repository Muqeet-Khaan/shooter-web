import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  Lock,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import { readDb } from "@/lib/store";
import { FITNESS_GOALS, buildWhatsAppUrl, formatPkr } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import { NewsletterForm } from "@/components/NewsletterForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDb();
  const { settings, categories, products, reviews, blogArticles } = db;

  const bestSellers = products
    .filter((p) => p.isBestSeller)
    .slice(0, 4);
  const displayProducts =
    bestSellers.length >= 4 ? bestSellers : products.slice(0, 4);
  const approvedReviews = reviews
    .filter((r) => r.status === "approved")
    .slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#262B28] bg-[#0B0D0C]">
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#B7F532]/10 blur-[140px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B7F532]/30 bg-[#171B19] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#B7F532]">
              <Sparkles className="h-3.5 w-3.5" />
              Direct-to-Consumer Sports Nutrition • Pakistan
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {settings.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A5AAA6] sm:text-lg">
              {settings.heroSubheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-7 py-3.5 font-display text-sm font-extrabold uppercase tracking-wide text-[#0B0D0C] transition hover:bg-[#c8f95b]"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/goals"
                className="inline-flex items-center gap-2 rounded-xl border border-[#262B28] bg-[#171B19] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-white transition hover:border-[#B7F532]/50"
              >
                EXPLORE PRODUCTS
              </Link>
            </div>

            {/* Trust Mini Strip */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#262B28] pt-6">
              <div>
                <p className="font-display text-lg font-extrabold text-white sm:text-xl">
                  PKR Direct
                </p>
                <p className="text-xs text-[#A5AAA6]">
                  Fair D2C supplement pricing
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-white sm:text-xl">
                  Nationwide
                </p>
                <p className="text-xs text-[#A5AAA6]">
                  COD, Easypaisa, JazzCash & Bank
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-white sm:text-xl">
                  Free Above
                </p>
                <p className="text-xs text-[#B7F532]">
                  {formatPkr(settings.freeShippingThresholdPkr)}
                </p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#262B28] bg-[#171B19] shadow-2xl">
              <img
                src="/images/hero-supplements.jpg"
                alt="FitFuel Pakistan whey protein tub, creatine jar, and matte shaker bottle"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-white/10 bg-[#0B0D0C]/85 px-5 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B7F532]">
                    Starter Stack Available
                  </p>
                  <p className="text-sm font-bold text-white">
                    Whey Isolate + Micronized Creatine
                  </p>
                </div>
                <Link
                  href="/shop"
                  className="shrink-0 rounded-lg bg-[#B7F532] px-3.5 py-2 text-xs font-extrabold text-[#0B0D0C] hover:bg-[#c8f95b]"
                >
                  View Stack
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
              Shop By Category
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Clean Formulas For Every Routine
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B7F532] hover:underline"
          >
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#262B28] bg-[#171B19] transition hover:-translate-y-0.5 hover:border-[#B7F532]/50"
            >
              <div className="aspect-square overflow-hidden bg-[#0B0D0C]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5">
                <h3 className="font-display text-sm font-bold text-white group-hover:text-[#B7F532]">
                  {cat.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] text-[#A5AAA6]">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="border-y border-[#262B28] bg-[#111412] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
                Customer Favorites
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Best Sellers in Pakistan
              </h2>
            </div>
            <Link
              href="/shop?sort=popular"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B7F532] hover:underline"
            >
              Shop All Best Sellers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY FITNESS GOAL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
              Targeted Nutrition
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Shop by Fitness Goal
            </h2>
          </div>
          <Link
            href="/goals"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B7F532] hover:underline"
          >
            Explore Goal Guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FITNESS_GOALS.map((goal) => (
            <Link
              key={goal.slug}
              href={`/shop?goal=${goal.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#262B28] bg-[#171B19] p-6 transition hover:border-[#B7F532]/50"
            >
              <div>
                <span className="inline-block rounded-md border border-[#B7F532]/30 bg-[#B7F532]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#B7F532]">
                  {goal.badge}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-white group-hover:text-[#B7F532]">
                  {goal.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-white/80">
                  {goal.subtitle}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5AAA6]">
                  {goal.description}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B7F532]">
                <span>Browse Supplements</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE FITFUEL */}
      <section className="border-y border-[#262B28] bg-[#111412] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
              The FitFuel Standard
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Why Choose FitFuel Pakistan?
            </h2>
            <p className="mt-2 text-sm text-[#A5AAA6]">
              Built around transparent pricing, nationwide delivery, and honest
              guidance—without inflated hype or unsupported claims.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BadgeCheck,
                title: "Quality-Focused Products",
                desc: "Curated sports nutrition essentials focused on clean daily protein, micronized creatine, and practical macros.",
              },
              {
                icon: ShieldAlert,
                title: "Transparent Authenticity Info",
                desc: settings.authenticityPlaceholderNote,
              },
              {
                icon: Tag,
                title: "Affordable PKR Pricing",
                desc: "Direct-to-Consumer model designed to keep everyday protein and creatine accessible for students and lifters.",
              },
              {
                icon: Truck,
                title: "Delivery Across Pakistan",
                desc: `Fast dispatch to Lahore, Karachi, Islamabad, Rawalpindi, Peshawar, Multan & beyond. Free above ${formatPkr(settings.freeShippingThresholdPkr)}.`,
              },
              {
                icon: Lock,
                title: "Secure Ordering & COD",
                desc: "Choose Cash on Delivery, Bank Transfer, Easypaisa, or JazzCash with live order tracking at every stage.",
              },
              {
                icon: MessageCircle,
                title: "WhatsApp Customer Support",
                desc: "Need beginner guidance or an order update? Message our Pakistan support desk directly on WhatsApp.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#B7F532]/30 bg-[#B7F532]/10 text-[#B7F532]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5AAA6]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS (SAMPLE / DEMO) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
              Community Feedback
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Customer Reviews
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#262B28] bg-[#171B19] px-3 py-1 text-xs text-[#A5AAA6]">
            Sample / Demo Reviews Shown Until Verified Orders Accumulate
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {approvedReviews.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-[#262B28] bg-[#171B19] p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#B7F532] text-[#B7F532]"
                      />
                    ))}
                  </div>
                  {rev.isDemoReview && (
                    <span className="rounded-md border border-[#262B28] bg-[#0B0D0C] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#A5AAA6]">
                      Sample Review
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-bold text-white">
                  {rev.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5AAA6]">
                  “{rev.comment}”
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#262B28] pt-4 text-xs">
                <span className="font-semibold text-white">
                  {rev.authorName}
                </span>
                <span className="flex items-center gap-1 text-[#B7F532]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {rev.city || "Pakistan"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#262B28] bg-[#171B19]">
          <img
            src="/images/lifestyle-banner.jpg"
            alt="FitFuel Pakistan performance nutrition"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="relative z-10 grid items-center gap-6 bg-gradient-to-r from-[#0B0D0C]/95 via-[#0B0D0C]/85 to-transparent p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
                Start Strong • Stay Consistent
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                {settings.promoHeadline}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#A5AAA6] sm:text-base">
                {settings.promoSubheadline}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3.5 font-display text-sm font-extrabold uppercase text-[#0B0D0C] transition hover:bg-[#c8f95b]"
              >
                SHOP NOW <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  "Assalam-o-Alaikum FitFuel Pakistan! I need help choosing my first supplement."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#262B28] bg-[#0B0D0C]/80 px-5 py-3.5 text-sm font-bold text-white hover:border-[#B7F532]/50"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL GUIDES */}
      <section className="border-t border-[#262B28] bg-[#111412] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
                Knowledge Hub
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Fitness & Supplement Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B7F532] hover:underline"
            >
              Read All Guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogArticles.slice(0, 6).map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#262B28] bg-[#171B19] transition hover:border-[#B7F532]/45"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0B0D0C]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs text-[#A5AAA6]">
                    <span className="font-semibold text-[#B7F532]">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-white group-hover:text-[#B7F532]">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A5AAA6]">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-[#B7F532]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read Guide</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="border-t border-[#262B28] bg-[#0B0D0C] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
            Exclusive Drops & Guides
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
            STAY FUELED.
          </h2>
          <p className="mt-2 text-sm text-[#A5AAA6] sm:text-base">
            Join FitFuel Pakistan for restock alerts, practical nutrition guides,
            and subscriber-only PKR promo codes.
          </p>
          <div className="mx-auto mt-6 max-w-lg text-left">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
