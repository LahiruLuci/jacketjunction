"use client";
import Image from "next/image";
import { useState } from "react";

const sizes = ["S", "M", "L", "XL", "XXL"] as const;
const rows = [
  { label: "Collar Size", values: [15.5, 16, 16.5, 17, 17.5] },
  { label: "Chest Width", values: [20, 21, 22, 23, 24] },
  { label: "Sleeve Length", values: [21, 22, 23, 24, 25] },
  { label: "Bottom Width", values: [20, 21, 22, 23, 24] },
  { label: "Body Length", values: [27, 28, 29, 30, 31] },
];
const fitNotes = [
  "chest 20″, body 27″. Slim, neat fit for a smaller frame.",
  "chest 21″, body 28″. A balanced middle fit — compare with a jacket you own laid flat, 21″ across.",
  "chest 22″, body 29″. Comfortable room, easy over a shirt.",
  "chest 23″, body 30″. Relaxed fit with extra shoulder room.",
  "chest 24″, body 31″. Maximum room, longest body and sleeves.",
];
const format = (value: number) => `${Number.isInteger(value) ? value : `${Math.floor(value)}½`}″`;

export default function SizeHelpSection() {
  const [selected, setSelected] = useState(1);

  return (
    <section id="sizes" className="relative w-full scroll-mt-20 overflow-hidden bg-[#f4efe6] text-[#141310]">
      <span aria-hidden className="pointer-events-none absolute right-[-10px] top-1.5 select-none whitespace-nowrap font-[family-name:var(--font-archivo)] text-[clamp(90px,16vw,210px)] font-black leading-none text-transparent" style={{ WebkitTextStroke: "1.5px rgba(195,154,74,.22)" }}>SIZES</span>

      <div className="relative mx-auto w-full max-w-[1180px] px-5 py-12 sm:px-10 lg:px-[58px] lg:py-[58px]">
        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[52px]">
          <div className="min-w-0">
            <p className="text-[11.5px] font-black uppercase tracking-[0.3em] text-[#96742e]">Size Help</p>
            <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-[38px] font-black leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
              Find your size<br /><span className="text-[#c39a4a]">in ten seconds.</span>
            </h2>
            <p className="mt-4 max-w-[560px] leading-[1.65] text-[#5b564a]">
              Tap a size and see the exact jacket measurements. Chest width is the jacket measured flat across the front — lay a jacket you own flat and compare. Order with confidence, no wrong size at your door.
            </p>

            <div role="group" aria-label="Choose size" className="mt-6 flex flex-wrap gap-[9px]">
              {sizes.map((size, index) => (
                <button key={size} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)} className={`min-h-[52px] min-w-[50px] flex-1 rounded-2xl border-[1.5px] px-2 py-2.5 font-[family-name:var(--font-archivo)] text-[15px] font-black transition duration-300 hover:-translate-y-0.5 hover:border-[#c39a4a] sm:min-w-[56px] sm:flex-none sm:px-3.5 sm:text-[17px] ${index === selected ? "-translate-y-[3px] border-[#141310] bg-[#141310] text-[#e3c078] shadow-[0_12px_24px_rgba(20,19,16,.25)]" : "border-[#cfc3aa] bg-white"}`}>
                  {size}
                </button>
              ))}
            </div>

            <div className="mt-[26px] grid gap-3.5">
              {rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[96px_1fr_56px] items-center gap-3 text-[12.5px] sm:grid-cols-[118px_1fr_64px] sm:text-[13.5px]">
                  <span className="font-bold">{row.label}</span>
                  <span className="h-3 overflow-hidden rounded-full bg-[#e4dac4]">
                    <span className="block h-full rounded-full bg-[linear-gradient(90deg,#96742e,#e3c078)] transition-all duration-[850ms]" style={{ width: `${(row.values[selected] / row.values[4]) * 100}%`, transitionTimingFunction: "cubic-bezier(.22,1,.36,1)" }} />
                  </span>
                  <span className="text-right font-[family-name:var(--font-archivo)] text-[17px] font-black">{format(row.values[selected])}</span>
                </div>
              ))}
            </div>

            <div className="mt-[22px] flex flex-wrap gap-3">
              <a href={`https://wa.me/94776978554?text=${encodeURIComponent(`Hi Jacket Junction, I think my size is ${sizes[selected]}. Can you help me confirm?`)}`} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#128c4a] px-[22px] py-3 text-[15px] font-extrabold text-white transition active:scale-[0.97] sm:flex-none">Not sure? WhatsApp us</a>
              <a href="/Jacket_Junction_Size_Guide.png" download="Jacket_Junction_Size_Guide.png" className="flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full border border-[#b9ab8d] px-[22px] py-3 text-[15px] font-extrabold transition active:scale-[0.97] sm:flex-none">⬇ Download Size Card</a>
            </div>
          </div>

          <div className="min-w-0">
            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-[26px] border border-[#ddd3c0] bg-[radial-gradient(circle_at_50%_42%,#fffdf6_0,#efe7d5_62%,#e7dcc4_100%)] lg:min-h-[520px]">
              <span aria-hidden className="absolute h-[250px] w-[250px] rounded-full border-[1.5px] border-dashed border-[#96742e]/45 transition-transform duration-700 sm:h-[340px] sm:w-[340px]" style={{ transform: `scale(${0.88 + selected * 0.07})` }} />
              <span aria-hidden className="absolute h-[330px] w-[330px] rounded-full border-[1.5px] border-dashed border-[#96742e]/45 opacity-55 transition-transform duration-700 sm:h-[440px] sm:w-[440px]" style={{ transform: `scale(${0.9 + selected * 0.06}) rotate(${selected * 14}deg)` }} />
              <div className="absolute left-[18px] top-[18px] z-[3] rounded-2xl bg-[#141310] px-4 py-2.5">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#e3c078]">Your size</p>
                <p className="font-[family-name:var(--font-archivo)] text-3xl font-black leading-none text-white">{sizes[selected]}</p>
              </div>
              <div className="relative z-[2] h-[330px] w-[min(78%,400px)] transition-transform duration-700 lg:h-[420px]" style={{ transform: `scale(${0.9 + selected * 0.045})`, transitionTimingFunction: "cubic-bezier(.34,1.45,.5,1)" }}>
                <Image src="/images/products/olive-green-jacket/front-cutout.webp" alt="Jacket Junction olive green rider jacket, front view" fill sizes="400px" className="object-contain drop-shadow-[0_28px_28px_rgba(40,32,15,.28)]" />
              </div>
              <p className="absolute inset-x-[18px] bottom-[18px] z-[3] rounded-2xl border border-[#ddd3c0] bg-[#fffdf8]/95 px-4 py-3 text-sm leading-normal">
                <strong className="text-[#96742e]">Size {sizes[selected]}</strong> — {fitNotes[selected]}
              </p>
            </div>

            <div className="mt-[26px] overflow-hidden rounded-2xl bg-white">
              <table className="w-full border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#141310] font-[family-name:var(--font-archivo)] text-white">
                    <th className="px-2 py-[11px] pl-[9px] text-left sm:pl-3.5">Measurement</th>
                    {sizes.map((size, index) => <th key={size} className={`px-1 py-[11px] text-center transition-colors duration-300 sm:px-2 ${index === selected ? "bg-[#f7e8c8] font-extrabold text-[#171410]" : ""}`}>{size}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label} className="border-b border-[#eee5d2] last:border-0">
                      <td className="px-2 py-[11px] pl-[9px] font-bold sm:pl-3.5">{row.label}</td>
                      {row.values.map((value, index) => <td key={index} className={`px-1 py-[11px] text-center transition-colors duration-300 sm:px-2 ${index === selected ? "bg-[#f7e8c8] font-extrabold text-[#171410]" : ""}`}>{format(value)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-stretch gap-4 rounded-[20px] border border-[#ddd3c0] bg-white p-3.5 sm:flex-row sm:items-center">
          <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden rounded-xl sm:w-[150px]">
            <Image src="/Jacket_Junction_Size_Guide.png" alt="Jacket Junction size and measurement chart" fill sizes="(max-width:640px) 100vw, 150px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-[family-name:var(--font-archivo)] text-[17px] font-black">Your official size card</p>
            <p className="mt-1 text-[13.5px] leading-normal text-[#6f6a5f]">Keep it on your phone. Measure once, order right every time — collar, chest, sleeve, bottom width and body length, all in inches.</p>
          </div>
          <a href="/Jacket_Junction_Size_Guide.png" download="Jacket_Junction_Size_Guide.png" className="flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#c39a4a] px-[18px] py-2.5 text-sm font-extrabold text-black transition hover:bg-black hover:text-[#e3c078]">⬇ Download Size Card</a>
        </div>
      </div>
    </section>
  );
}
