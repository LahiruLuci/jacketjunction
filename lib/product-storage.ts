// Server-only photo storage for admin product uploads.
// Uses Supabase Storage REST API with the service-role key (never exposed to
// the browser). Bucket name from SUPABASE_PRODUCT_BUCKET, default
// "product-images". The bucket is created automatically (public read) on
// first upload when the service key allows it.
const BUCKET = process.env.SUPABASE_PRODUCT_BUCKET || "product-images";

function config() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url.includes("PROJECT_REF") || key.includes("YOUR_")) return null;
  return { url, key };
}

export function storageConfigured() {
  return Boolean(config());
}

async function ensureBucket(url: string, key: string) {
  const headers = { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": "application/json" };
  const check = await fetch(`${url}/storage/v1/bucket/${BUCKET}`, { headers });
  if (check.ok) return;
  const create = await fetch(`${url}/storage/v1/bucket`, {
    method: "POST",
    headers,
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true, file_size_limit: 8388608 }),
  });
  if (!create.ok && create.status !== 409) {
    throw new Error(
      `Photo storage bucket "${BUCKET}" could not be created automatically. In Supabase go to Storage, create a public bucket named "${BUCKET}", then try again.`,
    );
  }
}

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function uploadProductPhoto(file: File, slug: string, view: string): Promise<string> {
  const cfg = config();
  if (!cfg) {
    throw new Error(
      "Photo storage is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel, or paste a photo URL instead.",
    );
  }
  const ext = EXT[file.type];
  if (!ext) throw new Error("Photos must be JPG, PNG or WebP.");
  if (file.size > 8 * 1024 * 1024) throw new Error("Each photo must be under 8 MB.");
  await ensureBucket(cfg.url, cfg.key);
  const path = `${slug}/${view}-${Date.now()}.${ext}`;
  const res = await fetch(`${cfg.url}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.key}`,
      apikey: cfg.key,
      "Content-Type": file.type,
      "x-upsert": "true",
    },
    body: Buffer.from(await file.arrayBuffer()),
  });
  if (!res.ok) throw new Error(`Photo upload failed (${res.status}). Check the Supabase Storage bucket "${BUCKET}" is public.`);
  return `${cfg.url}/storage/v1/object/public/${BUCKET}/${path}`;
}
