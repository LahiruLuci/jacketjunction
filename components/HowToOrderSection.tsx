"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const steps = [
  { title: "Choose colour + size", body: "Three colours — Olive, Red + Grey, Blue + Black. Five sizes, S to XXL. One price for every jacket: Rs. 2,950.", tag: "3 colours · S–XXL · Rs. 2,950" },
  { title: "Order your way", body: "Checkout on this website, or send one WhatsApp message to 077 552 7349 with your colour, size, name and address.", tag: "Website or WhatsApp" },
  { title: "We confirm + deliver", body: "We confirm your order first, then your jacket travels to you — anywhere in Sri Lanka, in 3 days, for Rs. 400.", tag: "Island-wide · 3 days · Rs. 400" },
  { title: "Pay cash at your door", body: "No advance payment required. Pay Rs. 3,350 in cash when your order arrives at your doorstep. That is the whole order.", tag: "Cash on Delivery · Rs. 3,350 total" },
];

function Scene({ active, progress }: { active: number; progress: number }) {
  const routeDraw = active < 2 ? 0 : active > 2 ? 1 : Math.min(1, Math.max(0, (progress * 4 - 2)));
  return (
    <div className="relative mx-auto h-[240px] overflow-hidden lg:h-[min(68vh,600px)] lg:overflow-visible w-full max-w-[560px] lg:h-[min(68vh,600px)]">
      {/* Step 1 fan */}
      <div className={`absolute inset-0 transition-all duration-500 ${active === 0 ? "opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
        <div className="absolute left-0 top-[8%] h-[84%] w-[52%] -rotate-9"><Image src="/images/products/red-grey-jacket/front-cutout.webp" alt="Red and grey jacket" fill sizes="300px" className="object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.25)]" /></div>
        <div className="absolute left-[24%] top-0 z-10 h-full w-[52%]"><Image src="/images/products/olive-green-jacket/front-cutout.webp" alt="Olive green jacket" fill sizes="300px" className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)]" /></div>
        <div className="absolute right-0 top-[8%] h-[84%] w-[52%] rotate-9"><Image src="/images/products/blue-black-jacket/front-cutout.webp" alt="Blue and black jacket" fill sizes="300px" className="object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.25)]" /></div>
      </div>
      {/* Step 2 phone */}
      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${active === 1 ? "opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
        <div className="w-full max-w-[170px] origin-center -rotate-3 scale-[0.82] sm:max-w-[230px] sm:scale-100 rounded-[2rem] bg-black p-3 shadow-2xl sm:max-w-[270px]">
          <div className="rounded-[1.6rem] bg-[#ece5dd] p-2.5 text-[11px] sm:p-3 sm:text-[13px] leading-snug text-black">
            <p className="mb-2 flex items-center gap-2 sm:mb-3 font-black"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-[10px] text-[#c6a15b]">JJ</span>Jacket Junction</p>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#dcf8c6] px-3 py-2 shadow-sm">Hi, I want the Olive jacket, size M.</p>
            <p className="mt-2 w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 shadow-sm">Great choice! Please send your name and address.</p>
            <p className="ml-auto mt-2 w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-[#dcf8c6] px-3 py-2 shadow-sm">Cash on delivery, right?</p>
            <p className="mt-2 w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 shadow-sm">Yes — Rs. 3,350 when it arrives in 3 days.</p>
          </div>
        </div>
      </div>
      {/* Step 3 route */}
      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${active === 2 ? "opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
        <div className="w-full max-w-[440px] rounded-3xl bg-white p-5 shadow-xl ring-1 ring-black/5 sm:p-7">
          <p className="font-[family-name:var(--font-archivo)] text-xl font-black">On its way to you</p>
          <svg viewBox="0 0 360 90" className="mt-4 w-full" aria-hidden>
            <path d="M10 70 C 90 10, 180 90, 350 25" fill="none" stroke="#e5ded0" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" />
            <path d="M10 70 C 90 10, 180 90, 350 25" fill="none" stroke="#c6a15b" strokeWidth="4" strokeLinecap="round" strokeDasharray="420" strokeDashoffset={420 * (1 - routeDraw)} className="transition-all duration-300" />
            <circle cx="10" cy="70" r="7" fill="#111" /><circle cx="350" cy="25" r="7" fill="#c6a15b" />
          </svg>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold sm:text-sm">
            <p>Day 1<br /><span className="text-black/55">Confirmed</span></p>
            <p>Day 2<br /><span className="text-black/55">Travelling</span></p>
            <p>Day 3<br /><span className="text-black/55">At your door</span></p>
          </div>
        </div>
      </div>
      {/* Step 4 door card */}
      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${active === 3 ? "opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
        <div className="w-full max-w-[440px] rounded-3xl bg-white p-5 shadow-xl ring-1 ring-black/5 sm:p-7">
          <p className="font-[family-name:var(--font-archivo)] text-xl font-black">Pay when it arrives</p>
          <dl className="mt-5 space-y-3 text-[15px]">
            <div className="flex justify-between"><dt className="text-black/60">Jacket</dt><dd className="font-bold">Rs. 2,950</dd></div>
            <div className="flex justify-between"><dt className="text-black/60">Delivery</dt><dd className="font-bold">Rs. 400</dd></div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-lg font-black"><dt>Total at your door</dt><dd>Rs. 3,350</dd></div>
          </dl>
          <p className="mt-4 rounded-full bg-black px-4 py-2 text-center text-sm font-black uppercase tracking-wide text-[#c6a15b]">Cash on Delivery</p>
        </div>
      </div>
    </div>
  );
}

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
      <div ref={(el) => { wrapRef.current = el; }} className="relative h-[360vh] lg:h-[340vh]">
        <div className="sticky top-0 flex h-[100svh] min-h-[540px] flex-col justify-center overflow-hidden px-5 pb-28 pt-20 lg:pb-24 lg:pt-24 sm:px-10 lg:px-16">
          <span aria-hidden className="pointer-events-none absolute -right-3 bottom-16 select-none font-[family-name:var(--font-archivo)] text-[clamp(90px,18vw,240px)] font-black leading-none text-transparent" style={{ WebkitTextStroke: "1px #ddd5c3" }}>ORDER</span>
          <span aria-hidden className="pointer-events-none absolute left-3 top-[13%] select-none font-[family-name:var(--font-archivo)] text-[104px] font-black leading-none text-transparent opacity-30 lg:left-10 lg:top-[16%] lg:text-[220px] lg:opacity-50" style={{ WebkitTextStroke: "2.5px #c6a15b" }}>0{active + 1}</span>

          <div className="relative grid min-w-0 items-center gap-1 lg:grid-cols-2 lg:gap-10 lg:gap-10">
            <div className="order-2 min-w-0 lg:order-1">
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#9a7b3f]">How to order</p>
              <h2 className="mt-2 font-[family-name:var(--font-archivo)] text-[28px] font-black leading-none sm:text-5xl lg:text-6xl">Four <span className="text-[#9a7b3f]">Simple Steps.</span></h2>
              <div className="relative mt-4 min-h-[150px] sm:mt-5 sm:min-h-[180px]">
                {steps.map((step, index) => (
                  <article key={step.title} aria-hidden={index !== active} className={`absolute inset-0 transition-all duration-500 ${index === active ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none translate-y-3 opacity-0"}`}>
                    <h3 className="font-[family-name:var(--font-archivo)] text-[24px] font-black leading-tight sm:text-4xl">{step.title}</h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-black/65 sm:text-lg">{step.body}</p>
                    <p className="mt-3 inline-block rounded-full border border-[#c6a15b] px-4 py-1.5 text-sm font-bold text-[#8a6d35]">{step.tag}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="order-1 min-w-0 lg:order-2"><Scene active={active} progress={progress} /></div>
          </div>

          <div className="absolute inset-x-5 bottom-6 flex items-center gap-4 sm:inset-x-10 lg:inset-x-16">
            <span className="hidden text-[10px] font-black uppercase tracking-[0.35em] text-black/45 sm:block">Scroll</span>
            <div className="h-[3px] min-w-0 flex-1 overflow-hidden rounded-full bg-black/15">
              <div className="h-full bg-[#c6a15b]" style={{ width: `${8 + progress * 92}%` }} />
            </div>
            <div className="flex shrink-0 gap-2">
              {steps.map((step, index) => (
                <button key={step.title} type="button" aria-label={`Step ${index + 1}: ${step.title}`} onClick={() => goTo(index)} className={`flex h-11 w-11 items-center justify-center rounded-full border font-[family-name:var(--font-archivo)] text-sm font-black transition ${index === active ? "scale-110 border-[#c6a15b] bg-[#c6a15b] text-black" : "border-black/25 text-black/60 hover:border-black"}`}>{index + 1}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black text-white">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-12 sm:px-8">
          <div>
            <p className="font-[family-name:var(--font-archivo)] text-3xl font-black sm:text-4xl">Ready when you are.</p>
            <p className="mt-2 text-white/65">Rs. 3,350 at your door · delivery in 3 days · island-wide</p>
          </div>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <a href="#shop" className="flex-1 whitespace-nowrap rounded-full bg-[#c6a15b] px-7 py-4 text-center font-black uppercase text-black transition hover:bg-white sm:flex-none">Shop jackets</a>
            <a href="https://wa.me/94775527349?text=Hi%20Jacket%20Junction%2C%20I%20want%20to%20order%20a%20jacket" className="flex-1 whitespace-nowrap rounded-full bg-[#25d366] px-7 py-4 text-center font-black uppercase text-black transition hover:bg-white sm:flex-none">Order on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
