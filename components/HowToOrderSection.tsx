"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const steps = [
  { title: "Choose your jacket", body: "Pick your colour — Olive, Red + Grey or Blue + Black — and your size, S to XXL.", image: "/images/products/olive-green-jacket/front-cutout.webp", alt: "Olive green jacket" },
  { title: "Order in one minute", body: "Order on this website, or send us a WhatsApp message. No account needed.", image: "/images/products/red-grey-jacket/front-cutout.webp", alt: "Red and grey jacket" },
  { title: "We confirm with you", body: "We call or WhatsApp you to confirm your order before delivery.", image: "/images/products/blue-black-jacket/front-cutout.webp", alt: "Blue and black jacket" },
  { title: "Pay cash at your door", body: "Delivery island-wide in 3 days. Pay Rs. 3,350 cash when your jacket arrives.", image: "/images/products/olive-green-jacket/front-cutout.webp", alt: "Olive green jacket" },
];

export default function HowToOrderSection() {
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
    <section id="how-to-order" className="w-full bg-[#f6f3ec] text-[#111111]">
      <div ref={(el) => { wrapRef.current = el; }} className="relative h-[360vh]">
        <div className="sticky top-0 flex h-[100svh] min-h-[540px] flex-col justify-center overflow-hidden px-5 pb-24 pt-24 sm:px-10 lg:px-16">
          <span aria-hidden className="pointer-events-none absolute -left-2 top-14 select-none font-[family-name:var(--font-archivo)] text-[clamp(140px,26vw,340px)] font-black leading-none text-black/[0.05]">{active + 1}</span>

          <div className="relative grid min-w-0 items-center gap-4 lg:grid-cols-2 lg:gap-10">
            <div className="relative order-1 mx-auto h-[32svh] w-full max-w-[480px] lg:h-[min(68vh,600px)]">
              {steps.map((step, index) => (
                <div key={index} className={`absolute inset-0 transition-all duration-500 ${index === active ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-95 opacity-0"}`}>
                  <Image src={step.image} alt={step.alt} fill sizes="(max-width:1024px) 85vw, 42vw" className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.25)]" />
                </div>
              ))}
            </div>

            <div className="order-2 min-w-0">
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#8a6d35]">How to Order</p>
              <div className="relative mt-3 min-h-[190px] sm:min-h-[210px]">
                {steps.map((step, index) => (
                  <article key={step.title} className={`absolute inset-0 transition-all duration-500 ${index === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
                    <p className="font-[family-name:var(--font-archivo)] text-sm font-black text-[#8a6d35]">Step 0{index + 1} / 04</p>
                    <h2 className="mt-2 font-[family-name:var(--font-archivo)] text-3xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">{step.title}</h2>
                    <p className="mt-3 max-w-md leading-relaxed text-black/65 sm:text-lg">{step.body}</p>
                  </article>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-3">
                <a href="#shop" className="rounded-full bg-black px-6 py-3.5 font-black uppercase text-white transition hover:bg-[#c6a15b] hover:text-black">Shop Jackets</a>
                <a href="https://wa.me/94776978554" className="rounded-full border border-black/25 px-6 py-3.5 font-black uppercase transition hover:border-black">WhatsApp Order</a>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-5 bottom-6 flex items-center gap-4 sm:inset-x-10 lg:inset-x-16">
            <span className="hidden text-[10px] font-black uppercase tracking-[0.35em] text-black/45 sm:block">Scroll</span>
            <div className="h-[3px] min-w-0 flex-1 overflow-hidden rounded-full bg-black/15">
              <div className="h-full bg-[#c6a15b]" style={{ width: `${8 + progress * 92}%` }} />
            </div>
            <div className="flex shrink-0 gap-2">
              {steps.map((step, index) => (
                <button key={step.title} type="button" aria-label={`Step ${index + 1}: ${step.title}`} onClick={() => goTo(index)} className={`flex h-10 w-10 items-center justify-center rounded-full border font-[family-name:var(--font-archivo)] text-sm font-black transition ${index === active ? "border-black bg-black text-[#c6a15b]" : "border-black/25 text-black/60 hover:border-black"}`}>{index + 1}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
