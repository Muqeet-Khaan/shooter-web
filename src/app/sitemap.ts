import type { MetadataRoute } from "next";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const db = await readDb();

  const staticRoutes = [
    "",
    "/shop",
    "/goals",
    "/about",
    "/contact",
    "/faq",
    "/blog",
    "/track-order",
    "/cart",
    "/checkout",
    "/wishlist",
    "/account",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/policies/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = db.products.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(p.createdAt),
  }));

  const blogRoutes = db.blogArticles.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(b.publishedAt),
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
