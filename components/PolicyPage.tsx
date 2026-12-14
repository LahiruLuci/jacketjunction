import Link from "next/link";
export default function PolicyPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#f4efe6] px-5 py-24 text-[#141310]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="font-black uppercase tracking-wider text-[#96742e]">← Jacket Junction</Link>
        <h1 className="mt-6 font-[family-name:var(--font-archivo)] text-4xl font-black uppercase sm:text-5xl">{title}</h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-black/75">{children}</div>
        <a href="https://wa.me/94776978554" className="mt-10 inline-block rounded-full bg-[#128c4a] px-7 py-4 font-black uppercase text-white">Ask on WhatsApp</a>
      </div>
    </main>
  );
}
