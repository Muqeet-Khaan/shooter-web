-- FITFUEL PAKISTAN — Production Supabase PostgreSQL Schema
-- Run this SQL inside your Supabase SQL Editor when connecting a live database.

create extension if not exists "pgcrypto";

-- 1. PROFILES (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  phone text default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- 2. CATEGORIES
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  image text not null default '',
  created_at timestamptz not null default now()
);

-- 3. PRODUCTS
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  brand text not null default 'FitFuel Pakistan',
  category_id uuid references public.categories(id) on delete set null,
  category_slug text not null,
  price_pkr integer not null check (price_pkr >= 0),
  discount_price_pkr integer check (discount_price_pkr >= 0),
  stock integer not null default 0 check (stock >= 0),
  rating numeric(2,1) not null default 5.0,
  review_count integer not null default 0,
  popularity_score integer not null default 0,
  is_best_seller boolean not null default false,
  is_featured boolean not null default false,
  goals text[] not null default '{}',
  images text[] not null default '{}',
  short_description text not null default '',
  description text not null default '',
  key_benefits text[] not null default '{}',
  ingredients text not null default '',
  nutrition_sample_note text not null default '',
  nutrition_facts jsonb not null default '[]'::jsonb,
  serving_size text not null default '',
  servings_count text not null default '',
  recommended_usage text not null default '',
  target_audience text[] not null default '{}',
  is_demo_data boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. PRODUCT VARIANTS
create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  flavour text not null,
  sku text not null unique,
  price_pkr integer not null check (price_pkr >= 0),
  discount_price_pkr integer check (discount_price_pkr >= 0),
  stock integer not null default 0 check (stock >= 0)
);

-- 5. ADDRESSES
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null default 'Home',
  full_name text not null,
  phone text not null,
  city text not null,
  address text not null,
  postal_code text default '',
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. COUPONS
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  type text not null check (type in ('percent', 'fixed')),
  value integer not null check (value > 0),
  min_order_pkr integer not null default 0,
  active boolean not null default true,
  description text not null default '',
  usage_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 7. ORDERS
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  phone text not null,
  email text not null,
  city text not null,
  address text not null,
  postal_code text default '',
  delivery_instructions text default '',
  payment_method text not null check (payment_method in ('cod', 'bank_transfer', 'easypaisa', 'jazzcash')),
  payment_reference text default '',
  payment_status text not null default 'pending',
  status text not null default 'Order Placed' check (
    status in ('Order Placed', 'Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled')
  ),
  subtotal_pkr integer not null,
  shipping_pkr integer not null default 0,
  discount_pkr integer not null default 0,
  coupon_code text,
  total_pkr integer not null,
  status_history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. ORDER ITEMS
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_slug text not null,
  product_name text not null,
  product_image text not null default '',
  variant_id uuid references public.product_variants(id) on delete set null,
  size text default '',
  flavour text default '',
  unit_price_pkr integer not null,
  quantity integer not null check (quantity > 0),
  line_total_pkr integer not null
);

-- 9. REVIEWS
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  author_name text not null,
  city text default '',
  rating integer not null check (rating between 1 and 5),
  title text not null,
  comment text not null,
  is_demo_review boolean not null default false,
  verified_purchase boolean not null default false,
  status text not null default 'approved' check (status in ('approved', 'pending', 'hidden')),
  created_at timestamptz not null default now()
);

-- 10. WISHLIST
create table if not exists public.wishlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, product_id)
);

-- 11. BLOG ARTICLES
create table if not exists public.blog_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  category text not null,
  read_time text not null,
  published_at timestamptz not null default now(),
  author text not null,
  image text not null default '',
  tags text[] not null default '{}',
  sections jsonb not null default '[]'::jsonb,
  disclaimer text not null default ''
);

-- 12. SITE SETTINGS & NEWSLETTER
create table if not exists public.site_settings (
  id text primary key default 'default',
  config jsonb not null
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;
alter table public.wishlist enable row level security;
alter table public.coupons enable row level security;
alter table public.blog_articles enable row level security;
alter table public.site_settings enable row level security;

-- Public read access for catalog & content
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read products" on public.products for select using (true);
create policy "Public read variants" on public.product_variants for select using (true);
create policy "Public read approved reviews" on public.reviews for select using (status = 'approved');
create policy "Public read blog" on public.blog_articles for select using (true);
create policy "Public read site settings" on public.site_settings for select using (true);

-- Customer-scoped policies
create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id);
create policy "Users manage own addresses" on public.addresses for all using (auth.uid() = user_id);
create policy "Users manage own wishlist" on public.wishlist for all using (auth.uid() = user_id);
create policy "Users read own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Users read own order items" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
);

-- Storage bucket for product images (create 'product-images' bucket in Supabase dashboard with public read)
