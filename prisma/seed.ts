import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

// Real product data supplied by Tom, 13 Dec 2026.
const PRICE_LKR = 2950;
const SIZES = ["S", "M", "L", "XL", "XXL"] as const;
const STOCK_PER_SIZE = 10;
const DELIVERY_FEE_LKR = 400;
const DELIVERY_DAYS = 3;

async function main() {
  const category = await db.category.upsert({
    where: { slug: "bike-jackets" },
    update: { name: "Bike Jackets", isActive: true },
    create: { name: "Bike Jackets", slug: "bike-jackets", sortOrder: 1 },
  });

  const product = await db.product.upsert({
    where: { slug: "olive-green-premium-rider-jacket" },
    update: {
      name: "Premium Rider Jacket",
      subtitle: "Olive Green",
      description:
        "Waterproof premium rider jacket with quilted inside and pockets. Cash on Delivery island-wide.",
      features: ["Waterproof", "Quilted inside", "Pockets"],
      status: "active",
      isFeatured: true,
      categoryId: category.id,
    },
    create: {
      name: "Premium Rider Jacket",
      slug: "olive-green-premium-rider-jacket",
      subtitle: "Olive Green",
      description:
        "Waterproof premium rider jacket with quilted inside and pockets. Cash on Delivery island-wide.",
      features: ["Waterproof", "Quilted inside", "Pockets"],
      status: "active",
      isFeatured: true,
      sortOrder: 1,
      categoryId: category.id,
      seoTitle: "Premium Rider Jacket Olive Green | Jacket Junction",
      seoDescription:
        "Olive green waterproof rider jacket with quilted inside. Rs. 2,950. Cash on Delivery island-wide.",
    },
  });

  for (const size of SIZES) {
    const sku = `JJ-OLIVE-${size}`;
    const existing = await db.productVariant.findUnique({ where: { sku } });
    const variant = await db.productVariant.upsert({
      where: { sku },
      update: { priceLkr: PRICE_LKR, isActive: true },
      create: {
        productId: product.id,
        sku,
        colour: "Olive Green",
        size,
        priceLkr: PRICE_LKR,
        stockQuantity: STOCK_PER_SIZE,
      },
    });
    if (!existing) {
      await db.inventoryMovement.create({
        data: {
          variantId: variant.id,
          changeQuantity: STOCK_PER_SIZE,
          reason: "stock_in",
          note: "Initial stock",
        },
      });
    }
  }

  const images = [
    { viewType: "front", file: "front.webp", alt: "Olive green premium rider jacket front view" },
    { viewType: "side", file: "side.webp", alt: "Olive green premium rider jacket side view" },
    { viewType: "back", file: "back.webp", alt: "Olive green premium rider jacket back view" },
    { viewType: "inside", file: "inside.webp", alt: "Olive green premium rider jacket quilted inside" },
  ] as const;

  await db.productImage.deleteMany({ where: { productId: product.id } });
  await db.productImage.createMany({
    data: images.map((image, index) => ({
      productId: product.id,
      url: `/images/products/olive-green-jacket/${image.file}`,
      altText: image.alt,
      viewType: image.viewType,
      sortOrder: index,
    })),
  });

  const existingRate = await db.deliveryRate.findFirst({
    where: { zoneName: "Island-wide" },
  });
  if (existingRate) {
    await db.deliveryRate.update({
      where: { id: existingRate.id },
      data: {
        feeLkr: DELIVERY_FEE_LKR,
        estimatedDaysMin: DELIVERY_DAYS,
        estimatedDaysMax: DELIVERY_DAYS,
        isActive: true,
      },
    });
  } else {
    await db.deliveryRate.create({
      data: {
        zoneName: "Island-wide",
        feeLkr: DELIVERY_FEE_LKR,
        estimatedDaysMin: DELIVERY_DAYS,
        estimatedDaysMax: DELIVERY_DAYS,
      },
    });
  }

  const settings: Record<string, unknown> = {
    shop_name: "Jacket Junction",
    whatsapp_numbers: ["94776978554", "94783183454"],
    payment_method: "cod",
    delivery_note: "Island-wide delivery in 3 days. Cash on Delivery.",
  };
  for (const [key, value] of Object.entries(settings)) {
    await db.setting.upsert({
      where: { key },
      update: { value: value as never },
      create: { key, value: value as never },
    });
  }

  console.log("Seed done: Premium Rider Jacket, 5 sizes x 10 stock, Rs. 2,950");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
