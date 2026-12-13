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

  const products = [
    {
      slug: "olive-green-premium-rider-jacket",
      subtitle: "Olive Green",
      colour: "Olive Green",
      skuPrefix: "JJ-OLIVE",
      folder: "olive-green-jacket",
      sortOrder: 1,
      images: [
        { viewType: "front", file: "front.webp", alt: "Olive green premium rider jacket front view" },
        { viewType: "side", file: "side.webp", alt: "Olive green premium rider jacket side view" },
        { viewType: "back", file: "back.webp", alt: "Olive green premium rider jacket back view" },
        { viewType: "inside", file: "inside.webp", alt: "Olive green premium rider jacket quilted inside" },
      ],
    },
    {
      slug: "red-grey-premium-rider-jacket",
      subtitle: "Red + Slate Grey",
      colour: "Red + Slate Grey",
      skuPrefix: "JJ-RED",
      folder: "red-grey-jacket",
      sortOrder: 2,
      images: [
        { viewType: "front", file: "front.webp", alt: "Red and slate grey premium rider jacket front view" },
        { viewType: "back", file: "back.webp", alt: "Red and slate grey premium rider jacket back view" },
      ],
    },
    {
      slug: "blue-black-premium-rider-jacket",
      subtitle: "Blue + Black",
      colour: "Blue + Black",
      skuPrefix: "JJ-BLUE",
      folder: "blue-black-jacket",
      sortOrder: 3,
      images: [
        { viewType: "front", file: "front.webp", alt: "Blue and black premium rider jacket front view" },
        { viewType: "back", file: "back.webp", alt: "Blue and black premium rider jacket back view" },
      ],
    },
  ] as const;

  for (const item of products) {
    const product = await db.product.upsert({
      where: { slug: item.slug },
      update: {
        name: "Premium Rider Jacket",
        subtitle: item.subtitle,
        description: "Waterproof premium rider jacket with quilted inside and pockets. Cash on Delivery island-wide.",
        features: ["Waterproof", "Quilted inside", "Pockets"],
        status: "active",
        isFeatured: true,
        sortOrder: item.sortOrder,
        categoryId: category.id,
      },
      create: {
        name: "Premium Rider Jacket",
        slug: item.slug,
        subtitle: item.subtitle,
        description: "Waterproof premium rider jacket with quilted inside and pockets. Cash on Delivery island-wide.",
        features: ["Waterproof", "Quilted inside", "Pockets"],
        status: "active",
        isFeatured: true,
        sortOrder: item.sortOrder,
        categoryId: category.id,
        seoTitle: `Premium Rider Jacket ${item.subtitle} | Jacket Junction`,
        seoDescription: `${item.subtitle} waterproof rider jacket with quilted inside. Rs. 2,950. Cash on Delivery island-wide.`,
      },
    });

    for (const size of SIZES) {
      const sku = `${item.skuPrefix}-${size}`;
      const existing = await db.productVariant.findUnique({ where: { sku } });
      const variant = await db.productVariant.upsert({
        where: { sku },
        update: { priceLkr: PRICE_LKR, isActive: true },
        create: { productId: product.id, sku, colour: item.colour, size, priceLkr: PRICE_LKR, stockQuantity: STOCK_PER_SIZE },
      });
      if (!existing) {
        await db.inventoryMovement.create({
          data: { variantId: variant.id, changeQuantity: STOCK_PER_SIZE, reason: "stock_in", note: "Initial stock" },
        });
      }
    }

    await db.productImage.deleteMany({ where: { productId: product.id } });
    await db.productImage.createMany({
      data: item.images.map((image, index) => ({
        productId: product.id,
        url: `/images/products/${item.folder}/${image.file}`,
        altText: image.alt,
        viewType: image.viewType,
        sortOrder: index,
      })),
    });
  }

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

  console.log("Seed done: 3 jackets, 5 sizes x 10 stock each, Rs. 2,950");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
