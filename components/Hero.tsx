"use client";
import { useCart } from "@/lib/cart";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    id: "olive",
    colour: "Olive Green",
    line1: "OWN THE",
    line2: "ROAD",
    description: "Waterproof outside. Quilted warm inside. Pockets for everything you carry.",
    image: "/images/products/olive-green-jacket/front-cutout.webp",
    alt: "Premium Rider Jacket in olive green, front view",
    glow: "rgba(100,107,63,0.50)",
    dot: "#646b3f",
  },
  {
    id: "red",
    colour: "Red + Slate Grey",
    line1: "BE SEEN",
    line2: "ALWAYS",
    description: "Bold colour. Reflective stripe. Ride with confidence, day and night.",
    image: "/images/products/red-grey-jacket/front-cutout.webp",
    alt: "Rider jacket in red and slate grey, front view",
    glow: "rgba(190,30,45,0.45)",
    dot: "#c81e2b",
  },
  {
    id: "blue",
    colour: "Blue + Black",
    line1: "CHASE THE",
    line2: "SKY",
    description: "Fresh colour. Quilted warm inside. Pockets for every ride.",
    image: "/images/products/blue-black-jacket/front-cutout.webp",
    alt: "Rider jacket in blue and black, front view",
    glow: "rgba(0,140,220,0.40)",
    dot: "#0090dc",
  },
];

export default function Hero() {
  const cart = useCart();
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const slide = slides[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      4000,
    );
    return () => clearInterval(timer);
  }, [index]);

  const go = (next: number) =>
    setIndex(((next % slides.length) + slides.length) % slides.length);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-[1500px] items-center justify-between bg-[#0b0b0c]/85 px-4 py-3 backdrop-blur-md sm:px-8 sm:py-4">
        <a href="#" aria-label="Jacket Junction home" className="leading-none">
          <span className="font-[family-name:var(--font-archivo)] text-base font-black uppercase tracking-tight sm:text-2xl">
            Jacket<span className="text-[#c6a15b]">Junction</span>
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.45em] text-white/70">Sri Lanka</span>
        </a>
        <nav className="hidden items-center gap-9 text-sm font-semibold text-white/85 md:flex">
          <a className="transition hover:text-white" href="#shop">Shop</a>
          <a className="transition hover:text-white" href="#sizes">Sizes</a>
          <a className="transition hover:text-white" href="#delivery">Delivery</a>
          <a className="transition hover:text-white" href="#contact">Contact</a>
        </nav>
        <a href="#shop" className="shrink-0 whitespace-nowrap rounded-full border border-white/25 px-3 py-1.5 text-xs font-bold transition hover:border-[#c6a15b] hover:text-[#c6a15b] sm:px-5 sm:py-2.5 sm:text-sm">
          Cart · {cart.count}
        </a>
      </header>
    <section
      className="relative flex min-h-svh flex-col overflow-hidden pt-16 sm:pt-20 bg-[#0b0b0c] text-[#f6f3ec]"
      onTouchStart={(event) => { touchX.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchX.current !== null) {
          const delta = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
        }
        touchX.current = null;
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 transition-all duration-1000"
        style={{ background: `radial-gradient(circle at 50% 55%, ${slide.glow}, transparent 45%), linear-gradient(180deg,#101114 0%,#0b0b0c 100%)` }}
      />


      <div className="relative mx-auto w-full max-w-[1500px] flex-1 px-5 sm:px-8">
        <h1
          key={slide.id}
          className="hero-headline relative z-0 pt-[2svh] text-center font-[family-name:var(--font-archivo)] text-[clamp(3rem,9.5vw,9rem)] font-black uppercase leading-[0.95] tracking-tight"
        >
          <span className="block">{slide.line1}</span>
          <span className="block">
            <span className="hero-last-word">{slide.line2}</span>
            <span className="ml-3 inline-block h-[0.16em] w-[0.16em] bg-[#c6a15b] align-baseline" aria-hidden />
          </span>
        </h1>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto aspect-[0.92] w-[min(96vw,calc(62svh*0.92),680px)]">
          {slides.map((item, itemIndex) => (
            <Image
              key={item.id}
              src={item.image}
              alt={item.alt}
              fill
              priority={itemIndex === 0}
              sizes="(max-width: 1024px) 96vw, 680px"
              className={`hero-jacket object-contain object-bottom drop-shadow-[0_35px_45px_rgba(0,0,0,0.65)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                itemIndex === index ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"
              }`}
            />
          ))}
        </div>

        <div key={`${slide.id}-copy`} className="hero-copy absolute inset-x-0 bottom-[21svh] z-20 mx-auto max-w-[300px] text-center sm:inset-x-auto sm:bottom-[16svh] sm:left-8 sm:mx-0 sm:max-w-[240px] sm:text-left">
          <p className="flex items-center justify-center gap-3 text-xs font-black uppercase tracking-[0.25em] sm:justify-start sm:text-sm" style={{ color: slide.dot === "#646b3f" ? "#a8b06a" : slide.dot }}>
            <span className="h-px w-8 bg-current" aria-hidden />
            {slide.colour}
          </p>
          <p className="mt-3 hidden text-white/75 sm:block">{slide.description}</p>
        </div>

        <div className="absolute bottom-[24svh] right-3 z-20 grid h-20 w-20 sm:bottom-[15svh] sm:right-10 sm:h-36 sm:w-36 rotate-[-8deg] place-items-center rounded-full bg-[#c6a15b] text-center text-black shadow-2xl sm:right-10 sm:h-36 sm:w-36">
          <p className="leading-tight">
            <span className="block text-[10px] font-black uppercase tracking-[0.25em]">From</span>
            <span className="block font-[family-name:var(--font-archivo)] text-sm font-black sm:text-2xl">Rs. 2,950</span>
            <span className="block text-[10px] font-black uppercase tracking-[0.2em]">S – XXL</span>
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-5 z-20 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <a href="#shop" className="rounded-full bg-[#c6a15b] px-6 py-3 text-sm font-black text-black transition hover:bg-[#d8b878]">Shop Now</a>
            <a
              href={`https://wa.me/94776978554?text=${encodeURIComponent(`Hi Jacket Junction, I want the ${slide.colour} jacket`)}`}
              className="rounded-full border border-white/30 bg-black/40 px-6 py-3 text-sm font-bold backdrop-blur transition hover:border-white"
            >
              WhatsApp Order
            </a>
          </div>
          <div className="flex items-center gap-2.5" id="colours">
            {slides.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.colour} jacket`}
                aria-pressed={itemIndex === index}
                onClick={() => go(itemIndex)}
                className={`h-8 w-8 rounded-full border-2 p-1 transition ${itemIndex === index ? "scale-110 border-[#c6a15b]" : "border-white/25 hover:border-white/60"}`}
              >
                <span className="block h-full w-full rounded-full" style={{ background: item.dot }} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div id="delivery" className="relative z-20 border-t border-white/10 bg-black/40 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2 px-5 py-3 text-center text-xs font-semibold text-white/85 sm:px-8 sm:text-sm">
          <p>Cash on Delivery</p>
          <p>Delivery Rs. 400</p>
          <p>In 3 days</p>
        </div>
      </div>
    </section>
    </>
  );
}
