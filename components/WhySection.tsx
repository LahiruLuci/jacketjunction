"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const chapters = [
  { title: "Waterproof outside", text: "Rain comes, road gets wet. Your jacket is made for Sri Lanka riding weather.", image: "/images/products/olive-green-jacket/front.webp", alt: "Olive green jacket front view" },
  { title: "Quilted warm inside", text: "Open the jacket and see the real quilted inside. Warm, soft and comfortable on long rides.", image: "/images/products/olive-green-jacket/inside.webp", alt: "Olive green jacket quilted inside" },
  { title: "Pockets where you need them", text: "Phone, wallet and small things stay close. Everything you carry has a place.", image: "/images/products/olive-green-jacket/side.webp", alt: "Olive green jacket side view" },
  { title: "Pay cash at your door", text: "Rs. 2,950 jacket + Rs. 400 delivery. Island-wide in 3 days. Cash on Delivery, no card needed.", image: "/images/products/olive-green-jacket/back.webp", alt: "Olive green jacket back view" },
];

export default function WhySection() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why" className="w-full overflow-x-hidden bg-[#0b0b0c] text-[#f6f3ec]">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[#c6a15b]">Why Jacket Junction</p>
        <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-archivo)] text-4xl font-black uppercase leading-none sm:text-6xl">
          Built for the road<span className="text-[#c6a15b]">.</span>
        </h2>

        <div className="mt-10 grid min-w-0 gap-8 lg:grid-cols-2">
          <div className="sticky top-20 z-10 self-start lg:top-24">
            <div className="relative aspect-[4/3] w-full sm:aspect-square overflow-hidden rounded-[2rem] bg-white">
              {chapters.map((chapter, index) => (
                <Image key={chapter.image} src={chapter.image} alt={chapter.alt} fill sizes="(max-width:1024px) 100vw, 50vw" className={`object-contain transition-all duration-700 ${index === active ? "scale-100 opacity-100" : "scale-95 opacity-0"}`} />
              ))}
              <span className="absolute bottom-5 left-5 rounded-full bg-black/85 px-3 py-1 text-xs font-black uppercase tracking-wider text-white">
                {active + 1} / {chapters.length} · {chapters[active].title}
              </span>
            </div>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/15">
              <div className="h-full bg-[#c6a15b] transition-all duration-500" style={{ width: `${((active + 1) / chapters.length) * 100}%` }} />
            </div>
            <div className="mt-4 flex gap-2">
              {chapters.map((chapter, index) => (
                <button key={chapter.title} type="button" aria-label={`Go to ${chapter.title}`} onClick={() => refs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" })} className={`h-2.5 rounded-full transition-all ${index === active ? "w-10 bg-[#c6a15b]" : "w-2.5 bg-white/30"}`} />
              ))}
            </div>
          </div>

          <div className="min-w-0">
            {chapters.map((chapter, index) => (
              <article key={chapter.title} data-index={index} ref={(element) => { refs.current[index] = element; }} className="flex min-h-[55svh] flex-col justify-center border-b border-white/10 py-10 lg:min-h-[70svh]">
                <p className="font-[family-name:var(--font-archivo)] text-sm font-black text-[#c6a15b]">0{index + 1}</p>
                <h3 className={`mt-3 font-[family-name:var(--font-archivo)] text-3xl font-black uppercase leading-tight transition sm:text-5xl ${index === active ? "text-white" : "text-white/35"}`}>{chapter.title}</h3>
                <p className={`mt-4 max-w-md text-lg leading-relaxed transition ${index === active ? "text-white/75" : "text-white/30"}`}>{chapter.text}</p>
              </article>
            ))}
            <div className="flex flex-wrap gap-3 py-10">
              <a href="#shop" className="rounded-full bg-[#c6a15b] px-6 py-3.5 font-black uppercase text-black transition hover:bg-white">Shop Jackets</a>
              <a href="https://wa.me/94776978554" className="rounded-full border border-white/25 px-6 py-3.5 font-black uppercase transition hover:border-[#c6a15b] hover:text-[#c6a15b]">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
