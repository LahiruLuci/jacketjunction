import { notFound } from "next/navigation";
import ProductBuyBox, { type ProductData } from "@/components/ProductBuyBox";

const fallback: Record<string, ProductData> = {
  "olive-green-premium-rider-jacket": {
    slug: "olive-green-premium-rider-jacket", name: "Premium Rider Jacket", colour: "Olive Green", priceLkr: 2950,
    sizes: ["S", "M", "L", "XL", "XXL"], stock: 50,
    images: [
      { url: "/images/products/olive-green-jacket/front.webp", alt: "Olive green jacket front view", label: "Front" },
      { url: "/images/products/olive-green-jacket/side.webp", alt: "Olive green jacket side view", label: "Side" },
      { url: "/images/products/olive-green-jacket/back.webp", alt: "Olive green jacket back view", label: "Back" },
      { url: "/images/products/olive-green-jacket/inside.webp", alt: "Olive green jacket quilted inside", label: "Inside" },
    ],
  },
  "red-grey-premium-rider-jacket": {
    slug: "red-grey-premium-rider-jacket", name: "Premium Rider Jacket", colour: "Red + Slate Grey", priceLkr: 2950,
    sizes: ["S", "M", "L", "XL", "XXL"], stock: 50,
    images: [
      { url: "/images/products/red-grey-jacket/front.webp", alt: "Red and grey jacket front view", label: "Front" },
      { url: "/images/products/red-grey-jacket/back.webp", alt: "Red and grey jacket back view", label: "Back" },
    ],
  },
  "blue-black-premium-rider-jacket": {
    slug: "blue-black-premium-rider-jacket", name: "Premium Rider Jacket", colour: "Blue + Black", priceLkr: 2950,
    sizes: ["S", "M", "L", "XL", "XXL"], stock: 50,
    images: [
      { url: "/images/products/blue-black-jacket/front.webp", alt: "Blue and black jacket front view", label: "Front" },
      { url: "/images/products/blue-black-jacket/back.webp", alt: "Blue and black jacket back view", label: "Back" },
    ],
  },
};

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = fallback[slug];
  if (!product) return {};
  const title = `${product.colour} Premium Rider Jacket — Rs. 2,950`;
  const description = `${product.colour} waterproof rider jacket with quilted inside. Sizes S-XXL, Rs. 2,950, Cash on Delivery island-wide in 3 days.`;
  return { title, description, openGraph: { title, description, images: [product.images[0].url] } };
}

export function generateStaticParams() {
  return Object.keys(fallback).map((slug) => ({ slug }));
}

async function getProduct(slug: string): Promise<ProductData | null> {
  try {
    const { db } = await import("@/lib/db");
    const product = await db.product.findUnique({
      where: { slug },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        variants: { where: { isActive: true } },
      },
    });
    if (!product || product.status !== "active") return fallback[slug] ?? null;
    const sizeOrder = ["S", "M", "L", "XL", "XXL"];
    return {
      slug: product.slug,
      name: product.name,
      colour: product.subtitle ?? "",
      priceLkr: product.variants[0]?.priceLkr ?? 2950,
      sizes: product.variants.map((variant: (typeof product.variants)[number]) => variant.size).sort((a: string, b: string) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b)),
      stock: product.variants.reduce((sum: number, variant: (typeof product.variants)[number]) => sum + variant.stockQuantity, 0),
      images: product.images.map((image: (typeof product.images)[number]) => ({
        url: image.url,
        alt: image.altText,
        label: image.viewType.charAt(0).toUpperCase() + image.viewType.slice(1),
      })),
    };
  } catch {
    return fallback[slug] ?? null;
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  return (
    <main className="flex-1 bg-[#f6f3ec]">
      <ProductBuyBox product={product} />
    </main>
  );
}
