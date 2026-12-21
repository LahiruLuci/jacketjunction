"use client";
import Image from "next/image";
import { useState } from "react";

const colours = [
  { name: "Olive Green", image: "/images/products/olive-green-jacket/front-cutout.webp", swatch: "#6b7245" },
  { name: "Red + Grey", image: "/images/products/red-grey-jacket/front-cutout.webp", swatch: "linear-gradient(135deg,#b3271e 50%,#8a8d90 50%)" },
  { name: "Blue + Black", image: "/images/products/blue-black-jacket/front-cutout.webp", swatch: "linear-gradient(135deg,#1d4e9e 50%,#17181a 50%)" },
];

export default function DeliverySection() {
  const [open, setOpen] = useState(false);
  const [colour, setColour] = useState(0);

  return (
    <section id="delivery" className="relative w-full overflow-hidden bg-[linear-gradient(160deg,#f7f2e3,#f4efe4_55%,#eadfc6)] text-[#141310]">
      <span aria-hidden className="pointer-events-none absolute left-[-6px] top-9 select-none font-[family-name:var(--font-archivo)] text-[clamp(120px,18vw,230px)] font-black leading-none text-transparent" style={{ WebkitTextStroke: "1.5px rgba(169,130,63,.28)" }}>OPEN</span>

      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-8 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:gap-14 lg:px-[60px] lg:py-[84px]">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#a9823f]">Delivery + Cash on Delivery</p>
          <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-[34px] font-black leading-[1.02] sm:text-5xl lg:text-6xl">
            Tap the parcel. <span className="text-[#a9823f]">See what arrives.</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-[#6f6a5e] sm:text-lg">
            This is the moment we are selling: your jacket at your door in 3 days, and you pay cash only after you open it and see it with your own eyes.
          </p>

          <p className="mt-7 text-sm font-black uppercase tracking-wider">Your colour:</p>
          <div className="mt-3 flex gap-3">
            {colours.map((item, index) => (
              <button key={item.name} type="button" aria-label={item.name} title={item.name} onClick={() => { setColour(index); setOpen(true); }} className={`h-11 w-11 rounded-full border-2 p-1 transition ${index === colour ? "scale-110 border-[#c9a35c]" : "border-black/15 hover:border-black/40"}`}>
                <span className="block h-full w-full rounded-full" style={{ background: item.swatch }} />
              </button>
            ))}
          </div>

          <ul className="mt-7 space-y-3 font-semibold">
            {[
              "Rs. 3,350 total — jacket Rs. 2,950 + delivery Rs. 400.",
              "3 days, island-wide — sizes S, M, L, XL, XXL.",
              "Zero risk — nothing to pay until the parcel is in your hands.",
            ].map((fact) => (
              <li key={fact} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c9a35c] text-sm font-black text-black">✓</span>{fact}</li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="flex-1 whitespace-nowrap rounded-full bg-black px-7 py-4 text-center font-black uppercase text-white transition hover:bg-[#c9a35c] hover:text-black sm:flex-none">Shop jackets</a>
            <a href="https://wa.me/94775527349?text=Hi%20Jacket%20Junction%2C%20I%20want%20to%20order%20a%20jacket%20with%20Cash%20on%20Delivery" className="flex-1 whitespace-nowrap rounded-full bg-[#25a55f] px-7 py-4 text-center font-black uppercase text-white transition hover:bg-black sm:flex-none">Order on WhatsApp</a>
          </div>
        </div>

        <div className="relative h-[500px] overflow-hidden rounded-3xl border border-[#e3dac6] bg-[radial-gradient(circle_at_50%_78%,rgba(201,163,92,.35),rgba(255,253,247,.55)_65%)] lg:h-[540px]">
          <p className="absolute inset-x-0 top-5 z-10 text-center text-xs font-black uppercase tracking-[0.16em] text-[#a9823f]">
            {open ? "Your jacket · Pay cash at the door" : "Tap the parcel to open"}
          </p>

          <div className={`absolute left-4 top-16 z-10 -rotate-12 rounded-lg border-[3px] border-[#c9a35c] px-3 py-1.5 text-center font-[family-name:var(--font-archivo)] text-[12.5px] font-black uppercase leading-tight text-[#a9823f] transition-all duration-500 delay-700 sm:left-5 sm:text-sm ${open ? "scale-100 opacity-100" : "scale-[2.2] opacity-0"}`}>
            Cash on<br />Delivery
          </div>

          <div
            role="button" tabIndex={0} aria-label="Open the parcel"
            onClick={() => setOpen(!open)}
            onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setOpen(!open); } }}
            className="absolute bottom-[58px] left-1/2 h-[310px] w-[min(340px,78%)] -translate-x-1/2 cursor-pointer lg:bottom-11 lg:h-[330px]"
          >
            <div className={`absolute bottom-[150px] left-1/2 h-[210px] w-[74%] transition-all duration-700 ${open ? "-translate-x-1/2 -translate-y-[82px] scale-100 opacity-100" : "-translate-x-1/2 translate-y-[120px] scale-80 opacity-0"}`} style={{ transitionTimingFunction: "cubic-bezier(.2,.9,.25,1.15)" }}>
              <Image src={colours[colour].image} alt={`${colours[colour].name} jacket`} fill sizes="260px" className="object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.3)]" />
            </div>
            <div className={`absolute bottom-[186px] left-[6%] h-8 w-[88%] rounded-[50%] bg-black/35 blur-[2px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
            <div className="absolute bottom-0 left-0 h-[190px] w-full overflow-hidden rounded-b-xl bg-[linear-gradient(180deg,#d3a862,#bd8f4b)] shadow-xl">
              <div className="absolute inset-y-0 left-1/2 w-11 -translate-x-1/2 bg-[#f4efe4]/50" />
              <p className="absolute bottom-4 left-4 -rotate-2 rounded bg-[#fffdf7] px-3 py-2 text-[11px] font-black uppercase leading-tight shadow">
                Jacket Junction<br /><span className="font-semibold normal-case text-black/60">Handle with care · COD</span>
              </p>
            </div>
            <div className="absolute bottom-[188px] left-0 h-16 w-[50.5%] origin-bottom-left rounded-t-lg bg-[#c79a55] shadow transition-transform duration-700" style={{ transform: open ? "rotate(-118deg)" : "rotate(0deg)", transitionTimingFunction: "cubic-bezier(.5,0,.2,1)" }} />
            <div className="absolute bottom-[188px] right-0 h-16 w-[50.5%] origin-bottom-right rounded-t-lg bg-[#c79a55] shadow transition-transform duration-700" style={{ transform: open ? "rotate(118deg)" : "rotate(0deg)", transitionTimingFunction: "cubic-bezier(.5,0,.2,1)" }} />
          </div>

          <div className={`absolute bottom-[72px] right-2 z-10 w-[164px] rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/5 transition-all duration-700 delay-300 sm:right-5 sm:w-[196px] lg:bottom-16 ${open ? "translate-y-0 rotate-3 opacity-100" : "pointer-events-none translate-y-10 rotate-6 opacity-0"}`} style={{ transitionTimingFunction: "cubic-bezier(.2,.9,.3,1.2)" }}>
            <p className="font-[family-name:var(--font-archivo)] text-xs font-black uppercase tracking-wider">Pay at your door</p>
            <dl className="mt-3 space-y-2 text-[13px]">
              <div className="flex justify-between gap-2"><dt className="text-black/60">{colours[colour].name} jacket</dt><dd className="font-bold">Rs. 2,950</dd></div>
              <div className="flex justify-between gap-2"><dt className="text-black/60">Delivery · 3 days</dt><dd className="font-bold">Rs. 400</dd></div>
              <div className="flex justify-between gap-2 border-t border-dashed border-black/20 pt-2 font-black"><dt>Cash total</dt><dd>Rs. 3,350</dd></div>
            </dl>
          </div>

          <button type="button" onClick={() => setOpen(!open)} className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-black px-6 py-3 font-black uppercase text-white transition hover:bg-[#c9a35c] hover:text-black">
            {open ? "Close the parcel" : "Open your parcel"}
          </button>
        </div>
      </div>
    </section>
  );
}
