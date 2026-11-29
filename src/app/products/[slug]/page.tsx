import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readDb } from "@/lib/store";
import { getEffectivePrice } from "@/lib/format";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.slug === slug || p.id === slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | FITFUEL PAKISTAN`,
      description: product.shortDescription,
      images: product.images,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.slug === slug || p.id === slug);
  if (!product) {
    notFound();
  }

  const productReviews = db.reviews.filter(
    (r) => r.productId === product.id && r.status === "approved"
  );
  const relatedProducts = db.products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const effectivePrice = getEffectivePrice(
    product.pricePkr,
    product.discountPricePkr
  );

  // Product structured data JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.shortDescription,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: effectivePrice,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient
        product={product}
        initialReviews={productReviews}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
