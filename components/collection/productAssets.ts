import type { Card } from "@/components/ShopSection";

export type ProductView = {
  id: "front" | "side" | "back" | "inside";
  label: string;
  image: string;
  alt: string;
};

/**
 * Verified frontend-only asset mapping (Phase 02).
 *
 * Every path below was checked against public/images/products/ in the
 * repository and confirmed to be a transparent cutout of that exact
 * product. Slugs not listed here fall back to the card's own image, so
 * no view is ever fabricated for a product we have no photo of.
 * The pink/black interior photo is an opaque JPG, so it is omitted
 * rather than shown as a white rectangle inside the dark showroom.
 */
const VIEW_ASSETS: Record<string, Partial<Record<ProductView["id"], string>>> = {
  "olive-green-premium-rider-jacket": {
    front: "/images/products/olive-green-jacket/front-cutout.webp",
    side: "/images/products/olive-green-jacket/side.webp",
    back: "/images/products/olive-green-jacket/back.webp",
    inside: "/images/products/olive-green-jacket/inside.webp",
  },
  "red-grey-premium-rider-jacket": {
    front: "/images/products/red-grey-jacket/front-cutout.webp",
    back: "/images/products/red-grey-jacket/back.webp",
  },
  "blue-black-premium-rider-jacket": {
    front: "/images/products/blue-black-jacket/front-cutout.webp",
    back: "/images/products/blue-black-jacket/back.webp",
  },
  "beige-navy-blue-premium-rider-jacket": {
    front: "/images/products/beige-navy-blue-premium-rider-jacket/front-1797501198517.webp",
    side: "/images/products/beige-navy-blue-premium-rider-jacket/side-1797501201151.webp",
    back: "/images/products/beige-navy-blue-premium-rider-jacket/back-1797501199905.webp",
    inside: "/images/products/beige-navy-blue-premium-rider-jacket/inside-1797501202241.webp",
  },
  "charcoal-silver-khaki-premium-rider-jacket": {
    front: "/images/products/charcoal-silver-khaki-premium-rider-jacket/front-1797919858955.webp",
    side: "/images/products/charcoal-silver-khaki-premium-rider-jacket/side-1797919862014.webp",
    back: "/images/products/charcoal-silver-khaki-premium-rider-jacket/back-1797919860547.webp",
    inside: "/images/products/charcoal-silver-khaki-premium-rider-jacket/inside-1797919863321.webp",
  },
  "maroon-charcoal-premium-rider-jacket": {
    front: "/images/products/maroon-charcoal-premium-rider-jacket/front-1797501455649.webp",
    side: "/images/products/maroon-charcoal-premium-rider-jacket/side-1797501458118.webp",
    back: "/images/products/maroon-charcoal-premium-rider-jacket/back-1797501456951.webp",
    inside: "/images/products/maroon-charcoal-premium-rider-jacket/inside-1797501459407.webp",
  },
  "pink-black-premium-rider-jacket": {
    front: "/images/products/pink-black-premium-rider-jacket/front-1798602186771.webp",
    side: "/images/products/pink-black-premium-rider-jacket/side-1798602189716.webp",
    back: "/images/products/pink-black-premium-rider-jacket/back-1798602188337.webp",
  },
  "silver-gray-charcoal-premium-rider-jacket": {
    front: "/images/products/silver-gray-charcoal-premium-rider-jacket/front-1797501001249.webp",
    side: "/images/products/silver-gray-charcoal-premium-rider-jacket/side-1797501003754.webp",
    back: "/images/products/silver-gray-charcoal-premium-rider-jacket/back-1797501002672.webp",
    inside: "/images/products/silver-gray-charcoal-premium-rider-jacket/inside-1797501006927.webp",
  },
  "silver-grey-charcoal-premium-rider-jacket": {
    front: "/images/products/silver-gray-charcoal-premium-rider-jacket/front-1797501001249.webp",
    side: "/images/products/silver-gray-charcoal-premium-rider-jacket/side-1797501003754.webp",
    back: "/images/products/silver-gray-charcoal-premium-rider-jacket/back-1797501002672.webp",
    inside: "/images/products/silver-gray-charcoal-premium-rider-jacket/inside-1797501006927.webp",
  },
};

const VIEW_ORDER: { id: ProductView["id"]; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "side", label: "Side" },
  { id: "back", label: "Back" },
  { id: "inside", label: "Inside" },
];

export function getProductViews(card: Card): ProductView[] {
  const assets = VIEW_ASSETS[card.slug];
  if (!assets) {
    return [{ id: "front", label: "Front", image: card.image, alt: card.alt }];
  }
  const colour = card.colour || card.name;
  return VIEW_ORDER.filter(({ id }) => assets[id]).map(({ id, label }) => ({
    id,
    label,
    image: assets[id] as string,
    alt:
      id === "inside"
        ? `${card.name} in ${colour}, quilted inside view`
        : `${card.name} in ${colour}, ${label.toLowerCase()} view`,
  }));
}

const SIZE_ORDER = ["S", "M", "L", "XL", "XXL", "3XL", "4XL"];

/** Display-only sort on a copied array; source data is never mutated. */
export function sortedSizes(sizes: string[]): string[] {
  return [...sizes].sort((a, b) => {
    const ai = SIZE_ORDER.indexOf(a.toUpperCase());
    const bi = SIZE_ORDER.indexOf(b.toUpperCase());
    if (ai === -1 && bi === -1) return a.localeCompare(b);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
}

/** Same Sri Lankan price formatting the existing cards use. */
export function formatPrice(priceLkr: number): string {
  return `Rs. ${priceLkr.toLocaleString("en-LK")}`;
}
