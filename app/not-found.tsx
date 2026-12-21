import Link from "next/link";
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0d0d0d] px-6 text-center text-[#f5f1e8]">
      <p className="font-[family-name:var(--font-archivo)] text-7xl font-black text-[#d8ab4e]">404</p>
      <h1 className="mt-4 font-[family-name:var(--font-archivo)] text-3xl font-black uppercase">This road ends here.</h1>
      <p className="mt-3 max-w-md text-[#c9c2b4]">The page you are looking for is not here. Your jacket is still waiting.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/#shop" className="rounded-full bg-[#d8ab4e] px-7 py-4 font-black uppercase text-black">Shop jackets</Link>
        <a href="https://wa.me/94775527349" className="rounded-full border border-white/30 px-7 py-4 font-black uppercase">WhatsApp us</a>
      </div>
    </main>
  );
}
