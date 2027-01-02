/**
 * Phase 03 — verified static presentation data for the product
 * inspection experience. One jacket only (Olive Green), real existing
 * photographs, honest copy. No database data, no fabricated details.
 *
 * A fifth "Reflective Details" feature is deliberately omitted: the
 * chest stripe is visible in the photography, but nothing in the
 * codebase or product copy verifies that it is reflective material.
 */

export type Feature = {
  id: string;
  number: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  /** CSS transform-origin for the detail crop of the real photo. */
  origin: string;
  /** Detail crop magnification (1 = full photograph). */
  scale: number;
  viewLabel: string;
};

export const FULL_JACKET = {
  image: "/images/products/olive-green-jacket/front-cutout.webp",
  alt: "Olive Green Premium Rider Jacket, front view",
  viewLabel: "Olive Green — Front",
};

export const FEATURES: Feature[] = [
  {
    id: "outer-fabric",
    number: "01",
    title: "Outer Fabric",
    body: "A smooth outer layer designed for everyday rides and changing weather conditions.",
    image: "/images/products/olive-green-jacket/front-cutout.webp",
    alt: "Close-up of the olive green jacket outer fabric and chest stitching",
    origin: "34% 30%",
    scale: 2.1,
    viewLabel: "Detail — Outer Fabric",
  },
  {
    id: "quilted-interior",
    number: "02",
    title: "Quilted Interior",
    body: "A soft quilted lining that adds warmth during early mornings and cooler evening rides.",
    image: "/images/products/olive-green-jacket/inside.webp",
    alt: "Olive green jacket opened to show the black quilted interior lining",
    origin: "50% 50%",
    scale: 1,
    viewLabel: "Olive Green — Interior",
  },
  {
    id: "practical-pockets",
    number: "03",
    title: "Practical Pockets",
    body: "Convenient storage for your everyday essentials, including your phone, wallet and keys.",
    image: "/images/products/olive-green-jacket/front-cutout.webp",
    alt: "Close-up of the olive green jacket front pocket",
    origin: "66% 72%",
    scale: 2.2,
    viewLabel: "Detail — Front Pocket",
  },
  {
    id: "collar-finishing",
    number: "04",
    title: "Collar & Finishing",
    body: "Take a closer look at the collar, seams and finishing details.",
    image: "/images/products/olive-green-jacket/front-cutout.webp",
    alt: "Close-up of the olive green jacket collar and finishing",
    origin: "50% 13%",
    scale: 2.3,
    viewLabel: "Detail — Collar",
  },
  {
    id: "bottom-hem",
    number: "05",
    title: "Bottom Hem",
    body: "See the stitching along the lower edge of the jacket.",
    image: "/images/products/olive-green-jacket/front-cutout.webp",
    alt: "Close-up of the olive green jacket’s lower hem and stitching",
    // At 3x, move the marker at y=93% to 55% of the crop.
    origin: "50% 112%",
    scale: 3,
    viewLabel: "Detail — Bottom Hem",
  },
];

/**
 * Hotspots sit on the front photograph only. Coordinates are
 * percentages of the rendered image box, whose aspect ratio matches
 * the source photo (1312 × 1199), so they stay attached to the same
 * physical feature at every screen size. There is no interior
 * hotspot: the lining is not visible from the front.
 */
export const HOTSPOTS: {
  featureId: string;
  label: string;
  x: number;
  y: number;
}[] = [
  { featureId: "collar-finishing", label: "Inspect the collar", x: 50, y: 11 },
  { featureId: "outer-fabric", label: "Inspect the outer fabric", x: 34, y: 27 },
  { featureId: "outer-fabric", label: "Inspect the sleeve fabric", x: 85, y: 55 },
  { featureId: "practical-pockets", label: "Inspect the front pocket", x: 66, y: 72 },
  { featureId: "bottom-hem", label: "Inspect the hem finishing", x: 50, y: 93 },
];
