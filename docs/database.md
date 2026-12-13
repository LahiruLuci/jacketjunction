# Jacket Junction database v1

Cash on Delivery only. Money is whole LKR (`Int`), never float.

## Tables
profiles, categories, products, product_variants, product_images,
inventory_movements, carts, cart_items, orders, order_items,
order_status_history, delivery_rates, settings.

Product = what customer sees. Variant (colour + size) = SKU, price and stock.
Orders store snapshots so later catalogue changes never change old orders.

## Apply to Supabase (choose ONE way)
A) Prisma: fill `.env` from `.env.example` (Prisma reads `.env`, not `.env.local`; copy same values to `.env.local` for Next.js), then `npx prisma migrate dev --name database_v1`,
   then run the RLS section at the end of `supabase/migrations/202612130001_database_v1.sql`.
B) SQL only: paste the whole migration file into Supabase SQL Editor and run once.

Never commit `.env` or `.env.local`. Never share database password or service role key in chat.

## Checkout rule
In one transaction: check available stock (stock - reserved), reserve,
create order + item snapshots, write inventory movement + status history.
Cancel/return releases the reservation.
