"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (!response.ok) { setError((await response.json().catch(() => ({}))).error ?? "Login failed."); return; }
    router.refresh();
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0d0d0d] px-5 text-[#f5f1e8]">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-[#1c1c1c] p-8">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d8ab4e]">Jacket Junction</p>
        <h1 className="mt-2 font-[family-name:var(--font-archivo)] text-3xl font-black uppercase">Admin orders</h1>
        {!configured && <p className="mt-4 rounded-2xl bg-red-500/15 p-4 font-bold text-red-300">Set ADMIN_PASSWORD in Vercel Environment Variables first, then redeploy.</p>}
        <label className="mt-6 block font-bold">Password
          <input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-2xl bg-white px-4 py-3 text-black" />
        </label>
        {error && <p className="mt-3 font-bold text-red-300">{error}</p>}
        <button className="mt-6 w-full rounded-full bg-[#d8ab4e] py-4 font-black uppercase text-black">Log in</button>
      </form>
    </main>
  );
}
