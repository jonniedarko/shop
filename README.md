# DropShip Store

A basic dropshipping shop selling **3 T-Shirts** and **3 Electronics** sourced via CJDropshipping.

**Stack:** TanStack Start (SSR) · Supabase (DB + Auth) · Stripe (Checkout) · Tailwind CSS

---

## Products

| # | Name | Category | Retail | Supplier |
|---|------|----------|--------|----------|
| 1 | Vintage Washed Oversized Graphic Tee | T-Shirts | $24.99 | ~$4.50 |
| 2 | Women's Ribbed Slim Crop Tee | T-Shirts | $19.99 | ~$3.20 |
| 3 | Heavyweight Cotton Essential Pocket Tee | T-Shirts | $21.99 | ~$5.80 |
| 4 | AirTone Pro TWS Wireless Earbuds | Electronics | $39.99 | ~$8.99 |
| 5 | SlimCharge 10000mAh Power Bank | Electronics | $34.99 | ~$12.50 |
| 6 | LumaDesk RGB Smart Desk Lamp | Electronics | $44.99 | ~$15.00 |

Without API keys the shop runs on **static seed data** (browsing + cart work, checkout requires Stripe keys).

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env
```
Fill in your keys — see table below.

### 3. Set up Supabase
1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `supabase/migrations/001_initial.sql`
3. Copy **Project URL**, **anon key**, and **service_role key** from
   Settings → API → into your `.env`

### 4. Set up Stripe
1. Create/log in to [stripe.com](https://stripe.com)
2. Copy your **test** keys from Dashboard → Developers → API Keys → into `.env`
3. *(Optional)* Set up a webhook for `checkout.session.completed` pointing to
   `https://your-domain/api/stripe-webhook` for server-side event handling

### 5. Set up CJDropshipping *(optional for dev)*
1. Register at [cjdropshipping.com](https://cjdropshipping.com)
2. Settings → API → Generate API Key
3. Add `CJ_EMAIL` and `CJ_API_KEY` to `.env`

> Without CJ keys the shop uses static seed data. Checkout still works (Stripe),
> but fulfillment orders won't be forwarded to CJ automatically.

### 6. Run dev server
```bash
npm run dev
# → http://localhost:3000
```

---

## Environment Variables

| Variable | Used by | Required |
|---|---|---|
| `VITE_SUPABASE_URL` | Browser client | For checkout confirmation |
| `VITE_SUPABASE_ANON_KEY` | Browser client | For checkout confirmation |
| `SUPABASE_URL` | Server functions | For saving orders |
| `SUPABASE_SERVICE_ROLE_KEY` | Server functions | For saving orders |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Browser (Stripe.js CDN) | For checkout redirect |
| `STRIPE_SECRET_KEY` | Server functions | For checkout sessions |
| `CJ_EMAIL` | Supplier client | No (falls back to seed data) |
| `CJ_API_KEY` | Supplier client | No (falls back to seed data) |

---

## Swapping the Supplier

The supplier abstraction is in `app/lib/supplier/`:

```
app/lib/supplier/
  types.ts    ← shared SupplierClient interface (don't touch)
  cj.ts       ← CJDropshipping implementation
  index.ts    ← swap the active supplier here
```

To add AliExpress (for example):
1. Create `app/lib/supplier/aliexpress.ts` implementing `SupplierClient`
2. In `index.ts`, swap the import:
   ```ts
   import { AliExpressSupplier } from './aliexpress'
   export const supplier = new AliExpressSupplier({ appKey: ..., appSecret: ... })
   ```
3. Add the new API keys to `.env.example` and `.env`

---

## Checkout Flow

```
Cart → createCheckoutSession() → Stripe hosted page
     ↓ (on payment success)
/checkout/success?session_id=...
     → confirmOrder()
        → Save order to Supabase (orders table)
        → Forward to CJ for fulfilment (supplier_orders table)
```

---

## Project Structure

```
app/
  routes/
    __root.tsx              root layout (CartProvider, CSS)
    index.tsx               homepage (hero + featured products)
    products.tsx            products layout
    products.index.tsx      /products grid + category filter
    products.$productId.tsx product detail + add to cart
    cart.tsx                cart page + checkout trigger
    checkout.success.tsx    post-payment confirmation
  components/
    CartProvider.tsx        cart context + localStorage persistence
    Header.tsx              nav + cart badge
    ProductCard.tsx         product grid card
  lib/
    supplier/
      types.ts              SupplierClient interface
      cj.ts                 CJDropshipping implementation
      index.ts              active supplier export (swap here)
    supabase/
      client.ts             browser Supabase client
      server.ts             server Supabase client (service role)
      database.types.ts     typed schema
    products/
      seed.ts               static fallback product data
    stripe.ts               Stripe client factory
  server/
    checkout.ts             createCheckoutSession + confirmOrder server fns
    products.ts             getProducts + getProduct server fns
  styles/
    app.css                 Tailwind + global styles
supabase/
  migrations/
    001_initial.sql         orders + supplier_orders schema
```
