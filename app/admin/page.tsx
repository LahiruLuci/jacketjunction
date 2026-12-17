import { isAdmin } from "@/lib/admin";
import AdminOrders, { type AdminOrder } from "@/components/AdminOrders";
import AdminLogin from "@/components/AdminLogin";
import Link from "next/link";

export const instant = false;
export const metadata = { title: "Admin Orders", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin configured={Boolean(process.env.ADMIN_PASSWORD)} />;
  let orders: AdminOrder[] = [];
  let error = "";
  try {
    const { db } = await import("@/lib/db");
    const rows = await db.order.findMany({ orderBy: { createdAt: "desc" }, take: 100, include: { items: true } });
    orders = rows.map((order: (typeof rows)[number]) => ({
      id: order.id, orderNumber: order.orderNumber, customerName: order.customerName,
      phoneWhatsapp: order.phoneWhatsapp, addressLine: order.addressLine, city: order.city,
      district: order.district, customerNote: order.customerNote, totalLkr: order.totalLkr,
      orderStatus: order.orderStatus, createdAt: order.createdAt.toISOString(),
      items: order.items.map((item: (typeof order.items)[number]) => ({ productName: item.productNameSnapshot, variantName: `${item.colourSnapshot} · Size ${item.sizeSnapshot}`, quantity: item.quantity })),
    }));
  } catch { error = "Could not load orders from the database."; }
  const pending = orders.filter((order) => order.orderStatus === "pending_confirmation").length;
  return (
    <main className="min-h-screen bg-[#f4efe6] px-4 py-10 text-[#141310] sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#96742e]">Jacket Junction admin</p>
        <h1 className="mt-2 font-[family-name:var(--font-archivo)] text-4xl font-black uppercase sm:text-5xl">Orders</h1>
        <p className="mt-3 font-bold text-black/60">{orders.length} orders · {pending} waiting confirmation</p>
        {error && <p className="mt-6 rounded-3xl bg-red-50 p-6 font-bold text-red-700">{error}</p>}
        <nav className="mt-4 flex flex-wrap gap-3 font-black"><span className="rounded-full bg-black px-5 py-2.5 text-white" aria-current="page">Orders</span><Link href="/admin/products" className="rounded-full border-2 border-black px-5 py-2.5">Jackets</Link></nav>
        <div className="mt-8"><AdminOrders orders={orders} /></div>
      </div>
    </main>
  );
}
