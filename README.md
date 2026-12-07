# كوتونيكس | Cottonix — Luxury Storefront

Premium bilingual (AR/EN) storefront for **كوتونيكس**, a luxury tissue manufacturing brand.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Framer Motion
- Zustand (cart)
- Backend data synced from the connected project (`products`, `site_content`, `contact_settings`, `promo_banners`)

## Setup

```bash
npm install
cp .env.example .env
# Optional on Vercel: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
# (publishable defaults are baked in for the Cottonix project)
npm run dev
```

### Vercel

- `base: '/'` and SPA rewrites are configured in `vite.config.ts` / `vercel.json`
- Direct loads of `/products`, `/cart`, `/about`, `/contact` resolve to the app
- Set env vars in the Vercel project if you rotate keys; otherwise built-in fallbacks apply

## Scripts

| Command           | Description                |
| ----------------- | -------------------------- |
| `npm run dev`     | Local development server   |
| `npm run build`   | Production build           |
| `npm run preview` | Preview production build   |

## Public assets (place in `/public`)

| File                   | Purpose                          |
| ---------------------- | -------------------------------- |
| `logo.jpeg`            | Brand logo + favicon             |
| `hero-tissues-bg.jpg`  | Full-bleed home hero background  |
Promo showcase images are managed from the admin dashboard via `promo_banners` (slots 1–4).

Fallbacks render automatically if hero/logo files or banner images are missing.

## Theme & Language

- Default theme: **Matte Black & Gold**
- Toggle in navbar to **Light Silk & Gold**
- Instant AR (RTL) / EN (LTR) switching

## Routes

- `/` — Home (editable hero background via `hero_bg_url`, 4 promo cards, featured products, quality highlights)
- `/products` — Searchable / filterable catalog + detail modal
- `/cart` — Cart + WhatsApp checkout
- `/about` — Mission / Vision / Values
- `/contact` — Dynamic contact details

## Notes

- Empty product catalogs show a refined “قيد التحديث قريباً” state (no mock products).
- Catalog and content refresh automatically when the admin dashboard updates data.
- Order WhatsApp number is read from `contact_settings.order_whatsapp_number`.
