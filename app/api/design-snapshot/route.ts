import { NextResponse } from "next/server";
import { uploadDesignSnapshot } from "@/lib/design-storage";

// Customer customizer order: the browser captures the 3D jacket front view,
// uploads it here, and gets back a public picture link that is placed inside
// the WhatsApp order message, so Tom sees the exact designed jacket.
const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png"]);

function text(form: FormData, key: string, max = 80) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const image = form.get("image");
    if (!(image instanceof File) || image.size === 0) {
      return NextResponse.json({ error: "Design picture is missing." }, { status: 400 });
    }
    if (!ALLOWED.has(image.type)) {
      return NextResponse.json({ error: "Design picture must be JPG or PNG." }, { status: 400 });
    }
    if (image.size > MAX_BYTES) {
      return NextResponse.json({ error: "Design picture is too large." }, { status: 400 });
    }

    const design = {
      designCode: text(form, "designCode", 40) || "JJ3D-DESIGN",
      top: text(form, "top"),
      bottom: text(form, "bottom"),
      stripe: text(form, "stripe"),
      size: text(form, "size", 10),
      model: text(form, "model", 20),
      skin: text(form, "skin"),
    };

    const bytes = Buffer.from(await image.arrayBuffer());
    const { url, storage } = await uploadDesignSnapshot(bytes, image.type, design.designCode);

    // Record the design in the existing settings table (no migration risk:
    // key/value JSON already exists). Graceful: a record failure must never
    // block the WhatsApp order, the picture link is the important part.
    const id = `${design.designCode}-${Date.now()}`;
    let recorded = false;
    try {
      const { db } = await import("@/lib/db");
      await db.setting.upsert({
        where: { key: `design:${id}` },
        create: {
          key: `design:${id}`,
          value: { ...design, imageUrl: url, storage, createdAt: new Date().toISOString() },
        },
        update: {
          value: { ...design, imageUrl: url, storage, createdAt: new Date().toISOString() },
        },
      });
      recorded = true;
    } catch {
      recorded = false;
    }

    return NextResponse.json({ ok: true, id, imageUrl: url, storage, recorded, design });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Design picture upload failed." },
      { status: 500 },
    );
  }
}
