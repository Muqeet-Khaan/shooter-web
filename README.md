# FITFUEL PAKISTAN — Complete D2C E-Commerce Website

**Tagline:** Fuel Your Fitness Goals.

Helping Pakistan reach fitness goals with trusted protein, creatine, and nutrition products at affordable PKR prices.

## Tech Stack
- **Frontend:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`#0B0D0C` deep black, `#171B19` charcoal, `#B7F532` electric lime)
- **Backend / APIs:** Next.js Route Handlers (`src/app/api/**`) with Zod validation & signed HttpOnly JWT session cookies (`jose` + `bcryptjs`)
- **Database & Storage Ready:** Full Supabase PostgreSQL schema (`supabase/schema.sql`) + RLS policies; automatic **Demonstration Mode** backed by local JSON storage (`data/demo-db.json`) when Supabase env vars are not set.

## Included Pages
1. `/` — Home (Announcement bar, Hero, Featured Categories, Best Sellers, Shop by Goal, Trust Grid, Demo Reviews, Promo Banner, Educational Guides, Newsletter, Footer)
2. `/shop` — Full catalog with live search, category/goal/PKR price filters & sorting
3. `/products/[slug]` — Variant selection (size & flavour), gallery, 10 detail sections, reviews & JSON-LD structured data
4. `/goals` — Goal-based supplement stacks
5. `/cart` — Persistent shopping cart & coupon validation
6. `/checkout` — Pakistan delivery form + Cash on Delivery, Bank Transfer, Easypaisa, JazzCash
7. `/track-order` — Live order tracking timeline
8. `/account` — Customer login, registration, saved addresses, order history & wishlist
9. `/wishlist` — Saved items page
10. `/blog` & `/blog/[slug]` — 6 educational fitness & nutrition guides
11. `/about`, `/contact`, `/faq`, `/policies/[slug]`
12. `/admin` — Protected Admin Dashboard (KPIs, charts, product CRUD & image upload, order status management, coupons, shipping & banner config)

## Getting Started
```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` if connecting live Supabase credentials or analytics IDs.

## Demo Testing Accounts
- **Customer:** `ali.hassan@example.pk` / `Customer@FitFuel2026`
- **Admin:** `admin@fitfuel.pk` / `Admin@FitFuel2026`
- **Sample Order Tracking:** `FF-PK-261001` (Phone: `0321-5550192`)
- **Promo Codes:** `FITFUEL10`, `WELCOME500`, `PAKGAIN15`
