import Image from "next/image";
import Link from "next/link";
import { unstable_cache } from "next/cache";
import CollectionGallery from "@/components/collection/CollectionGallery";

export type Card = {
  slug: string;
  name: string;
  colour: string;
  image: string;
  alt: string;
  priceLkr: number;
  sizes: string[];
  stock: number;
  createdAt: string;
};

const fallback: Card[] = [
  { slug: "olive-green-premium-rider-jacket", name: "Premium Rider Jacket", colour: "Olive Green", image: "/images/products/olive-green-jacket/front.webp", alt: "Olive green jacket front view", priceLkr: 2950, sizes: ["S", "M", "L", "XL", "XXL"], stock: 50, createdAt: "2026-12-13T00:00:00.000Z" },
  { slug: "red-grey-premium-rider-jacket", name: "Premium Rider Jacket", colour: "Red + Slate Grey", image: "/images/products/red-grey-jacket/front.webp", alt: "Red and slate grey jacket front view", priceLkr: 2950, sizes: ["S", "M", "L", "XL", "XXL"], stock: 50, createdAt: "2026-12-13T00:00:00.000Z" },
  { slug: "blue-black-premium-rider-jacket", name: "Premium Rider Jacket", colour: "Blue + Black", image: "/images/products/blue-black-jacket/front.webp", alt: "Blue and black jacket front view", priceLkr: 2950, sizes: ["S", "M", "L", "XL", "XXL"], stock: 50, createdAt: "2026-12-13T00:00:00.000Z" },
];

async function fetchCards(): Promise<Card[]> {
  try {
    const { db } = await import("@/lib/db");
    const products = await db.product.findMany({
      where: { status: "active" },
      orderBy: { sortOrder: "asc" },
      include: {
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        variants: { where: { isActive: true }, orderBy: { size: "asc" } },
      },
    });
    if (products.length === 0) return fallback;
    return products.map((product: (typeof products)[number]) => ({
      slug: product.slug,
      name: product.name,
      colour: product.subtitle ?? product.variants[0]?.colour ?? "",
      image: product.images[0]?.url ?? fallback[0].image,
      alt: product.images[0]?.altText ?? product.name,
      priceLkr: product.variants[0]?.priceLkr ?? 2950,
      sizes: product.variants.map((variant: (typeof product.variants)[number]) => variant.size),
      stock: product.variants.reduce((sum: number, variant: (typeof product.variants)[number]) => sum + variant.stockQuantity, 0),
      createdAt: product.createdAt instanceof Date ? product.createdAt.toISOString() : String(product.createdAt),
    }));
  } catch {
    return fallback;
  }
}

// Product cards change rarely; cache the database query for 60 seconds so
// homepage and shop visitors are not waiting on Supabase on every request.
// Checkout still checks live stock in its own transaction before ordering.
export const getCards = unstable_cache(fetchCards, ["jacket-junction-product-cards"], {
  revalidate: 60,
  tags: ["product-cards"],
});

export function ShopSectionSkeleton() {
  return (
    <section id="shop" className="bg-[#080909] text-[#f5f2eb]" aria-busy="true" aria-label="Loading jackets">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.38em] text-[#d4af68]">The Collection</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-[family-name:var(--font-archivo)] text-5xl font-black uppercase leading-[0.96] sm:text-7xl">
            Find Your<br /><span className="text-[#d4af68]">Ride.</span>
          </h2>
          <p className="max-w-sm text-[#a5a7aa]">Explore our signature rider jackets and find the colour that suits your ride.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <div key={index} className="animate-pulse overflow-hidden rounded-md border border-white/10 bg-[#191b1d]" style={{ animationDelay: `${index * 150}ms` }}>
              <div className="aspect-[4/5] bg-[radial-gradient(58%_44%_at_50%_30%,rgba(255,229,183,0.14),transparent_70%)] bg-[#101112]" />
              <div className="space-y-3 border-t border-white/10 p-5">
                <div className="h-3 w-1/3 rounded bg-white/10" />
                <div className="h-6 w-3/4 rounded bg-white/10" />
                <div className="h-8 w-1/2 rounded bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductCards({ cards, dense = false }: { cards: Card[]; dense?: boolean }) {
  return (
        <div className={dense ? "grid gap-4 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
          {cards.map((card) => (
            <article key={card.slug} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
              <Link href={`/product/${card.slug}`} className="relative block aspect-square overflow-hidden bg-white">
                <Image src={card.image} alt={card.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain transition duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-xs font-black uppercase tracking-wider text-white">
                  {card.stock > 0 ? "In stock" : "Sold out"}
                </span>
              </Link>
              <div className={dense ? "p-3 sm:p-5" : "p-5"}>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#8a6d35]">{card.colour}</p>
                <h3 className={`mt-1 font-[family-name:var(--font-archivo)] font-black uppercase ${dense ? "text-sm sm:text-xl" : "text-xl"}`}>{card.name}</h3>
                <p className="mt-2 text-sm text-black/60">Sizes {card.sizes.join(" · ")}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <p className={`font-[family-name:var(--font-archivo)] font-black ${dense ? "text-base sm:text-2xl" : "text-2xl"}`}>Rs. {card.priceLkr.toLocaleString("en-LK")}</p>
                  <Link href={`/product/${card.slug}`} className={`rounded-full bg-black font-black text-white transition hover:bg-[#c6a15b] hover:text-black ${dense ? "px-3 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm" : "px-5 py-2.5 text-sm"}`}>View Jacket</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
  );
}

export default async function ShopSection() {
  const cards = (await getCards()).slice(0, 3);
  return <CollectionGallery cards={cards} />;
}
