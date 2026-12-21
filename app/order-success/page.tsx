import Link from "next/link";

export const instant = false;

export default async function OrderSuccessPage({ searchParams }: { searchParams: Promise<{ order?: string; total?: string }> }) {
  const { order, total } = await searchParams;
  return (
    <main className="flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-[#f6f3ec] px-4 py-16 text-center text-[#111111]">
      <div className="w-full max-w-lg rounded-[2rem] bg-white p-8 ring-1 ring-black/5 sm:p-10">
        <p className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black font-[family-name:var(--font-archivo)] text-2xl font-black text-[#c6a15b]">✓</p>
        <h1 className="mt-6 font-[family-name:var(--font-archivo)] text-3xl font-black uppercase sm:text-4xl">Order placed</h1>
        <p className="mt-3 text-black/65">Thank you. We will call or WhatsApp you to confirm. Pay cash when your jacket arrives.</p>
        {order && <p className="mt-5 rounded-2xl bg-[#f6f3ec] p-4 font-black">Order {order}{total ? ` · Rs. ${Number(total).toLocaleString("en-LK")}` : ""}</p>}
        <a href={`https://wa.me/94775527349?text=${encodeURIComponent(`Hi Jacket Junction, I placed order ${order ?? ""} on the website.`)}`} className="mt-6 block rounded-full bg-black py-4 font-black uppercase text-white">Confirm on WhatsApp</a>
        <Link href="/#shop" className="mt-3 block rounded-full border border-black/20 py-4 font-black">Continue Shopping</Link>
      </div>
    </main>
  );
}
