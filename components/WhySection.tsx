"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const chapters = [
  { title: "Waterproof outside", body: "Rain on the road does not end your ride. The waterproof shell keeps you covered when Sri Lanka weather changes fast.", pill: "Waterproof shell", image: "/images/products/olive-green-jacket/front-cutout.webp", alt: "Olive green jacket", cutout: true },
  { title: "Quilted warm inside", body: "Open it and see the real quilted inside. Warm and comfortable for early morning and night rides.", pill: "Quilted inside", image: "/images/products/olive-green-jacket/inside.webp", alt: "Quilted jacket inside", cutout: false },
  { title: "Pockets where you need them", body: "Phone, wallet and small things stay close and safe while you ride.", pill: "Pockets for essentials", image: "/images/products/olive-green-jacket/side.webp", alt: "Olive green jacket side view", cutout: false },
  { title: "Pay when it arrives", body: "Order today, pay cash at your door. No card, no advance payment, no stress.", pill: "Rs. 2,950 + Rs. 400 delivery · COD", image: "/images/products/red-grey-jacket/front-cutout.webp", alt: "Red and grey jacket", cutout: true },
];

export default function WhySection() {
  const [progress, setProgress] = useState(0);
  const wrapRef = useRef<HTMLElement | null>(null);
  const active = Math.min(3, Math.floor(progress * 4));

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(1, total))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const goTo = (index: number) => {
    const el = wrapRef.current; if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + total * (index / 4 + 0.06), behavior: "smooth" });
  };

  return (
    <section id="why" className="w-full overflow-x-clip bg-[#0b0b0c] text-[#f6f3ec]">
      <div ref={(el) => { wrapRef.current = el; }} className="relative h-[380vh]">
        <div className="sticky top-0 flex h-[100svh] min-h-[520px] flex-col justify-center overflow-hidden px-5 pb-24 pt-24 sm:px-10 lg:px-16">
          <span aria-hidden className="pointer-events-none absolute -right-4 top-16 select-none font-[family-name:var(--font-archivo)] text-[clamp(120px,22vw,300px)] font-black leading-none text-transparent" style={{ WebkitTextStroke: "1px #2c2c2e" }}>WHY</span>

          <div className="relative grid min-w-0 items-center gap-6 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="order-2 min-w-0 lg:order-1">
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#c6a15b]">Why Jacket Junction</p>
              <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-[34px] font-black leading-none sm:text-6xl lg:text-[72px]">
                Built for the <span className="text-[#c6a15b]">ride.</span>
              </h2>
              <div className="relative mt-6 min-h-[158px] sm:min-h-[168px]">
                {chapters.map((chapter, index) => (
                  <article key={chapter.title} className={`absolute inset-0 transition-all duration-500 ${index === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
                    <p className="font-[family-name:var(--font-archivo)] text-sm font-black text-[#c6a15b]">0{index + 1} / 04</p>
                    <h3 className="mt-2 font-[family-name:var(--font-archivo)] text-2xl font-black sm:text-4xl">{chapter.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-white/70">{chapter.body}</p>
                    <p className="mt-4 inline-block rounded-full border border-[#c6a15b]/50 px-4 py-1.5 text-sm font-bold text-[#c6a15b]">{chapter.pill}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="relative order-1 mx-auto h-[38svh] w-full max-w-[560px] lg:order-2 lg:h-[min(72vh,640px)]">
              <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.28),transparent_65%)]" />
              {chapters.map((chapter, index) => (
                <div key={chapter.image} className={`absolute inset-0 transition-all duration-500 ${index === active ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3.5 scale-95 opacity-0"}`}>
                  <Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width:1024px) 90vw, 45vw" className={chapter.cutout ? "object-contain drop-shadow-[0_34px_34px_rgba(0,0,0,0.55)]" : "rounded-3xl object-cover"} />
                </div>
              ))}
            </div>
          </div>

          <div className="absolute inset-x-5 bottom-6 flex items-center gap-4 sm:inset-x-10 lg:inset-x-16">
            <span className="hidden text-[10px] font-black uppercase tracking-[0.35em] text-white/50 sm:block">Scroll</span>
            <div className="h-[3px] min-w-0 flex-1 overflow-hidden rounded-full bg-white/15">
              <div className="h-full bg-[#c6a15b]" style={{ width: `${8 + progress * 92}%` }} />
            </div>
            <div className="flex shrink-0 gap-2">
              {chapters.map((chapter, index) => (
                <button key={chapter.title} type="button" aria-label={`Chapter ${index + 1}: ${chapter.title}`} onClick={() => goTo(index)} className={`flex h-10 w-10 items-center justify-center rounded-full border font-[family-name:var(--font-archivo)] text-sm font-black transition ${index === active ? "border-[#c6a15b] bg-[#c6a15b] text-black" : "border-white/25 text-white/70 hover:border-[#c6a15b]"}`}>{index + 1}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-12 sm:px-8">
        <p className="font-[family-name:var(--font-archivo)] text-2xl font-black sm:text-3xl">Three colours. Sizes S–XXL. <span className="text-[#c6a15b]">One price: Rs. 2,950.</span></p>
        <a href="https://wa.me/94776978554?text=Hi%20Jacket%20Junction%2C%20I%20want%20to%20order%20a%20jacket" className="w-full rounded-full bg-[#c6a15b] px-7 py-4 text-center font-black uppercase text-black transition hover:bg-white sm:w-auto">Order on WhatsApp</a>
      </div>
    </section>
  );
}
