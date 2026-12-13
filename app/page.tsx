import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="flex-1 bg-[#0b0b0c]">
      <Hero />
      <section id="shop" className="mx-auto max-w-7xl px-5 py-16 text-[#f6f3ec] sm:px-8">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[#c6a15b]">Jacket Junction</p>
        <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-4xl font-black uppercase">Shop section coming next</h2>
        <p className="mt-3 max-w-xl text-white/70">Hero design preview for localhost. Product grid, cart and checkout are the next steps.</p>
      </section>
    </main>
  );
}
