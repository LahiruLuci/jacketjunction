import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";

const FALLBACK_SLUGS = [
  "olive-green-premium-rider-jacket",
  "red-grey-premium-rider-jacket",
  "blue-black-premium-rider-jacket",
];

type ProductEntry = { slug: string; updatedAt?: Date };

async function getProducts(): Promise<ProductEntry[]> {
  try {
    const { db } = await import("@/lib/db");
    const products = await db.product.findMany({
      where: { status: "active" },
      orderBy: { sortOrder: "asc" },
      select: { slug: true, updatedAt: true },
    });
    if (products.length === 0) {
      return FALLBACK_SLUGS.map((slug) => ({ slug }));
    }
    return products.map((product: (typeof products)[number]) => ({
      slug: product.slug,
      updatedAt:
        product.updatedAt instanceof Date
          ? product.updatedAt
          : new Date(product.updatedAt),
    }));
  } catch {
    // Database unavailable (e.g. build without env): keep the known
    // jackets in the sitemap rather than dropping product pages.
    return FALLBACK_SLUGS.map((slug) => ({ slug }));
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  // Regenerate hourly, and immediately when admin adds/edits a jacket
  // (the products API revalidates the "product-cards" tag), so every
  // new jacket reaches Google without a code change.
  cacheLife({ revalidate: 3600, expire: 86400 });
  cacheTag("product-cards");

  const base = "https://www.jacketjunction.store";
  const products = await getProducts();
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/design-your-jacket`, changeFrequency: "weekly", priority: 0.9 },
    ...products.map((product) => ({
      url: `${base}/product/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: `${base}/delivery-policy`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${base}/returns`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${base}/privacy`, changeFrequency: "monthly" as const, priority: 0.3 },
  ];
}
