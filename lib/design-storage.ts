// Server-only storage for customer-designed jacket snapshots.
// Primary: GitHub repo public/images/designs/ via GITHUB_TOKEN (same token
// as admin product photos), public jsDelivr link returned immediately.
// Fallback: Supabase Storage bucket (service key, server only) so the
// WhatsApp order still carries a picture link if GitHub is not set up.
const REPO = process.env.GITHUB_REPO || "LahiruLuci/jacketjunction";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const BUCKET = process.env.SUPABASE_PRODUCT_BUCKET || "product-images";

function clean(value: string | undefined) {
  const v = value?.trim();
  return v && !v.includes("YOUR_") ? v : null;
}

export async function uploadDesignSnapshot(
  bytes: Buffer,
  contentType: string,
  designCode: string,
): Promise<{ url: string; storage: "github" | "supabase" }> {
  const ext = contentType === "image/png" ? "png" : "jpg";
  const safeCode = designCode.replace(/[^a-z0-9-]/gi, "-").toLowerCase() || "design";
  const stamp = Date.now();
  const githubToken = clean(process.env.GITHUB_TOKEN);

  if (githubToken) {
    const path = `public/images/designs/${safeCode}-${stamp}.${ext}`;
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Add customer jacket design ${safeCode}`,
        content: bytes.toString("base64"),
        branch: BRANCH,
      }),
    });
    if (res.ok) {
      return { url: `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}/${path}`, storage: "github" };
    }
    // Fall through to Supabase so a token problem does not lose the order picture.
  }

  const supabaseUrl = clean(process.env.NEXT_PUBLIC_SUPABASE_URL)?.replace(/\/$/, "");
  const serviceKey = clean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (supabaseUrl && serviceKey) {
    const objectPath = `designs/${safeCode}-${stamp}.${ext}`;
    const upload = () =>
      fetch(`${supabaseUrl}/storage/v1/object/${BUCKET}/${objectPath}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          apikey: serviceKey,
          "Content-Type": contentType,
          "x-upsert": "true",
        },
        body: new Uint8Array(bytes),
      });
    let res = await upload();
    if (res.status === 404) {
      // Bucket may not exist yet: create it public, then retry once.
      await fetch(`${supabaseUrl}/storage/v1/bucket`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          apikey: serviceKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }),
      }).catch(() => null);
      res = await upload();
    }
    if (res.ok) {
      return {
        url: `${supabaseUrl}/storage/v1/object/public/${BUCKET}/${objectPath}`,
        storage: "supabase",
      };
    }
  }

  throw new Error(
    "Design picture storage is not set up yet. Add GITHUB_TOKEN in Vercel (fine-grained token, Contents write, this repo only).",
  );
}
