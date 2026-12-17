"use client";

import { useEffect, useState } from "react";

type Variant = { size: string; priceLkr: number; stockQuantity: number; isActive: boolean };
type Product = {
  id: string; name: string; slug: string; subtitle: string; description: string;
  features: string[]; status: string; isFeatured: boolean;
  images: { url: string; viewType: string; altText: string }[]; variants: Variant[];
};

const SIZES = ["S", "M", "L", "XL", "XXL"];
const VIEWS = [
  { key: "front", label: "Upload front photo to GitHub *" },
  { key: "back", label: "Upload back photo to GitHub" },
  { key: "side", label: "Upload side photo to GitHub" },
  { key: "inside", label: "Upload inside photo to GitHub" },
] as const;

// Shrink big phone photos in the browser before upload (max 1600px, JPEG),
/* so GitHub storage stays light and uploads stay fast. */
async function shrinkPhoto(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.size < 600 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 2 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" });
  } catch {
    return file;
  }
}

async function shrinkFormPhotos(form: FormData) {
  for (const view of VIEWS) {
    const file = form.get(`photo_${view.key}`);
    if (file instanceof File && file.size > 0) form.set(`photo_${view.key}`, await shrinkPhoto(file));
  }
  return form;
}

const input = "w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 font-semibold outline-none focus:border-[#c6a15b]";
const label = "block text-xs font-black uppercase tracking-wider text-black/55";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [storageOk, setStorageOk] = useState(true);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState("");
  const [previews, setPreviews] = useState<Record<string, string>>({});

  async function load(initial = false) {
    if (!initial) setLoading(true);
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load jackets.");
      setProducts(data.products);
      setStorageOk(data.storageConfigured);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load jackets.");
    } finally { setLoading(false); }
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect -- initial admin data fetch
  useEffect(() => { void load(true); }, []);

  async function addJacket(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving("add"); setMessage(""); setError("");
    try {
      const res = await fetch("/api/admin/products", { method: "POST", body: await shrinkFormPhotos(new FormData(event.currentTarget)) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not add the jacket.");
      setMessage(data.message);
      event.currentTarget.reset();
      setPreviews({});
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not add the jacket."); }
    finally { setSaving(""); }
  }

  function patchLocal(id: string, patch: Partial<Product>) {
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }
  function patchVariant(id: string, size: string, stock: number) {
    setProducts((list) => list.map((p) => p.id === id
      ? { ...p, variants: p.variants.map((v) => (v.size === size ? { ...v, stockQuantity: stock } : v)) } : p));
  }

  async function save(product: Product) {
    setSaving(product.id); setMessage(""); setError("");
    try {
      const form = new FormData();
      form.set("id", product.id);
      form.set("name", product.name);
      form.set("colour", product.subtitle);
      form.set("description", product.description);
      form.set("features", product.features.join("\n"));
      form.set("priceLkr", String(product.variants[0]?.priceLkr ?? 2950));
      form.set("status", product.status);
      form.set("isFeatured", String(product.isFeatured));
      for (const v of product.variants) form.set(`stock_${v.size}`, String(v.stockQuantity));
      for (const view of VIEWS) {
        const inputEl = document.getElementById(`edit-photo-${product.id}-${view.key}`) as HTMLInputElement | null;
        const file = inputEl?.files?.[0];
        if (file) form.set(`photo_${view.key}`, file);
      }
      const res = await fetch("/api/admin/products", { method: "PATCH", body: await shrinkFormPhotos(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save.");
      setMessage(`${product.subtitle} — ${data.message}`);
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save."); }
    finally { setSaving(""); }
  }

  async function remove(product: Product) {
    if (!window.confirm(`Delete "${product.subtitle} ${product.name}"? If it has orders it will be hidden instead.`)) return;
    setSaving(product.id); setMessage(""); setError("");
    try {
      const res = await fetch("/api/admin/products", {
        method: "DELETE", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: product.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not delete.");
      setMessage(data.message);
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not delete."); }
    finally { setSaving(""); }
  }

  return (
    <div className="space-y-8">
      {message && <p className="rounded-2xl bg-green-50 p-4 font-bold text-green-800" role="status">{message}</p>}
      {error && <p className="rounded-2xl bg-red-50 p-4 font-bold text-red-700" role="alert">{error}</p>}
      {!storageOk && (
        <p className="rounded-2xl bg-amber-50 p-4 font-bold text-amber-900">
          GitHub photo upload is not set up yet, so photo upload will not work.
          To enable uploads, add GITHUB_TOKEN in Vercel (fine-grained token, Contents write, only this repo — never send it in chat).
        </p>
      )}

      <form onSubmit={addJacket} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-7">
        <h2 className="font-[family-name:var(--font-archivo)] text-2xl font-black uppercase">Add a new jacket</h2>
        <p className="mt-1 text-sm font-semibold text-black/55">Fill colour, price, stock and front photo. Photo saves to GitHub, link saves in the database, jacket appears in the shop automatically.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><label className={label} htmlFor="name">Jacket name</label>
            <input id="name" name="name" className={input} defaultValue="Premium Rider Jacket" required /></div>
          <div><label className={label} htmlFor="colour">Colour *</label>
            <input id="colour" name="colour" className={input} placeholder="e.g. Maroon + Charcoal" required /></div>
          <div><label className={label} htmlFor="priceLkr">Price Rs. *</label>
            <input id="priceLkr" name="priceLkr" type="number" min="1" step="1" className={input} defaultValue="2950" required /></div>
          <div><label className={label} htmlFor="status">Status</label>
            <select id="status" name="status" className={input} defaultValue="active">
              <option value="active">Active — live in shop</option>
              <option value="draft">Draft — hidden</option>
            </select></div>
        </div>
        <div className="mt-4"><span className={label}>Stock per size</span>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {SIZES.map((size) => (
              <label key={size} className="text-center text-sm font-black">{size}
                <input name={`stock_${size}`} type="number" min="0" step="1" defaultValue="10" aria-label={`Stock size ${size}`}
                  className="mt-1 w-full rounded-xl border border-black/15 px-2 py-2.5 text-center font-semibold outline-none focus:border-[#c6a15b]" />
              </label>
            ))}
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><label className={label} htmlFor="description">Description</label>
            <textarea id="description" name="description" rows={3} className={input}
              defaultValue="Waterproof premium rider jacket with quilted inside and pockets. Cash on Delivery island-wide." /></div>
          <div><label className={label} htmlFor="features">Features (one per line)</label>
            <textarea id="features" name="features" rows={3} className={input} defaultValue={"Waterproof\nQuilted inside\nPockets"} /></div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {VIEWS.map((view) => (
            <div key={view.key} className="rounded-2xl bg-[#f6f3ec] p-3">
              <label className={label} htmlFor={`photo_${view.key}`}>{view.label}</label>
              {previews[view.key] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previews[view.key]} alt={`${view.key} preview`} className="mt-2 h-32 w-full rounded-xl bg-white object-contain" />
              )}
              <input id={`photo_${view.key}`} name={`photo_${view.key}`} type="file" accept="image/jpeg,image/png,image/webp"
                className="mt-2 w-full text-sm font-semibold"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setPreviews((p) => ({ ...p, [view.key]: file ? URL.createObjectURL(file) : "" }));
                }} />
              <p className="mt-1 text-xs font-semibold text-black/50">Choose image file — backend stores it in GitHub, link saves in database.</p>
            </div>
          ))}
        </div>
        <label className="mt-4 flex items-center gap-2 font-bold">
          <input type="checkbox" name="isFeatured" value="true" defaultChecked className="h-5 w-5 accent-black" />
          Featured jacket
        </label>
        <button disabled={saving === "add"} className="mt-5 w-full rounded-full bg-black px-8 py-4 font-[family-name:var(--font-archivo)] font-black uppercase text-white transition hover:bg-[#c6a15b] hover:text-black disabled:opacity-50 sm:w-auto">
          {saving === "add" ? "Adding jacket…" : "Add jacket to shop"}
        </button>
      </form>

      <section>
        <h2 className="font-[family-name:var(--font-archivo)] text-2xl font-black uppercase">Your jackets</h2>
        {loading ? <p className="mt-4 font-bold text-black/55">Loading jackets…</p> :
          products.length === 0 ? <p className="mt-4 font-bold text-black/55">No jackets in the database yet. Add the first one above.</p> : (
          <div className="mt-4 space-y-4">
            {products.map((product) => (
              <article key={product.id} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-start gap-4">
                  {product.images[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.images[0].url} alt={product.images[0].altText} className="h-24 w-24 rounded-2xl bg-[#f6f3ec] object-contain" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-black uppercase tracking-wider text-[#96742e]">{product.status}{product.isFeatured ? " · featured" : ""}</p>
                    <h3 className="font-[family-name:var(--font-archivo)] text-xl font-black uppercase">{product.subtitle} — {product.name}</h3>
                    <p className="break-all text-sm font-semibold text-black/50">/product/{product.slug}</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div><label className={label}>Name</label>
                    <input className={input} value={product.name} onChange={(e) => patchLocal(product.id, { name: e.target.value })} /></div>
                  <div><label className={label}>Colour</label>
                    <input className={input} value={product.subtitle} onChange={(e) => patchLocal(product.id, { subtitle: e.target.value })} /></div>
                  <div><label className={label}>Price Rs.</label>
                    <input className={input} type="number" min="1" step="1" value={product.variants[0]?.priceLkr ?? 2950}
                      onChange={(e) => patchLocal(product.id, { variants: product.variants.map((v) => ({ ...v, priceLkr: Number(e.target.value) })) })} /></div>
                  <div><label className={label}>Status</label>
                    <select className={input} value={product.status} onChange={(e) => patchLocal(product.id, { status: e.target.value })}>
                      <option value="active">Active — live</option>
                      <option value="draft">Draft — hidden</option>
                      <option value="archived">Archived — hidden</option>
                    </select></div>
                  <label className="flex items-end gap-2 pb-2 font-bold">
                    <input type="checkbox" checked={product.isFeatured} onChange={(e) => patchLocal(product.id, { isFeatured: e.target.checked })} className="h-5 w-5 accent-black" />
                    Featured
                  </label>
                </div>
                <div className="mt-3"><span className={label}>Stock per size</span>
                  <div className="mt-2 grid grid-cols-5 gap-2">
                    {product.variants.map((variant) => (
                      <label key={variant.size} className="text-center text-sm font-black">{variant.size}
                        <input type="number" min="0" step="1" value={variant.stockQuantity} aria-label={`${product.subtitle} stock ${variant.size}`}
                          onChange={(e) => patchVariant(product.id, variant.size, Number(e.target.value))}
                          className="mt-1 w-full rounded-xl border border-black/15 px-2 py-2.5 text-center font-semibold outline-none focus:border-[#c6a15b]" />
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <span className={label}>Replace photos (optional — new photo saves to GitHub)</span>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {VIEWS.map((view) => (
                      <div key={view.key} className="rounded-2xl bg-[#f6f3ec] p-3">
                        <label className={label} htmlFor={`edit-photo-${product.id}-${view.key}`}>{view.label.replace(" *", "")}</label>
                        {previews[`edit-${product.id}-${view.key}`] && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={previews[`edit-${product.id}-${view.key}`]} alt={`${view.key} preview`} className="mt-2 h-32 w-full rounded-xl bg-white object-contain" />
                        )}
                        <input id={`edit-photo-${product.id}-${view.key}`} type="file" accept="image/jpeg,image/png,image/webp" className="mt-2 w-full text-sm font-semibold"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            setPreviews((p) => ({ ...p, [`edit-${product.id}-${view.key}`]: file ? URL.createObjectURL(file) : "" }));
                          }} />
                        <p className="mt-1 text-xs font-semibold text-black/50">Choose image file — backend stores it in GitHub, link saves in database.</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button onClick={() => save(product)} disabled={saving === product.id}
                    className="rounded-full bg-black px-6 py-3 font-black text-white transition hover:bg-[#c6a15b] hover:text-black disabled:opacity-50">
                    {saving === product.id ? "Saving…" : "Save changes"}
                  </button>
                  <a href={`/product/${product.slug}`} target="_blank" rel="noreferrer"
                    className="rounded-full border-2 border-black px-6 py-3 font-black">View in shop</a>
                  <button onClick={() => remove(product)} disabled={saving === product.id}
                    className="rounded-full border-2 border-red-300 px-6 py-3 font-black text-red-700 disabled:opacity-50">
                    Delete / hide
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
