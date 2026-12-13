"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    id: "olive",
    colour: "Olive Green",
    line1: "OWN",
    line2: "THE",
    line3: "ROAD",
    description: "Waterproof. Quilted inside. Made for Sri Lankan roads.",
    image: "/images/products/olive-green-jacket/front-cutout.webp",
    alt: "Premium Rider Jacket in olive green, front view",
    glow: "rgba(100,107,63,0.55)",
    dot: "#646b3f",
  },
  {
    id: "red",
    colour: "Red + Slate Grey",
    line1: "BE",
    line2: "SEEN",
    line3: "ALWAYS",
    description: "Bold colour. Reflective stripe. Ride with confidence.",
    image: "/images/products/red-grey-jacket/front-cutout.webp",
    alt: "Rider jacket in red and slate grey, front view",
    glow: "rgba(190,30,45,0.50)",
    dot: "#c81e2b",
  },
  {
    id: "blue",
    colour: "Blue + Black",
    line1: "CHASE",
    line2: "THE",
    line3: "SKY",
    description: "Fresh colour. Warm quilted inside. Pockets for every ride.",
    image: "/images/products/blue-black-jacket/front-cutout.webp",
    alt: "Rider jacket in blue and black, front view",
    glow: "rgba(0,140,220,0.45)",
    dot: "#0090dc",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const slide = slides[index];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      4000,
    );
    return () => clearInterval(timer);
  }, [paused, index]);

  const go = (next: number) =>
    setIndex(((next % slides.length) + slides.length) % slides.length);

  return (
    <section
      className="relative overflow-hidden bg-[#0b0b0c] text-[#f6f3ec]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(event) => {
        if (touchX.current !== null) {
          const delta = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
        }
        touchX.current = null;
        setPaused(false);
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 72% 45%, ${slide.glow}, transparent 42%), linear-gradient(180deg,#101114 0%,#0b0b0c 100%)`,
        }}
      />

      <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Jacket Junction home">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-[#c6a15b] font-[family-name:var(--font-archivo)] text-sm font-black text-[#c6a15b]">
            JJ
          </span>
          <span className="font-[family-name:var(--font-archivo)] text-base font-black uppercase tracking-[0.18em] sm:text-lg">
            Jacket<span className="text-[#c6a15b]"> Junction</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/80 md:flex">
          <a className="transition hover:text-white" href="#shop">Shop</a>
          <a className="transition hover:text-white" href="#colours">Colours</a>
          <a className="transition hover:text-white" href="#delivery">Delivery</a>
          <a className="transition hover:text-white" href="#contact">Contact</a>
        </nav>
        <a
          href="https://wa.me/94776978554"
          className="rounded-full border border-white/25 px-4 py-2 text-sm font-bold transition hover:border-[#c6a15b] hover:text-[#c6a15b]"
        >
          WhatsApp
        </a>
      </header>

      <div className="relative mx-auto flex min-h-[calc(100svh-80px)] max-w-7xl flex-col items-center justify-center px-5 pb-14 pt-2 text-center sm:px-8">
        <div className="relative z-0">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.35em] text-[#c6a15b]">
            Premium Rider Jackets · Sri Lanka
          </p>

          {/* Editorial layering: giant headline behind, jacket cutout centred over it. */}
          <h1
            key={slide.id}
            className="hero-headline font-[family-name:var(--font-archivo)] text-[clamp(4rem,13vw,11rem)] font-black uppercase leading-[0.88] tracking-tight"
          >
            <span className="block">{slide.line1}</span>
            <span className="block">{slide.line2}</span>
            <span className="hero-last-word block">{slide.line3}</span>
          </h1>

          <div className="pointer-events-none relative z-10 mx-auto -mt-[clamp(6rem,16vw,11rem)] aspect-[0.92] w-full max-w-[520px]">
          {slides.map((item, itemIndex) => (
            <Image
              key={item.id}
              src={item.image}
              alt={item.alt}
              fill
              priority={itemIndex === 0}
              sizes="(max-width: 1024px) 90vw, 560px"
              className={`hero-jacket object-contain drop-shadow-[0_35px_45px_rgba(0,0,0,0.65)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                itemIndex === index
                  ? "translate-x-0 scale-100 opacity-100"
                  : "pointer-events-none translate-x-10 scale-95 opacity-0"
              }`}
            />
          ))}
        </div>

          <div key={`${slide.id}-copy`} className="hero-copy relative z-20 mx-auto -mt-8 max-w-md">
            <p className="text-lg font-bold">{slide.colour}</p>
            <p className="mt-1 text-white/70">{slide.description}</p>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-white/60">
              From <span className="text-xl font-black tracking-normal text-[#c6a15b]">Rs. 2,950</span>
            </p>
          </div>

          <div className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#shop"
              className="rounded-full bg-[#c6a15b] px-7 py-3.5 font-black text-black transition hover:bg-[#d8b878]"
            >
              Shop Now
            </a>
            <a
              href={`https://wa.me/94776978554?text=${encodeURIComponent(`Hi Jacket Junction, I want the ${slide.colour} jacket`)}`}
              className="rounded-full border border-white/30 px-7 py-3.5 font-bold transition hover:border-white"
            >
              Order on WhatsApp
            </a>
          </div>

          <div className="relative z-20 mt-7 flex items-center justify-center gap-3" id="colours">
            {slides.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.colour} jacket`}
                aria-pressed={itemIndex === index}
                onClick={() => go(itemIndex)}
                className={`h-9 w-9 rounded-full border-2 p-1 transition ${
                  itemIndex === index ? "border-[#c6a15b] scale-110" : "border-white/25 hover:border-white/60"
                }`}
              >
                <span className="block h-full w-full rounded-full" style={{ background: item.dot }} />
              </button>
            ))}
            <span className="ml-2 text-sm text-white/60">{index + 1} / {slides.length}</span>
          </div>

          <div className="relative z-20 mx-auto mt-5 flex w-full max-w-xs gap-2" aria-hidden>
            {slides.map((item, itemIndex) => (
              <span key={item.id} className="h-1 flex-1 overflow-hidden rounded bg-white/15">
                {itemIndex === index && (
                  <span
                    key={`${slide.id}-${paused}`}
                    className="hero-progress block h-full bg-[#c6a15b]"
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </span>
            ))}
          </div>
        </div>

      </div>

      <div
        id="delivery"
        className="relative z-20 border-t border-white/10 bg-black/40 backdrop-blur"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-2 px-5 py-4 text-center text-sm font-semibold text-white/85 sm:grid-cols-3 sm:px-8">
          <p>Cash on Delivery</p>
          <p>Island-wide delivery Rs. 400</p>
          <p>Delivered in 3 days</p>
        </div>
      </div>
    </section>
  );
}
