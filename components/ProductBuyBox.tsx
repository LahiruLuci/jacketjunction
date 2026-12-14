"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useCart } from "@/lib/cart";

export type ProductData = {
  slug: string;
  name: string;
  colour: string;
  priceLkr: number;
  sizes: string[];
  stock: number;
  images: { url: string; alt: string; label: string }[];
};

const colours = [
  { slug: "olive-green-premium-rider-jacket", label: "Olive Green", dot: "#646b3f" },
  { slug: "red-grey-premium-rider-jacket", label: "Red + Slate Grey", dot: "#c81e2b" },
  { slug: "blue-black-premium-rider-jacket", label: "Blue + Black", dot: "#0090dc" },
];

export default function ProductBuyBox({ product }: { product: ProductData }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const dragX = useRef<number | null>(null);
  const cart = useCart();
  const addToCart = () => { cart.add({ slug: product.slug, name: product.name, colour: product.colour, size, quantity, priceLkr: product.priceLkr, image: product.images[0].url }); setCartOpen(true); };
  const total = cart.subtotal + 400;

  const turn = (direction: number) =>
    setImageIndex((current) => (current + direction + product.images.length) % product.images.length);

  return (
    <section className="w-full overflow-x-hidden bg-[#f6f3ec] text-[#111111]">
      <header className="fixed inset-x-0 top-0 z-50 flex w-full items-center justify-between bg-[#0b0b0c]/90 px-4 py-3 text-[#f6f3ec] backdrop-blur-md sm:px-8 sm:py-4">
        <Link href="/" aria-label="Jacket Junction home" className="leading-none">
          <span className="font-[family-name:var(--font-archivo)] text-base font-black uppercase tracking-tight sm:text-2xl">Jacket<span className="text-[#c6a15b]">Junction</span></span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.45em] text-white/70">Sri Lanka</span>
        </Link>
        <nav className="hidden items-center gap-9 text-sm font-semibold text-white/85 md:flex">
          <Link className="transition hover:text-white" href="/#shop">Shop</Link>
          <Link className="transition hover:text-white" href="/#sizes">Sizes</Link>
          <Link className="transition hover:text-white" href="/#delivery">Delivery</Link>
          <Link className="transition hover:text-white" href="/#contact">Contact</Link>
        </nav>
        <button type="button" onClick={() => setCartOpen(true)} className="shrink-0 whitespace-nowrap rounded-full border border-white/25 px-3 py-1.5 text-xs font-bold transition hover:border-[#c6a15b] hover:text-[#c6a15b] sm:px-5 sm:py-2.5 sm:text-sm">Cart · {cart.count}</button>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-24 sm:px-8 lg:pb-16">
        <Link href="/#shop" className="text-sm font-bold text-black/60 transition hover:text-black">← Back to shop</Link>

        <div className="mt-6 grid min-w-0 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div
              className="relative aspect-square cursor-grab touch-pan-y select-none overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5 active:cursor-grabbing"
              onPointerDown={(event) => { dragX.current = event.clientX; }}
              onPointerUp={(event) => {
                if (dragX.current !== null && Math.abs(event.clientX - dragX.current) > 40) {
                  turn(event.clientX < dragX.current ? 1 : -1);
                }
                dragX.current = null;
              }}
            >
              {product.images.map((image, index) => (
                <Image
                  key={image.url}
                  src={image.url}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  draggable={false}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={`object-contain transition-all duration-700 ${index === imageIndex ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
                />
              ))}
              <span className="absolute left-5 top-5 rounded-full bg-black px-3 py-1 text-xs font-black uppercase tracking-wider text-white">
                Drag to turn
              </span>
              <span className="absolute bottom-5 right-5 rounded-full bg-black/80 px-3 py-1 text-xs font-bold text-white">
                {product.images[imageIndex]?.label} · {imageIndex + 1}/{product.images.length}
              </span>
            </div>
            <div className="mt-4 flex max-w-full gap-2 overflow-x-auto pb-1 sm:gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image.url}
                  type="button"
                  onClick={() => setImageIndex(index)}
                  aria-label={`Show ${image.label} view`}
                  className={`relative h-16 w-16 shrink-0 overflow-hidden sm:h-20 sm:w-20 rounded-2xl bg-white ring-2 transition ${index === imageIndex ? "ring-[#c6a15b]" : "ring-black/10 hover:ring-black/30"}`}
                >
                  <Image src={image.url} alt="" fill sizes="80px" className="object-contain" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#8a6d35]">{product.colour}</p>
            <h1 className="mt-2 font-[family-name:var(--font-archivo)] text-4xl font-black uppercase leading-none sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 font-[family-name:var(--font-archivo)] text-3xl font-black">
              Rs. {product.priceLkr.toLocaleString("en-LK")}
            </p>
            <p className="mt-1 text-sm font-semibold text-green-700">
              {product.stock > 0 ? "In stock · Cash on Delivery" : "Sold out"}
            </p>

            <p className="mt-7 text-sm font-black uppercase tracking-wider">Colour</p>
            <div className="mt-3 flex gap-3">
              {colours.map((colour) => (
                <Link
                  key={colour.slug}
                  href={`/product/${colour.slug}`}
                  aria-label={colour.label}
                  title={colour.label}
                  className={`h-11 w-11 rounded-full border-2 p-1 transition ${colour.slug === product.slug ? "scale-110 border-[#c6a15b]" : "border-black/15 hover:border-black/40"}`}
                >
                  <span className="block h-full w-full rounded-full" style={{ background: colour.dot }} />
                </Link>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between">
              <p className="text-sm font-black uppercase tracking-wider">Size</p>
              <p className="text-sm text-black/55">Selected: <strong className="text-black">{size}</strong> · <a href="/#sizes" className="font-bold underline">Size guide</a></p>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {product.sizes.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSize(item)}
                  aria-pressed={item === size}
                  className={`rounded-full py-3 font-black transition ${item === size ? "bg-black text-white" : "bg-white ring-1 ring-black/15 hover:ring-black"}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-black uppercase tracking-wider">Quantity</p>
              <div className="flex items-center gap-3">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-10 w-10 rounded-full bg-white font-black ring-1 ring-black/15">−</button>
                <span className="w-6 text-center font-black">{quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(Math.min(10, quantity + 1))} className="h-10 w-10 rounded-full bg-white font-black ring-1 ring-black/15">+</button>
              </div>
            </div>

            <button
              type="button"
              onClick={addToCart}
              className="mt-7 w-full rounded-full bg-black py-4 font-[family-name:var(--font-archivo)] text-base font-black uppercase tracking-wide text-white transition hover:bg-[#c6a15b] hover:text-black"
            >
              Add to Cart
            </button>
            <a
              href={`https://wa.me/94776978554?text=${encodeURIComponent(`Hi Jacket Junction, I want the ${product.colour} Premium Rider Jacket, size ${size}, quantity ${quantity}`)}`}
              className="mt-3 block w-full rounded-full border border-black/20 bg-white py-4 text-center font-black transition hover:border-black"
            >
              Order on WhatsApp
            </a>

            <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs font-bold text-black/70">
              <p className="rounded-2xl bg-white p-3 ring-1 ring-black/5">Cash on Delivery</p>
              <p className="rounded-2xl bg-white p-3 ring-1 ring-black/5">Delivery Rs. 400</p>
              <p className="rounded-2xl bg-white p-3 ring-1 ring-black/5">In 3 days</p>
            </div>

            <ul className="mt-6 space-y-2 text-black/70">
              <li>✓ Waterproof outside</li>
              <li>✓ Quilted warm inside</li>
              <li>✓ Pockets for everything you carry</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 w-full border-t border-black/10 bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <p className="shrink-0 whitespace-nowrap font-[family-name:var(--font-archivo)] text-base font-black sm:text-lg">Rs. {product.priceLkr.toLocaleString("en-LK")}</p>
          <button type="button" onClick={addToCart} className="min-w-0 flex-1 whitespace-nowrap rounded-full bg-black px-3 py-3.5 text-sm font-black uppercase text-white sm:text-base">
            Add to Cart · {size}
          </button>
        </div>
      </div>

      {cartOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50" onClick={() => setCartOpen(false)}>
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-white p-6 text-black" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-archivo)] text-2xl font-black uppercase">Your Cart</h2>
              <button type="button" aria-label="Close cart" onClick={() => setCartOpen(false)} className="h-10 w-10 rounded-full bg-black/5 font-black">×</button>
            </div>
            <div className="mt-6 min-w-0 space-y-4 overflow-y-auto">
              {cart.items.length === 0 ? <p className="text-black/60">Your cart is empty.</p> : cart.items.map((item) => (
                <div key={`${item.slug}-${item.size}`} className="flex min-w-0 gap-3">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#f6f3ec]">
                    <Image src={item.image} alt="" fill sizes="80px" className="object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-black">{item.name}</p>
                    <p className="text-sm text-black/60">{item.colour} · Size {item.size} · Qty {item.quantity}</p>
                    <p className="mt-1 font-black">Rs. {(item.priceLkr * item.quantity).toLocaleString("en-LK")}</p>
                    <button type="button" onClick={() => cart.remove(item.slug, item.size)} className="mt-1 text-sm font-bold text-red-700">Remove</button>
                  </div>
                </div>
              ))}
            </div>
            <dl className="mt-8 space-y-2 border-t border-black/10 pt-5 text-sm">
              <div className="flex justify-between"><dt>Delivery</dt><dd>Rs. 400</dd></div>
              <div className="flex justify-between text-lg font-black"><dt>Total</dt><dd>Rs. {total.toLocaleString("en-LK")}</dd></div>
              <p className="text-black/60">Pay cash when jacket arrives.</p>
            </dl>
            <Link href="/checkout" className="mt-auto block rounded-full bg-black py-4 text-center font-black uppercase text-white transition hover:bg-[#c6a15b] hover:text-black">
              Checkout · Cash on Delivery
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
