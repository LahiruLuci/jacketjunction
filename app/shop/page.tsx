import Link from "next/link";
import NavBar from "@/components/NavBar";
import { getCards } from "@/components/ShopSection";
import ShopBrowser from "@/components/ShopBrowser";

export const instant = false;
export const metadata = {
  title: "Shop All Rider Jackets — Rs. 2,950",
  description: "Every Jacket Junction colour and variant. Waterproof, quilted inside, sizes S-XXL, Cash on Delivery island-wide in 3 days.",
  alternates: { canonical: "https://www.jacketjunction.store/shop" },
};

export default async function ShopPage() {
  const cards = await getCards();
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#111111]">
      <NavBar prefix="/" />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[#8a6d35]">All jackets · {cards.length} {cards.length === 1 ? "style" : "styles"}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-[family-name:var(--font-archivo)] text-4xl font-black uppercase leading-none sm:text-6xl">
            Every colour<span className="text-[#c6a15b]">.</span><br />One price<span className="text-[#c6a15b]">.</span>
          </h1>
          <p className="max-w-sm text-black/65">Rs. 2,950 every jacket. Waterproof outside, quilted inside, sizes S–XXL. Cash on Delivery, island-wide in 3 days.</p>
        </div>
        <ShopBrowser cards={cards} />
        <div className="mt-12 rounded-3xl bg-[#14120e] p-8 text-center text-[#f7f2e8] sm:p-10">
          <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-black uppercase">Not sure your size?</h2>
          <p className="mx-auto mt-3 max-w-md text-[#c9c2b4]">Check the size guide, or WhatsApp us and we will help you choose.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/#sizes" className="rounded-full bg-[#e6c87e] px-7 py-3.5 font-black uppercase text-black">Size guide</Link>
            <a href="https://wa.me/94775527349" className="rounded-full bg-[#1faa55] px-7 py-3.5 font-black uppercase text-white">WhatsApp us</a>
          </div>
        </div>
      </div>
    </main>
  );
}
