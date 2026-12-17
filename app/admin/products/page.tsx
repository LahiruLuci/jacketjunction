import Link from "next/link";
import { isAdmin } from "@/lib/admin";
import AdminLogin from "@/components/AdminLogin";
import AdminProducts from "@/components/AdminProducts";

export const instant = false;
export const metadata = { title: "Admin Jackets", robots: { index: false, follow: false } };

export default async function AdminProductsPage() {
  if (!(await isAdmin())) return <AdminLogin configured={Boolean(process.env.ADMIN_PASSWORD)} />;
  return (
    <main className="min-h-screen bg-[#f4efe6] px-4 py-10 text-[#141310] sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#96742e]">Jacket Junction admin</p>
        <h1 className="mt-2 font-[family-name:var(--font-archivo)] text-4xl font-black uppercase sm:text-5xl">Jackets</h1>
        <nav className="mt-4 flex flex-wrap gap-3 font-black">
          <Link href="/admin" className="rounded-full border-2 border-black px-5 py-2.5">Orders</Link>
          <span className="rounded-full bg-black px-5 py-2.5 text-white" aria-current="page">Jackets</span>
        </nav>
        <div className="mt-8"><AdminProducts /></div>
      </div>
    </main>
  );
}
