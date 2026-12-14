"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export type AdminOrder = {
  id: string; orderNumber: string; customerName: string; phoneWhatsapp: string;
  addressLine: string; city: string; district: string; customerNote: string | null;
  totalLkr: number; orderStatus: string; createdAt: string;
  items: { productName: string; variantName: string; quantity: number }[];
};

const labels: Record<string, string> = {
  pending_confirmation: "Pending confirmation", confirmed: "Confirmed", packed: "Packed",
  shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled", returned: "Returned",
};

export default function AdminOrders({ orders }: { orders: AdminOrder[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const shown = filter === "all" ? orders : orders.filter((order) => order.orderStatus === filter);

  async function setStatus(id: string, status: string) {
    setBusy(id);
    setMessage("");
    try {
      const response = await fetch("/api/admin/orders", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error ?? "Could not update order.");
      setMessage(`Order updated to ${labels[status]}.`);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update order.");
    } finally { setBusy(""); }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["all", ...Object.keys(labels)].map((key) => (
          <button key={key} onClick={() => setFilter(key)} className={`rounded-full px-4 py-2 text-sm font-black ${filter === key ? "bg-black text-white" : "bg-white ring-1 ring-black/15"}`}>
            {key === "all" ? `All (${orders.length})` : labels[key]}
          </button>
        ))}
      </div>
      {message && <p className="mt-5 rounded-2xl bg-[#14120e] px-5 py-3 font-bold text-[#e6c87e]">{message}</p>}
      <div className="mt-6 space-y-4">
        {shown.length === 0 && <p className="rounded-3xl bg-white p-8 text-center font-bold text-black/60">No orders here yet.</p>}
        {shown.map((order) => (
          <article key={order.id} className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-[family-name:var(--font-archivo)] text-xl font-black">{order.orderNumber}</p>
                <p className="text-sm text-black/55">{new Date(order.createdAt).toLocaleString("en-LK")}</p>
              </div>
              <span className="rounded-full bg-[#f7e8c8] px-4 py-2 text-sm font-black">{labels[order.orderStatus] ?? order.orderStatus}</span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="font-black">{order.customerName}</p>
                <p className="text-black/70">{order.addressLine}, {order.city}, {order.district}</p>
                {order.customerNote && <p className="mt-1 text-black/60">Note: {order.customerNote}</p>}
                <a className="mt-3 inline-block rounded-full bg-[#128c4a] px-5 py-2.5 font-black text-white" target="_blank" rel="noopener noreferrer"
                  href={`https://wa.me/${order.phoneWhatsapp.replace(/\D/g, "").replace(/^0/, "94")}?text=${encodeURIComponent(`Hi ${order.customerName}, this is Jacket Junction about your order ${order.orderNumber}.`)}`}>
                  WhatsApp {order.phoneWhatsapp}
                </a>
              </div>
              <div>
                {order.items.map((item, i) => <p key={i} className="font-bold">{item.productName} — {item.variantName} × {item.quantity}</p>)}
                <p className="mt-2 font-[family-name:var(--font-archivo)] text-2xl font-black">Rs. {order.totalLkr.toLocaleString()} <span className="text-sm text-black/50">COD</span></p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-black/10 pt-4">
              {Object.entries(labels).map(([key, label]) => (
                <button key={key} disabled={busy === order.id || order.orderStatus === key} onClick={() => setStatus(order.id, key)}
                  className="rounded-full bg-[#f4efe6] px-4 py-2 text-sm font-black transition hover:bg-[#d8ab4e] disabled:opacity-40">{busy === order.id ? "Saving…" : label}</button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
