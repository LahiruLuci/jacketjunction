import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://jacketjunction.vercel.app";
  const slugs = ["olive-green-premium-rider-jacket", "red-grey-premium-rider-jacket", "blue-black-premium-rider-jacket"];
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/design-your-jacket`, changeFrequency: "weekly", priority: 0.9 },
    ...slugs.map((slug) => ({ url: `${base}/product/${slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    { url: `${base}/delivery-policy`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${base}/returns`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${base}/privacy`, changeFrequency: "monthly" as const, priority: 0.3 },
  ];
}
