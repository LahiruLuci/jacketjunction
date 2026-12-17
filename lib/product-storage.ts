// Server-only photo storage for admin product uploads.
// Tom chose GitHub storage: each uploaded photo is committed to this repo at
// public/images/products/<slug>/<view>-<timestamp>.<ext> through the GitHub
// Contents API, and the public jsDelivr link is stored in the database
// (product_images.url). jsDelivr serves the file immediately, so the shop
// does not wait for a Vercel redeploy after every photo.
//
// Setup (Tom does this himself, never in chat): create a fine-grained
// GitHub token with Contents read/write for ONLY LahiruLuci/jacketjunction,
// then add it in Vercel as GITHUB_TOKEN. Optional overrides:
// GITHUB_REPO (owner/name), GITHUB_BRANCH (default "main").
const REPO = process.env.GITHUB_REPO || "LahiruLuci/jacketjunction";
const BRANCH = process.env.GITHUB_BRANCH || "main";

function token() {
  const value = process.env.GITHUB_TOKEN?.trim();
  if (!value || value.includes("YOUR_")) return null;
  return value;
}

export function storageConfigured() {
  return Boolean(token());
}

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function uploadProductPhoto(file: File, slug: string, view: string): Promise<string> {
  const ext = EXT[file.type];
  if (!ext) throw new Error("Photos must be JPG, PNG or WebP.");
  if (file.size > 8 * 1024 * 1024) throw new Error("Each photo must be under 8 MB. The admin page shrinks big photos automatically — try a smaller photo.");
  const auth = token();
  if (!auth) {
    throw new Error(
      "GitHub photo upload is not set up yet. Add GITHUB_TOKEN in Vercel (fine-grained token, Contents write, this repo only), or paste a photo URL instead.",
    );
  }
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const path = `public/images/products/${safeSlug}/${view}-${Date.now()}.${ext}`;
  const content = Buffer.from(await file.arrayBuffer()).toString("base64");
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${auth}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: `Add jacket photo ${safeSlug} ${view}`,
      content,
      branch: BRANCH,
    }),
  });
  if (!res.ok) {
    const detail = res.status === 401 || res.status === 403
      ? "the GITHUB_TOKEN is wrong or has no Contents write permission for this repo"
      : res.status === 404
        ? `repo ${REPO} or branch ${BRANCH} was not found for this token`
        : `GitHub answered ${res.status}`;
    throw new Error(`Photo upload to GitHub failed: ${detail}. Check the token in Vercel, or paste a photo URL instead.`);
  }
  return `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}/${path}`;
}
