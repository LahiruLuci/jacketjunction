"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export default function CheckoutPage() {
  const cart = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ customerName: "", phone: "", address: "", city: "", district: "", note: "" });
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);
  const total = cart.subtotal + 400;
  const update = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));

  async function placeOrder(event: React.FormEvent) {
    event.preventDefault();
    setError(""); setPlacing(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: cart.items.map((item) => ({ slug: item.slug, size: item.size, quantity: item.quantity })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Order failed.");
      cart.clear();
      router.push(`/order-success?order=${data.orderNumber}&total=${data.totalLkr}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order failed. Please try WhatsApp.");
    } finally { setPlacing(false); }
  }

  const inputClass = "w-full min-w-0 rounded-2xl border border-black/15 bg-white px-4 py-3.5 outline-none transition focus:border-[#c6a15b] focus:ring-2 focus:ring-[#c6a15b]/30";

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f6f3ec] text-[#111111]">
      <header className="fixed inset-x-0 top-0 z-50 flex w-full items-center justify-between bg-[#0b0b0c]/95 px-4 py-3 text-[#f6f3ec] backdrop-blur sm:px-8">
        <Link href="/" className="font-[family-name:var(--font-archivo)] text-base font-black uppercase sm:text-xl">Jacket<span className="text-[#c6a15b]">Junction</span></Link>
        <span className="whitespace-nowrap rounded-full border border-white/25 px-3 py-1.5 text-xs font-bold sm:text-sm">Cart · {cart.count}</span>
      </header>

      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-8">
        <Link href="/#shop" className="text-sm font-bold text-black/60">← Continue shopping</Link>
        <h1 className="mt-4 font-[family-name:var(--font-archivo)] text-4xl font-black uppercase sm:text-5xl">Checkout<span className="text-[#c6a15b]">.</span></h1>
        <p className="mt-2 text-black/65">Cash on Delivery. Pay when your jacket arrives.</p>

        {cart.items.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white p-8 text-center ring-1 ring-black/5">
            <p className="font-black">Your cart is empty.</p>
            <Link href="/#shop" className="mt-5 inline-block rounded-full bg-black px-6 py-3 font-black text-white">Shop Jackets</Link>
          </div>
        ) : (
          <form onSubmit={placeOrder} className="mt-8 grid min-w-0 gap-6 lg:grid-cols-[1fr_380px]">
            <section className="min-w-0 rounded-3xl bg-white p-5 ring-1 ring-black/5 sm:p-7">
              <h2 className="font-[family-name:var(--font-archivo)] text-xl font-black uppercase">Delivery details</h2>
              <div className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2">
                <label className="min-w-0 text-sm font-bold">Full name<input required value={form.customerName} onChange={(e) => update("customerName", e.target.value)} className={`${inputClass} mt-2`} placeholder="Your name" /></label>
                <label className="min-w-0 text-sm font-bold">Phone / WhatsApp<input required inputMode="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={`${inputClass} mt-2`} placeholder="077 123 4567" /></label>
                <label className="min-w-0 text-sm font-bold sm:col-span-2">Address<input required value={form.address} onChange={(e) => update("address", e.target.value)} className={`${inputClass} mt-2`} placeholder="House number, road" /></label>
                <label className="min-w-0 text-sm font-bold">City<input required value={form.city} onChange={(e) => update("city", e.target.value)} className={`${inputClass} mt-2`} placeholder="City" /></label>
                <label className="min-w-0 text-sm font-bold">District<input required value={form.district} onChange={(e) => update("district", e.target.value)} className={`${inputClass} mt-2`} placeholder="District" /></label>
                <label className="min-w-0 text-sm font-bold sm:col-span-2">Note (optional)<textarea value={form.note} onChange={(e) => update("note", e.target.value)} className={`${inputClass} mt-2`} placeholder="Anything we should know?" rows={3} /></label>
              </div>
              {error && <p className="mt-4 rounded-2xl bg-red-50 p-4 font-bold text-red-800">{error}</p>}
            </section>

            <aside className="min-w-0 rounded-3xl bg-[#111111] p-5 text-white sm:p-7 lg:sticky lg:top-24 lg:self-start">
              <h2 className="font-[family-name:var(--font-archivo)] text-xl font-black uppercase">Order summary</h2>
              <div className="mt-5 space-y-4">
                {cart.items.map((item) => (
                  <div key={`${item.slug}-${item.size}`} className="flex min-w-0 gap-3">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white"><Image src={item.image} alt="" fill sizes="64px" className="object-contain" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-black">{item.colour}</p>
                      <p className="text-sm text-white/60">Size {item.size} · Qty {item.quantity}</p>
                      <button type="button" onClick={() => cart.remove(item.slug, item.size)} className="text-sm font-bold text-[#c6a15b]">Remove</button>
                    </div>
                    <p className="shrink-0 font-black">Rs. {(item.priceLkr * item.quantity).toLocaleString("en-LK")}</p>
                  </div>
                ))}
              </div>
              <dl className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>Rs. {cart.subtotal.toLocaleString("en-LK")}</dd></div>
                <div className="flex justify-between"><dt>Delivery (3 days)</dt><dd>Rs. 400</dd></div>
                <div className="flex justify-between text-xl font-black"><dt>Total</dt><dd>Rs. {total.toLocaleString("en-LK")}</dd></div>
              </dl>
              <button disabled={placing} className="mt-6 w-full rounded-full bg-[#c6a15b] py-4 font-[family-name:var(--font-archivo)] font-black uppercase text-black transition hover:bg-white disabled:opacity-60">
                {placing ? "Placing order..." : "Place Order · COD"}
              </button>
              <p className="mt-3 text-center text-sm text-white/60">We call or WhatsApp to confirm before delivery.</p>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
}
