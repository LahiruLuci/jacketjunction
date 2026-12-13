-- Jacket Junction database v1 (Supabase PostgreSQL)
-- Run once in Supabase SQL Editor, OR apply with Prisma migrate.
-- Do not run both ways on the same database.

create extension if not exists pgcrypto;

create type "UserRole" as enum ('admin','customer');
create type "ProductStatus" as enum ('draft','active','archived');
create type "ImageViewType" as enum ('front','back','side','inside','detail','lifestyle');
create type "InventoryReason" as enum ('stock_in','order_reserved','order_cancelled','order_returned','adjustment','damaged');
create type "CartStatus" as enum ('active','converted','abandoned','expired');
create type "OrderStatus" as enum ('pending_confirmation','confirmed','packed','shipped','delivered','cancelled','returned');
create type "PaymentMethod" as enum ('cod');
create type "PaymentStatus" as enum ('unpaid','collected','failed','refunded');

create table profiles (
  id uuid primary key,
  role "UserRole" not null default 'customer',
  name text, phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null, slug text not null unique,
  sort_order int not null default 0, is_active boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  name text not null, slug text not null unique, subtitle text, description text,
  features text[] not null default '{}', material text, care_info text,
  status "ProductStatus" not null default 'draft',
  is_featured boolean not null default false, sort_order int not null default 0,
  seo_title text, seo_description text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  sku text not null unique, colour text not null, size text not null,
  price_lkr int not null check (price_lkr >= 0),
  compare_at_price_lkr int check (compare_at_price_lkr is null or compare_at_price_lkr >= 0),
  stock_quantity int not null default 0 check (stock_quantity >= 0),
  reserved_quantity int not null default 0 check (reserved_quantity >= 0 and reserved_quantity <= stock_quantity),
  low_stock_threshold int not null default 3 check (low_stock_threshold >= 0),
  weight_grams int check (weight_grams is null or weight_grams > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (product_id, colour, size)
);

create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  variant_id uuid references product_variants(id) on delete set null,
  url text not null, alt_text text not null,
  view_type "ImageViewType" not null default 'detail',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table carts (
  id uuid primary key default gen_random_uuid(),
  guest_token text not null unique,
  customer_id uuid references profiles(id) on delete set null,
  status "CartStatus" not null default 'active', expires_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references carts(id) on delete cascade,
  variant_id uuid not null references product_variants(id) on delete cascade,
  quantity int not null default 1 check (quantity > 0 and quantity <= 20),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (cart_id, variant_id)
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  cart_id uuid references carts(id) on delete set null,
  customer_id uuid references profiles(id) on delete set null,
  customer_name text not null, phone_whatsapp text not null, email text,
  address_line text not null, city text not null, district text not null, postal_code text,
  customer_note text, admin_note text,
  subtotal_lkr int not null check (subtotal_lkr >= 0),
  delivery_fee_lkr int not null default 0 check (delivery_fee_lkr >= 0),
  discount_lkr int not null default 0 check (discount_lkr >= 0),
  total_lkr int not null check (total_lkr >= 0),
  payment_method "PaymentMethod" not null default 'cod',
  payment_status "PaymentStatus" not null default 'unpaid',
  order_status "OrderStatus" not null default 'pending_confirmation',
  idempotency_key text not null unique,
  confirmed_at timestamptz, shipped_at timestamptz, delivered_at timestamptz, cancelled_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (total_lkr = subtotal_lkr + delivery_fee_lkr - discount_lkr)
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  variant_id uuid references product_variants(id) on delete set null,
  product_name_snapshot text not null, colour_snapshot text not null,
  size_snapshot text not null, sku_snapshot text not null, image_url_snapshot text,
  unit_price_lkr int not null check (unit_price_lkr >= 0),
  quantity int not null check (quantity > 0),
  line_total_lkr int not null check (line_total_lkr = unit_price_lkr * quantity),
  created_at timestamptz not null default now()
);

create table inventory_movements (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references product_variants(id) on delete restrict,
  order_id uuid references orders(id) on delete set null,
  change_quantity int not null check (change_quantity <> 0),
  reason "InventoryReason" not null, note text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  old_status "OrderStatus", new_status "OrderStatus" not null, note text,
  changed_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table delivery_rates (
  id uuid primary key default gen_random_uuid(),
  zone_name text not null, district text unique,
  fee_lkr int not null check (fee_lkr >= 0),
  free_delivery_threshold_lkr int check (free_delivery_threshold_lkr is null or free_delivery_threshold_lkr >= 0),
  estimated_days_min int, estimated_days_max int,
  is_active boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table settings (
  key text primary key, value jsonb not null,
  updated_at timestamptz not null default now()
);

create index products_status_featured_idx on products(status, is_featured, sort_order);
create index products_category_status_idx on products(category_id, status);
create index variants_product_active_idx on product_variants(product_id, is_active);
create index images_product_sort_idx on product_images(product_id, sort_order);
create index movements_variant_date_idx on inventory_movements(variant_id, created_at);
create index carts_status_expiry_idx on carts(status, expires_at);
create index orders_status_date_idx on orders(order_status, created_at);
create index orders_phone_date_idx on orders(phone_whatsapp, created_at);
create index order_items_order_idx on order_items(order_id);
create index status_history_order_date_idx on order_status_history(order_id, created_at);

-- Row Level Security: deny by default, public read for active catalogue only.
alter table profiles enable row level security;
alter table categories enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
alter table product_images enable row level security;
alter table inventory_movements enable row level security;
alter table carts enable row level security;
alter table cart_items enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_status_history enable row level security;
alter table delivery_rates enable row level security;
alter table settings enable row level security;

create policy "public read active categories" on categories for select using (is_active = true);
create policy "public read active products" on products for select using (status = 'active');
create policy "public read active variants" on product_variants for select using (
  is_active = true and exists (select 1 from products p where p.id = product_id and p.status = 'active')
);
create policy "public read product images" on product_images for select using (
  exists (select 1 from products p where p.id = product_id and p.status = 'active')
);
create policy "public read active delivery rates" on delivery_rates for select using (is_active = true);
-- No public policies for profiles, carts, orders, movements, history, settings.
-- Server-side code (Prisma / service role) manages those; admin checks happen in server actions.
