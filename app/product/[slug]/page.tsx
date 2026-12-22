import { notFound } from "next/navigation";
import { unstable_cache } from "next/cache";
import ProductBuyBox, { type ProductData } from "@/components/ProductBuyBox";

const SITE = "https://www.jacketjunction.store";

type SeoProduct = ProductData & { description?: string; sku?: string; seoTitle?: string };

const fallback: Record<string, SeoProduct> = {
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

function absolute(url: string) {
  return url.startsWith("http") ? url : `${SITE}${url.startsWith("/") ? "" : "/"}${url}`;
}

function productTitle(product: SeoProduct) {
  if (product.seoTitle?.trim()) return product.seoTitle.trim().replace(/\s*\|\s*Jacket Junction\s*$/i, "");
  const colour = product.colour ? `${product.colour} ` : "";
  return `${colour}${product.name} — Rs. ${product.priceLkr.toLocaleString("en-LK")}`;
}

function productDescription(product: SeoProduct) {
  const own = product.description?.trim();
  if (own) return own.length > 160 ? `${own.slice(0, 157).trimEnd()}…` : own;
  const colour = product.colour ? `${product.colour} ` : "";
  const sizes = product.sizes.length ? `Sizes ${product.sizes[0]}-${product.sizes[product.sizes.length - 1]}, ` : "";
  return `${colour}waterproof rider jacket with quilted inside. ${sizes}Rs. ${product.priceLkr.toLocaleString("en-LK")}, Cash on Delivery island-wide in 3 days.`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  const title = productTitle(product);
  const description = productDescription(product);
  const url = `${SITE}/product/${product.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website" as const, title, description, url, images: product.images.map((image) => absolute(image.url)) },
  };
}

export async function generateStaticParams() {
  try {
    const { db } = await import("@/lib/db");
    const products = await db.product.findMany({ where: { status: "active" }, select: { slug: true } });
    if (products.length > 0) return products.map((product: (typeof products)[number]) => ({ slug: product.slug }));
  } catch {
    // Database unavailable at build: prerender the known jackets;
    // other slugs still render on demand (dynamicParams default).
  }
  return Object.keys(fallback).map((slug) => ({ slug }));
}

async function fetchProduct(slug: string): Promise<SeoProduct | null> {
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
    const variants = [...product.variants].sort(
      (a: (typeof product.variants)[number], b: (typeof product.variants)[number]) =>
        sizeOrder.indexOf(a.size) - sizeOrder.indexOf(b.size),
    );
    return {
      slug: product.slug,
      name: product.name,
      colour: product.subtitle ?? variants[0]?.colour ?? "",
      priceLkr: variants[0]?.priceLkr ?? 2950,
      sizes: variants.map((variant: (typeof variants)[number]) => variant.size),
      stock: variants.reduce((sum: number, variant: (typeof variants)[number]) => sum + variant.stockQuantity, 0),
      images: product.images.map((image: (typeof product.images)[number]) => ({
        url: image.url,
        alt: image.altText,
        label: image.viewType.charAt(0).toUpperCase() + image.viewType.slice(1),
      })),
      description: product.seoDescription ?? product.description ?? undefined,
      seoTitle: product.seoTitle ?? undefined,
      sku: variants[0]?.sku,
    };
  } catch {
    return fallback[slug] ?? null;
  }
}

// Cache product data for 60 seconds like the shop cards, so product
// pages (especially jackets added in admin) are not waiting on a live
// Supabase query for every visitor. Admin add/edit revalidates the
// "product-cards" tag and the product path, so changes show at once.
// Checkout still checks live stock in its own transaction.
const getProduct = unstable_cache(fetchProduct, ["jacket-junction-product"], {
  revalidate: 60,
  tags: ["product-cards"],
});

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const url = `${SITE}/product/${product.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.colour ? `${product.colour} ` : ""}${product.name}`,
    description: productDescription(product),
    image: product.images.map((image) => absolute(image.url)),
    ...(product.sku ? { sku: product.sku } : {}),
    ...(product.colour ? { color: product.colour } : {}),
    brand: { "@type": "Brand", name: "Jacket Junction" },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "LKR",
      price: product.priceLkr,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "Jacket Junction", url: SITE },
    },
  };
  return (
    <main className="flex-1 bg-[#f6f3ec]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductBuyBox product={product} />
    </main>
  );
}
