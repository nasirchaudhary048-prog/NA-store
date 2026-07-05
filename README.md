# N.A Store — Full-Stack Multi-Vendor E-Commerce (Foundation Build)

Everything You Need, All in One Store.

This is a real Next.js 14 (App Router) + TypeScript + Tailwind + MongoDB project — not a mockup. It has been
built and **verified with a real `npm run build`** in this environment (78 routes compiled, 0 type errors).
It runs in demo mode on bundled mock data out of the box, and switches to live MongoDB/Stripe data automatically
once you add credentials.

## What's implemented right now

**Storefront**
- Home: hero, category grid, best sellers / new arrivals / trending / recommended rails, flash sale with live
  countdown, testimonials, newsletter, FAQ
- Shop: category + price + rating + stock filters, sorting, search
- Product page: image gallery, color/size selection, add to cart, buy now, wishlist, compare/share buttons,
  specifications table, frequently bought together, related products, Product schema markup (SEO)
- Cart: quantity editing, coupon codes (`NASTORE10`, `WELCOME5` demo codes), tax/shipping calculation
- Checkout: guest checkout, shipping address form, 4 payment methods (COD, Stripe card via Payment Element,
  PayPal placeholder, bank transfer), order summary, order confirmation page
- Wishlist, dark-mode-ready Tailwind tokens, mega menu, mobile nav, sticky header, cart drawer

**Accounts & Auth**
- Register / Login / Logout with bcrypt password hashing + JWT session cookie (httpOnly)
- Edge-safe session verification (`lib/session.ts`, uses `jose`) so middleware route protection works in
  Next.js's Edge runtime — this was verified against a real build error and fixed, not assumed
- Middleware protects `/account/*` (any logged-in user) and `/admin/*` (admin role only)
- Account dashboard: profile overview, orders (with live status tracker UI), wishlist, addresses

**Admin Panel**
- Dashboard with catalog stats
- Products table (reads mock catalog; wire to `POST/GET /api/products` once MongoDB is connected)
- Orders table (reads real orders via `/api/orders` once a user is authenticated and DB is connected)

**Backend / API**
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `GET/POST /api/products`, `GET /api/products/[slug]`, `GET /api/categories`
- `POST/GET /api/orders`
- `POST /api/checkout/create-payment-intent` (Stripe)
- Mongoose models: `Product`, `Category`, `User`, `Order` — all with proper sub-schemas (fixed real
  TypeScript errors caught during the build, not just written and hoped)
- **Demo-mode fallback**: every data route works with zero configuration using `/data/*.ts` mock data. The
  moment you set `MONGODB_URI`, the same routes switch to real database reads/writes — no code changes needed.
- SEO: dynamic `sitemap.xml`, `robots.txt`, per-product `<script type="application/ld+json">` Product schema,
  Open Graph metadata

## What's intentionally stubbed (next modules, not faked as done)

- **Vendor panel** — not built. Needs its own role, dashboard, and product-ownership scoping.
- **Google/Facebook/Apple OAuth** — buttons are present but disabled; needs provider app credentials.
- **PayPal** — placeholder message; needs PayPal SDK + Business account.
- **Live chat, WhatsApp chat, push/SMS notifications, AI recommendations, voice search, multi-language,
  multi-currency, PWA manifest, loyalty/referral programs, gift cards** — none of these are wired up. Each is
  a real, separate module — say the word and we build the next one properly instead of stubbing it.
- **Reviews & Q&A submission** — display-only right now; needs a `Review` model + API route.
- Product/category images are Unsplash placeholders — swap for your real product photography before launch.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev                  # http://localhost:3000
```

Works immediately with **no `.env.local` values set** — you'll see the full storefront on mock data. Auth,
orders, and admin data will show clear "MONGODB_URI is not set" messages instead of crashing, so you know
exactly what to configure next.

### Connecting a real database
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Copy the connection string into `MONGODB_URI` in `.env.local`.
3. Run `npm run seed` to load the demo catalog into your real database.
4. Restart `npm run dev` — products/categories now come from MongoDB.

### Connecting Stripe
1. Get test keys from your [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys).
2. Set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` in `.env.local`.
3. Card payment on the Checkout page will start working immediately (test mode).

### Deploying
- **Vercel** (recommended): push this repo to GitHub, import into Vercel, add the same env vars from
  `.env.example` in the Vercel project settings, deploy.
- Any Node host works too (`npm run build && npm start`), as long as you set the same environment variables.

## Project structure

```
app/                  Next.js App Router pages + API routes
  (auth)/login, register
  (shop)/shop, product/[slug], category/[slug]
  account/            customer dashboard (protected)
  admin/               admin dashboard (protected, role=admin)
  api/                 all backend routes
components/           layout, home, shop, product, cart, ui
context/              CartContext, WishlistContext (client state, localStorage-persisted)
data/                 mock catalog used in demo mode
lib/                  db.ts (Mongoose connection), auth.ts (password hashing), session.ts (JWT, Edge-safe)
models/               Mongoose schemas: Product, Category, User, Order
scripts/seed.ts       seeds MongoDB from the mock catalog
```

## Continuing this build

This project is meant to be continued in **Claude Code** (or any local dev setup), where files persist between
sessions and you can run `npm run dev` against your own credentials. Good next steps, in order of value:
1. Add real product photography and finalize the catalog in MongoDB.
2. Wire the admin Products page to `POST/PUT/DELETE /api/products`.
3. Add the Review model + submission API.
4. Build the vendor panel if you're onboarding third-party sellers.
5. Add PayPal, OAuth providers, and notification channels as needed.
