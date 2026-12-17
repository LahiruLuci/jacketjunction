import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/admin";
import type { Prisma } from "@prisma/client";
import { storageConfigured, uploadProductPhoto } from "@/lib/product-storage";

export const instant = false;

const SIZES = ["S", "M", "L", "XL", "XXL"] as const;
const VIEWS = ["front", "back", "side", "inside"] as const;
const STATUSES = ["draft", "active", "archived"] as const;

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

function refreshShop(slug?: string) {
  try { revalidateTag("product-cards", "max"); } catch { /* cache refresh is best-effort */ }
  revalidatePath("/");
  revalidatePath("/shop");
  if (slug) revalidatePath(`/product/${slug}`);
}

async function requireAdmin() {
  return (await isAdmin()) ? null : NextResponse.json({ error: "Not logged in." }, { status: 401 });
}

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const { db } = await import("@/lib/db");
    const products = await db.product.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        variants: { orderBy: { size: "asc" } },
      },
    });
    return NextResponse.json({
      storageConfigured: storageConfigured(),
      products: products.map((p: (typeof products)[number]) => ({
        id: p.id, name: p.name, slug: p.slug, subtitle: p.subtitle ?? "",
        description: p.description ?? "", features: p.features, status: p.status,
        isFeatured: p.isFeatured,
        images: p.images.map((i: (typeof p.images)[number]) => ({ url: i.url, viewType: i.viewType, altText: i.altText })),
        variants: SIZES.map((size) => {
          const v = p.variants.find((x: (typeof p.variants)[number]) => x.size === size);
          return { size, priceLkr: v?.priceLkr ?? p.variants[0]?.priceLkr ?? 2950, stockQuantity: v?.stockQuantity ?? 0, isActive: v?.isActive ?? true };
        }),
      })),
    });
  } catch {
    return NextResponse.json({ error: "Could not load products from the database." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const form = await request.formData();
    const name = String(form.get("name") || "").trim();
    const colour = String(form.get("colour") || "").trim();
    const description = String(form.get("description") || "").trim();
    const features = String(form.get("features") || "").split("\n").map((f) => f.trim()).filter(Boolean).slice(0, 12);
    const priceLkr = Number(form.get("priceLkr"));
    const statusRaw = String(form.get("status") || "active");
    const isFeatured = form.get("isFeatured") === "true";
    if (!name || !colour) return NextResponse.json({ error: "Jacket name and colour are required." }, { status: 400 });
    if (!Number.isInteger(priceLkr) || priceLkr <= 0) return NextResponse.json({ error: "Price must be a whole rupee amount above 0." }, { status: 400 });
    if (!STATUSES.includes(statusRaw as (typeof STATUSES)[number])) return NextResponse.json({ error: "Bad status." }, { status: 400 });
    const status = statusRaw as (typeof STATUSES)[number];
    const stocks = SIZES.map((size) => Number(form.get(`stock_${size}`) ?? 0));
    if (stocks.some((s) => !Number.isInteger(s) || s < 0)) return NextResponse.json({ error: "Stock must be 0 or more for every size." }, { status: 400 });

    const { db } = await import("@/lib/db");
    let slug = slugify(String(form.get("slug") || "") || `${colour}-${name}`);
    if (!slug) slug = `jacket-${Date.now()}`;
    if (await db.product.findUnique({ where: { slug }, select: { id: true } })) {
      return NextResponse.json({ error: `A jacket with web address "${slug}" already exists. Change the colour/name or edit that jacket.` }, { status: 409 });
    }

    // Photos: uploaded files first, pasted URLs as fallback.
    const images: { url: string; viewType: (typeof VIEWS)[number]; altText: string; sortOrder: number }[] = [];
    for (const [index, view] of VIEWS.entries()) {
      const file = form.get(`photo_${view}`);
      const url = String(form.get(`photoUrl_${view}`) || "").trim();
      if (file instanceof File && file.size > 0) {
        images.push({ url: await uploadProductPhoto(file, slug, view), viewType: view, altText: `${colour} ${name} ${view} view`, sortOrder: index });
      } else if (url) {
        if (!/^https?:\/\//.test(url) && !url.startsWith("/")) return NextResponse.json({ error: `${view} photo URL must start with https://` }, { status: 400 });
        images.push({ url, viewType: view, altText: `${colour} ${name} ${view} view`, sortOrder: index });
      }
    }
    if (images.length === 0) return NextResponse.json({ error: "Add at least the front photo (upload or paste a photo URL)." }, { status: 400 });

    const category = await db.category.upsert({
      where: { slug: "bike-jackets" },
      update: { isActive: true },
      create: { name: "Bike Jackets", slug: "bike-jackets", sortOrder: 1 },
    });
    const skuBase = `JJ-${slugify(colour).replace(/-/g, "").slice(0, 10).toUpperCase() || "NEW"}-${Date.now().toString(36).toUpperCase()}`;
    const product = await db.$transaction(async (tx: Prisma.TransactionClient) => {
      const created = await tx.product.create({
        data: {
          name, slug, subtitle: colour, description: description || null, features,
          status, isFeatured, categoryId: category.id,
          seoTitle: `${name} ${colour} | Jacket Junction`,
          seoDescription: `${colour} ${name}. Rs. ${priceLkr.toLocaleString("en-LK")}. Cash on Delivery island-wide.`,
          images: { create: images },
          variants: {
            create: SIZES.map((size, i) => ({
              sku: `${skuBase}-${size}`, colour, size, priceLkr,
              stockQuantity: stocks[i], isActive: true,
            })),
          },
        },
        include: { variants: true },
      });
      for (const variant of created.variants) {
        if (variant.stockQuantity > 0) {
          await tx.inventoryMovement.create({ data: { variantId: variant.id, changeQuantity: variant.stockQuantity, reason: "stock_in", note: "Added in admin" } });
        }
      }
      return created;
    });
    refreshShop(slug);
    return NextResponse.json({ ok: true, id: product.id, slug, message: status === "active" ? "Jacket added and live in the shop." : "Jacket saved. It is not live until status is Active." });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not add the jacket." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    // Edit sends multipart form data so replacement photos can ride along;
    // plain JSON still works for text-only edits.
    let body: Record<string, unknown> = {};
    let form: FormData | null = null;
    if ((request.headers.get("content-type") || "").includes("multipart/form-data")) {
      form = await request.formData();
      body = {
        id: String(form.get("id") || ""),
        name: String(form.get("name") || ""),
        colour: String(form.get("colour") || ""),
        description: String(form.get("description") || ""),
        features: String(form.get("features") || "").split("\n"),
        priceLkr: Number(form.get("priceLkr")),
        status: String(form.get("status") || ""),
        isFeatured: form.get("isFeatured") === "true",
        stocks: Object.fromEntries(SIZES.map((size) => [size, Number(form?.get(`stock_${size}`) ?? NaN)])),
      };
    } else {
      body = await request.json().catch(() => ({}));
    }
    const { id, name, colour, description, features, priceLkr, status, isFeatured, stocks } = body as {
      id?: string; name?: string; colour?: string; description?: string; features?: string[];
      priceLkr?: number; status?: string; isFeatured?: boolean; stocks?: Record<string, number>;
    };
    if (!id) return NextResponse.json({ error: "Missing jacket." }, { status: 400 });
    if (status !== undefined && status !== "" && !STATUSES.includes(status as (typeof STATUSES)[number])) return NextResponse.json({ error: "Bad status." }, { status: 400 });
    if (priceLkr !== undefined && (!Number.isInteger(priceLkr) || priceLkr <= 0)) return NextResponse.json({ error: "Price must be a whole rupee amount above 0." }, { status: 400 });
    const { db } = await import("@/lib/db");
    const existing = await db.product.findUnique({ where: { id }, include: { variants: true } });
    if (!existing) return NextResponse.json({ error: "Jacket not found." }, { status: 404 });
    // Replacement photos upload to GitHub first; links replace the old view.
    const newImages: { url: string; viewType: (typeof VIEWS)[number]; altText: string; sortOrder: number }[] = [];
    if (form) {
      for (const [index, view] of VIEWS.entries()) {
        const file = form.get(`photo_${view}`);
        const url = String(form.get(`photoUrl_${view}`) || "").trim();
        if (file instanceof File && file.size > 0) {
          newImages.push({ url: await uploadProductPhoto(file, existing.slug, view), viewType: view, altText: `${existing.subtitle ?? ""} ${existing.name} ${view} view`, sortOrder: index });
        } else if (url) {
          if (!/^https?:\/\//.test(url) && !url.startsWith("/")) return NextResponse.json({ error: `${view} photo URL must start with https://` }, { status: 400 });
          newImages.push({ url, viewType: view, altText: `${existing.subtitle ?? ""} ${existing.name} ${view} view`, sortOrder: index });
        }
      }
    }
    await db.$transaction(async (tx: Prisma.TransactionClient) => {
      await tx.product.update({
        where: { id },
        data: {
          name: typeof name === "string" && name.trim() ? name.trim() : undefined,
          subtitle: typeof colour === "string" && colour.trim() ? colour.trim() : undefined,
          description: typeof description === "string" ? description.trim() || null : undefined,
          features: Array.isArray(features) ? features.map(String).map((f: string) => f.trim()).filter(Boolean).slice(0, 12) : undefined,
          status: status ? (status as (typeof STATUSES)[number]) : undefined, isFeatured: typeof isFeatured === "boolean" ? isFeatured : undefined,
        },
      });
      for (const image of newImages) {
        await tx.productImage.deleteMany({ where: { productId: id, viewType: image.viewType } });
        await tx.productImage.create({ data: { productId: id, ...image } });
      }
      for (const variant of existing.variants) {
        const nextStock = stocks && Number.isInteger(stocks[variant.size]) ? stocks[variant.size] : undefined;
        if (nextStock !== undefined && nextStock < 0) throw new Error("Stock cannot be below 0.");
        await tx.productVariant.update({
          where: { id: variant.id },
          data: {
            priceLkr: priceLkr ?? undefined,
            colour: typeof colour === "string" && colour.trim() ? colour.trim() : undefined,
            stockQuantity: nextStock,
          },
        });
        if (nextStock !== undefined && nextStock !== variant.stockQuantity) {
          await tx.inventoryMovement.create({ data: { variantId: variant.id, changeQuantity: nextStock - variant.stockQuantity, reason: "adjustment", note: "Edited in admin" } });
        }
      }
    });
    refreshShop(existing.slug);
    return NextResponse.json({ ok: true, message: "Jacket saved." });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not save the jacket." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  try {
    const { id } = await request.json().catch(() => ({}));
    if (!id) return NextResponse.json({ error: "Missing jacket." }, { status: 400 });
    const { db } = await import("@/lib/db");
    const product = await db.product.findUnique({
      where: { id },
      include: { variants: { include: { _count: { select: { orderItems: true } } } } },
    });
    if (!product) return NextResponse.json({ error: "Jacket not found." }, { status: 404 });
    const ordered = product.variants.some((v: (typeof product.variants)[number]) => v._count.orderItems > 0);
    if (ordered) {
      await db.product.update({ where: { id }, data: { status: "archived", isFeatured: false } });
      refreshShop(product.slug);
      return NextResponse.json({ ok: true, archived: true, message: "This jacket has orders, so it was hidden (archived) instead of deleted. Order history stays safe." });
    }
    await db.product.delete({ where: { id } });
    refreshShop(product.slug);
    return NextResponse.json({ ok: true, message: "Jacket deleted." });
  } catch {
    return NextResponse.json({ error: "Could not delete the jacket." }, { status: 500 });
  }
}
