import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readDb } from "@/lib/store";
import { formatPkr } from "@/lib/format";

export const dynamic = "force-dynamic";

const POLICY_TITLES: Record<string, string> = {
  shipping: "Shipping Policy",
  returns: "Return & Refund Policy",
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: POLICY_TITLES[slug] || "Policy",
  };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = POLICY_TITLES[slug];
  if (!title) notFound();

  const db = await readDb();
  const { settings } = db;

  const sectionsMap: Record<string, { heading: string; text: string }[]> = {
    shipping: [
      {
        heading: "Nationwide Coverage Across Pakistan",
        text: `FitFuel Pakistan delivers to all major cities and towns across Pakistan from ${settings.warehouseCity}.`,
      },
      {
        heading: "Shipping Rates & Free Delivery",
        text: `Standard flat shipping is ${formatPkr(settings.shippingFlatPkr)}. Orders totaling ${formatPkr(settings.freeShippingThresholdPkr)} or more qualify for FREE delivery.`,
      },
      {
        heading: "Estimated Dispatch & Transit Times",
        text: "Orders confirmed before 3:00 PM PKT are generally dispatched the same or next working day. Estimated transit is 1–3 working days for major cities and 3–5 working days for remote regions.",
      },
    ],
    returns: [
      {
        heading: "Unopened & Damaged-in-Transit Policy",
        text: "For food and supplement safety, opened or unsealed tubs cannot be returned. If a parcel arrives damaged, leaking, or incorrect, contact support within 48 hours of delivery with photos of the sealed parcel and invoice.",
      },
      {
        heading: "Refund Processing",
        text: "Approved replacements are dispatched immediately at no extra cost, or refunds are processed via bank transfer / mobile wallet within 5–7 working days.",
      },
    ],
    privacy: [
      {
        heading: "Information We Collect",
        text: "We collect only the contact, delivery address, and order details necessary to fulfill your Pakistan supplement orders and provide tracking updates.",
      },
      {
        heading: "Data Security",
        text: "We never sell customer phone numbers or emails. Passwords are hashed securely and session tokens are stored in HttpOnly cookies.",
      },
    ],
    terms: [
      {
        heading: "Product Information & Educational Content",
        text: "All nutritional content and blog articles are provided for general fitness education and are not intended to diagnose, treat, cure, or prevent any disease. Consult a healthcare professional before starting any supplement.",
      },
      {
        heading: "Pricing & Payment Verification",
        text: "All product prices are listed in Pakistani Rupees (PKR). Bank transfer, Easypaisa, and JazzCash orders are verified manually prior to dispatch.",
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
        FitFuel Pakistan Policies
      </p>
      <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
        {title}
      </h1>

      <div className="mt-8 space-y-5">
        {sectionsMap[slug].map((sec) => (
          <div
            key={sec.heading}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6"
          >
            <h2 className="font-display text-lg font-bold text-white">
              {sec.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A5AAA6]">
              {sec.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
