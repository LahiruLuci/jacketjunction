"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const lines = ["Order today.", "Pay at your door.", "Ride in 3 days.", "Order today."];

export default function ContactFooterSection() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % 4), 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="contact" className="w-full scroll-mt-20 overflow-hidden bg-[#0d0d0d] text-[#f5f1e8]">
      <div className="relative px-5 pb-[30px] pt-14 text-center sm:pt-[66px]">
        <div aria-hidden className="jj-anim pointer-events-none absolute left-1/2 top-[52%] h-[min(560px,92vw)] w-[min(560px,92vw)] rounded-full bg-[radial-gradient(circle,rgba(199,154,59,.5),transparent_65%)]" style={{ animation: "jj-pulse 3.6s ease-in-out infinite" }} />
        <div aria-hidden className="jj-anim pointer-events-none absolute left-1/2 top-[52%] h-[min(430px,80vw)] w-[min(430px,80vw)] rounded-full border border-dashed border-[#c79a3b]/50" style={{ animation: "jj-spin 40s linear infinite" }} />

        <div className="relative">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d8ab4e]">Last step</p>
          <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-[34px] font-black leading-[1.05] sm:text-6xl lg:text-[68px]">
            Your jacket is waiting.
            <span className="block h-[1.12em] overflow-hidden text-[#d8ab4e]">
              <span className="block transition-transform duration-500" style={{ transform: `translateY(-${index * 1.12}em)` }}>
                {lines.map((line, i) => <span key={i} className="block h-[1.12em]">{line}</span>)}
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[520px] leading-relaxed text-[#c9c2b4]">
            One WhatsApp message with your colour, size, name and address. No card, no advance payment — cash when it arrives.
          </p>

          <div className="relative mx-auto mt-8 w-[min(320px,74vw)]">
            <div className="jj-anim relative h-[320px] sm:h-[380px]" style={{ animation: "jj-float 4.5s ease-in-out infinite" }}>
              <Image src="/images/products/olive-green-jacket/front-cutout.webp" alt="Olive green rider jacket" fill sizes="320px" className="object-contain drop-shadow-[0_34px_34px_rgba(0,0,0,.65)]" />
            </div>
            <span className="jj-anim absolute -left-[4%] top-[16%] whitespace-nowrap rounded-full border border-[#3a3423] bg-[#1c1c1c] px-3 py-1.5 text-xs font-bold sm:-left-[16%] sm:px-4 sm:text-[13px]" style={{ animation: "jj-float 4.5s ease-in-out infinite" }}><b className="text-[#d8ab4e]">Rs. 2,950</b></span>
            <span className="jj-anim absolute -right-[4%] top-[38%] whitespace-nowrap rounded-full border border-[#3a3423] bg-[#1c1c1c] px-3 py-1.5 text-xs font-bold sm:-right-[15%] sm:px-4 sm:text-[13px]" style={{ animation: "jj-float 4.5s ease-in-out -1.5s infinite" }}>Cash on delivery</span>
            <span className="jj-anim absolute -left-[2%] bottom-[8%] whitespace-nowrap rounded-full border border-[#3a3423] bg-[#1c1c1c] px-3 py-1.5 text-xs font-bold sm:-left-[10%] sm:px-4 sm:text-[13px]" style={{ animation: "jj-float 4.5s ease-in-out -3s infinite" }}>3 days island-wide</span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/94776978554?text=Hi%20Jacket%20Junction!%20I%20want%20to%20order%20a%20jacket." className="rounded-full bg-[#22b45e] px-7 py-4 font-black uppercase text-black transition hover:bg-[#1a9c4f] hover:text-white">Order on WhatsApp</a>
            <a href="#shop" className="rounded-full border border-white/30 px-7 py-4 font-black uppercase transition hover:border-[#d8ab4e] hover:text-[#d8ab4e]">Shop jackets first</a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[26px] border-t border-[#262626] px-5 pb-2 pt-[34px] sm:px-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-16">
        <div className="min-w-0">
          <h4 className="font-[family-name:var(--font-archivo)] text-[13px] font-black uppercase tracking-[0.18em] text-[#d8ab4e]">Jacket Junction</h4>
          <p className="mt-3 max-w-xs leading-relaxed text-[#c9c2b4]">Premium rider jackets from Maho, Sri Lanka — delivered island-wide, cash on delivery.</p>
          <a href="https://facebook.com/61551021222543" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-bold transition hover:text-[#d8ab4e]">ⓕ Jacket Junction on Facebook</a>
        </div>
        <div className="min-w-0">
          <h4 className="font-[family-name:var(--font-archivo)] text-[13px] font-black uppercase tracking-[0.18em] text-[#d8ab4e]">Explore</h4>
          <ul className="mt-3 space-y-2 text-[#c9c2b4]">
            <li><a className="transition hover:text-white" href="#shop">Shop jackets</a></li>
            <li><a className="transition hover:text-white" href="#sizes">Sizes</a></li>
            <li><a className="transition hover:text-white" href="#delivery">Delivery</a></li>
            <li><a className="transition hover:text-white" href="#how-to-order">How to Order</a></li>
            <li><a className="transition hover:text-white" href="/delivery-policy">Delivery policy</a></li>
            <li><a className="transition hover:text-white" href="/returns">Size exchange</a></li>
            <li><a className="transition hover:text-white" href="/privacy">Privacy</a></li>
          </ul>
        </div>
        <div className="min-w-0">
          <h4 className="font-[family-name:var(--font-archivo)] text-[13px] font-black uppercase tracking-[0.18em] text-[#d8ab4e]">Contact</h4>
          <ul className="mt-3 space-y-2">
            <li><a className="font-bold transition hover:text-[#d8ab4e]" href="https://wa.me/94776978554">077 697 8554</a></li>
            <li><a className="font-bold transition hover:text-[#d8ab4e]" href="https://wa.me/94783183454">078 318 3454</a></li>
            <li className="text-[#c9c2b4]">WhatsApp or call, both lines.</li>
          </ul>
        </div>
        <div className="min-w-0">
          <h4 className="font-[family-name:var(--font-archivo)] text-[13px] font-black uppercase tracking-[0.18em] text-[#d8ab4e]">Visit</h4>
          <p className="mt-3 leading-relaxed text-[#c9c2b4]">Karuwalagahawaththa, Maho, Sri Lanka</p>
          <p className="mt-3 font-bold">Jacket <span className="text-[#d8ab4e]">Rs. 2,950</span></p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] px-5 py-5 text-[13px] text-[#9a937f] sm:px-10 lg:px-16">
        <p>© 2026 Jacket Junction Sri Lanka. All rights reserved.</p>
        <p>Order today · Pay cash at your door</p>
      </div>
    </section>
  );
}
