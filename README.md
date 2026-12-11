# BlueFin Aquatics — Ornamental Aquarium Fish Store

**Live Demo:** https://bluefin-aquatics.vercel.app

A modern, mobile-first Next.js (App Router) e-commerce website for an ornamental aquarium fish and aquascaping store. All products, categories, customer reviews, care guides, and store settings are stored in plain JSON files so the shop owner can update prices, stock, photos, and WhatsApp details without writing code.

## Folder Structure

```text
├── public/
│   └── images/
│       ├── hero-planted-tank.webp
│       ├── store-quarantine.webp
│       ├── categories/             # 8 category tiles (.webp)
│       └── products/               # 3 gallery photos per product (<slug>-1..3.webp)
├── src/
│   ├── app/
│   │   ├── care-guide/             # Care Guide index + [slug] article pages
│   │   ├── cart/                   # Direct cart page (also accessible via slide-over drawer)
│   │   ├── contact/                # Reach Us page with map & enquiry form
│   │   ├── our-story/              # Shop story & 14-day quarantine standards
│   │   ├── privacy/                # Privacy Policy
│   │   ├── refund/                 # Refund & Live Arrival Policy
│   │   ├── shop/                   # Shop catalog + [slug] product detail pages
│   │   ├── terms/                  # Terms & Conditions
│   │   ├── globals.css
│   │   ├── icon.svg                # Fish SVG favicon
│   │   ├── layout.tsx
│   │   ├── not-found.tsx           # Custom fish-themed 404 page
│   │   ├── page.tsx                # Home page
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── cart/                   # CartDrawer with WhatsApp checkout
│   │   ├── contact/                # ContactForm
│   │   ├── home/                   # Hero, InfoStrip, Deals, Categories, Featured, WhyUs, Reviews, AppBand
│   │   ├── layout/                 # DailyBanner, Header, Footer, MobileBottomNav, WhatsAppFloatingButton, AuthModal
│   │   ├── shop/                   # ProductCard, ShopCatalog, ProductDetailClient
│   │   └── ui/                     # ImageWithSkeleton, MotionPrimitives
│   ├── context/                    # CartContext & AuthContext (localStorage persisted)
│   ├── data/
│   │   ├── categories.json         # 8 categories
│   │   ├── guides.json             # Care Guide articles
│   │   ├── products.json           # 24 products across 8 categories
│   │   ├── reviews.json            # 6 customer reviews
│   │   └── site.json               # Store name, city, currency, WhatsApp, daily banner
│   ├── lib/
│   │   └── data.ts                 # Typed helpers & WhatsApp link builders
│   └── types/
│       └── index.ts
├── next.config.ts
├── package.json
└── tailwind.config.ts
```

## How to Edit Store Data (No Coding Required)

All editable store content lives in `src/data/`:

1. **Store Name, Location, Delivery Threshold & WhatsApp Number (`src/data/site.json`)**:
   - Change `"storeName"`, `"location"`, `"phone"`, `"email"`, and `"address"`.
   - Update `"whatsappNumber"` using country code without `+` or spaces (e.g., `"919876543210"`).
   - Update `"freeDeliveryThreshold"` (e.g., `1499`) and `"currencySymbol"` (e.g., `"₹"`).
   - Toggle the top announcement bar with `"dailyBanner": { "enabled": true, ... }`.

2. **Products, Prices & Stock (`src/data/products.json`)**:
   - Change `"price"` and `"oldPrice"` (set `"oldPrice": null` to hide the crossed-out price).
   - Toggle `"inStock": true` or `false` to show the **In Stock** or **Sold Out** badge.
   - Set `"isDealOfTheDay": true` to feature an item in **Deals of the Day** on the homepage.
   - Swap `"images"` paths after dropping your new `.webp` or `.jpg` files into `public/images/products/`.

3. **Categories (`src/data/categories.json`)**, **Reviews (`src/data/reviews.json`)**, and **Care Guides (`src/data/guides.json`)**:
   - Edit titles, ratings, comments, or add new items using the same JSON structure.

## Photo Tips for Best Results

To keep your ornamental fish catalog vibrant, fast-loading, and trustworthy:

- **One fish per photo** (except schooling packs like Cardinal Tetras).
- **Plain dark navy or black background** so vibrant scales and fins stand out.
- **Bright overhead tank lighting** with fast shutter speed so fins look crisp, not blurry.
- **1200 × 1200 px square aspect ratio** for product and category cards.
- **Under 300 KB per image** in `.webp` format for instant mobile loading.

## Local Development & Deployment

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build
npm start
```

### Deploying to Vercel (Recommended)

```bash
# Install Vercel CLI (one-time)
npm i -g vercel

# Deploy
vercel --prod
```

Or push this repository to GitHub and import it in [vercel.com/new](https://vercel.com/new) with zero configuration required.
