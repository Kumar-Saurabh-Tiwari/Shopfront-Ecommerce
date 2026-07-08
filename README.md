# Shopfront (Ecommerce-App)

A small ecommerce front end built on top of the [Fake Store API](https://fakestoreapi.com). Product listing, product detail with color/size variants, cart drawer, all persisted to localStorage.

## Tech stack

- React 18 + TypeScript
- Vite
- React Router
- Context API (global cart state)
- SCSS Modules (no Tailwind / MUI / CSS-in-JS)

## How this project was created (for reference)

If you ever need to recreate this setup from scratch, this is the sequence that was used:

```bash
# 1. Scaffold a React + TypeScript app with Vite
npm create vite@latest shopfront -- --template react-ts
cd shopfront

# 2. Install dependencies
npm install react-router-dom

# 3. Install dev dependencies (SCSS support + tooling)
npm install -D sass

# 4. Install the project's existing eslint/typescript tooling
npm install -D @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-react-hooks eslint-plugin-react-refresh
```

From there, the folder structure under `src/` (components, pages, context, hooks, services, utils, types, styles, router) was built out manually — nothing generated.

You don't need to run any of the above to use this repo — it's already fully scaffolded. Skip straight to Setup below.

## Setup (run the app locally)

Requires Node.js 18+ and npm.

```bash
# 1. Unzip / clone the project, then move into it
cd shopfront

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

App runs on `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

## Scripts

- `npm run dev` – start the Vite dev server
- `npm run build` – type-check then build to `dist/`
- `npm run preview` – preview the production build locally
- `npm run lint` – run eslint

## Project structure

```
src/
├── assets/            static files
├── components/
│   ├── common/        Button, Badge, Drawer, LoadingSkeleton, EmptyState
│   ├── product/       ProductCard, VariantSelector, QuantitySelector, Price, Gallery
│   ├── cart/          CartDrawer, CartLineItem
│   └── layout/        Layout, Navbar
├── pages/
│   ├── Home/          product grid page
│   └── Product/       product detail page
├── context/           CartContext (global cart state)
├── hooks/              useCart, useProducts, useLocalStorage
├── services/           productService, cartService (fetch wrappers)
├── utils/              formatPrice, variantGenerator
├── types/              Product, CartItem types
├── data/               (reserved, unused right now — no static seed data needed)
├── styles/             variables, mixins, breakpoints, global.scss
└── router/             AppRouter.tsx
```

## Assumptions

- Fake Store API doesn't return variants, sale pricing, or stock, so all of that is generated locally in `utils/variantGenerator.ts`. It's seeded off the product id so the same product always gets the same colors/sizes/stock/sale status instead of reshuffling every render.
- "Add to cart" and "Quick Add" both call a `simulateAddToCart()` helper that adds a random 700–1200ms delay and fails ~10% of the time, since the API has no real cart endpoint to hit.
- The product gallery reuses the single product image three times (Fake Store API only gives one image per product) — thumbnails still demonstrate the interaction, just with a placeholder set of "views."
- Cart line items are keyed by `productId + color + size`, so adding the same variant twice increases quantity instead of creating a duplicate row.

## Trade-offs

- No test suite. Given the scope, I prioritized correct behavior and readable code over test coverage. In a real project this would need at least component tests for the cart logic and variant selection.
- No skeleton loading state for the product detail image itself beyond a generic card skeleton — a proper implementation would use `naturalWidth`/`onLoad` to avoid layout shift.
- Category filtering / search was intentionally left out — not in the requirements, and adding it would have pushed this past "small assignment" scope.
- Accessibility is reasonable (aria-labels on icon buttons, disabled states) but not audited with a screen reader.

## Deployment

Static build, so it deploys anywhere that serves static files: Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3 + CloudFront. Build command `npm run build`, output directory `dist`. No environment variables needed since the API is public and unauthenticated.

## Lighthouse improvements (if given more time)

- Lazy-load below-the-fold product images with `loading="lazy"` (currently relying on the browser default).
- Preload the first few product images on the home page rather than letting all 20 request at once.
- Add explicit `width`/`height` on `<img>` tags to reduce cumulative layout shift while images load.
- Code-split the product detail route so the home page bundle stays smaller.
