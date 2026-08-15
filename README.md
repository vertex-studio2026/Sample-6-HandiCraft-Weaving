# WEAVE & WILD

Premium handcrafted accessories e-commerce demo — React + TypeScript + Tailwind CSS v4.

**Woven by hand. Made to be remembered.**

## Run

```bash
npm install
npm run dev        # vite dev server
npm run build      # tsc + vite build → dist/
npm run preview    # serve the production build
npm run typecheck  # tsc --noEmit
```

> Note: npm scripts go through `scripts/run.mjs` so they work even when the
> project folder name contains `&` (which breaks npm's `.cmd` shims).

## Stack

- React 19 + React Router 7 (15 routes)
- Tailwind CSS v4 via `@tailwindcss/vite` (theme tokens in `src/index.css`)
- Fonts: Fraunces (display serif) + Manrope (sans) via Google Fonts
- No backend — cart/wishlist persist to `localStorage` (`ww-cart`, `ww-wishlist`)

## Structure

```
src/
  components/   Navbar, Footer, CartDrawer, QuickView, SearchOverlay, ProductCard, …
  pages/        Home, Shop, ProductDetail, Craft, Story, Journal, Checkout, …
  store/        StoreContext (cart, wishlist, overlays, toasts)
  data/         site.ts (config), products.ts (14 products), content.ts (copy)
  hooks/        usePageMeta
public/images/  73 hand-picked product/lifestyle photos (Openverse, CC-friendly)
```

## Customization for a real business

- `src/data/site.ts` — brand name, contact info, nav/footer links, currency
- `src/data/products.ts` — products, prices, categories, bestsellers
- `src/data/content.ts` — collections, process steps, journal, artisans, FAQs
- `public/images/` — replace with real product photography
- `index.html` — meta tags + JSON-LD store schema

## Quality gates

```bash
npm run build && npm run typecheck && npm run lint
```

Route audit + interaction tests live in `C:\Users\prana\AppData\Local\Temp\opencode\`
(`audit.cjs`, `interact.cjs`, `layout.cjs`) — drive Edge via puppeteer-core against
`npm run preview` to verify: all 15 routes, no console errors, no broken images,
no horizontal overflow (1440 / 390 / 320 px), and the full cart→checkout flow.
