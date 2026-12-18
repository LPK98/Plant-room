# GreenNest: Indoor Plant Storefront (frontend)

React 19 + TypeScript + Vite + Tailwind CSS 4. Frontend only: cart, wishlist,
newsletter and contact forms run on local state (cart and wishlist persist in
`localStorage`); there is no backend yet.

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server at http://localhost:5173
npm run typecheck # TypeScript only
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build at http://localhost:4173
npm run images    # regenerate optimised images after changing anything in images-src/
```

## Structure

```
src/
  components/   UI sections (Navbar, Hero, StatsCards, WhyChooseUs, PlantCategories,
                FeaturedProducts, ProductCard, PromoBanner, Testimonials, Newsletter,
                BlogSection, Footer) and shared pieces (Button, CartDrawer, PageHeader…)
  context/      CartContext, WishlistContext, ToastContext
  data/         images.ts (central image registry), products, testimonials, blogPosts, navigation
  hooks/        usePersistentState, useOverlay
  pages/        Home (in the main bundle), Shop, PlantCare, About, Contact, BlogPost, NotFound (lazy-loaded)
  routes.ts     dynamic imports for lazy pages/drawer/modal + idle prefetching
  index.css     Tailwind 4 @theme design tokens (colours, fonts, shadows)
images-src/     original photography (not deployed), see CREDITS.md for sources and licences
public/images/  generated AVIF/WebP/JPEG variants (do not edit by hand)
scripts/        optimize-images.mjs (npm run images)
```

See PERFORMANCE.md for the performance audit and the reasoning behind the
image pipeline, code splitting and caching setup.

## Replacing images

1. Put the original JPEG/PNG in `images-src/` (replace a file with the same name,
   or add a new one and register it in `src/data/images.ts`).
2. Run `npm run images`. This writes resized AVIF + WebP variants (and one JPEG
   fallback) to `public/images/` and updates `src/data/imageManifest.json`.
3. Render photos with `<ResponsiveImage image={...} sizes="..." />`. Set `sizes` to
   the width the image actually renders at, and pass `priority` only for the
   above-the-fold (LCP) image. Everything else lazy-loads.

Width ladders and quality settings live at the top of `scripts/optimize-images.mjs`.

## Deployment note

The app uses client-side routing (`BrowserRouter`). Configure your host to
serve `index.html` for unknown paths (SPA fallback).

Cache headers are declared in `public/_headers` (read by Netlify and Cloudflare
Pages). On other hosts, set the equivalent rules:

- `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` (file names are content-hashed)
- `/images/*`: `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400`
- `index.html`: leave uncached (the default) so new deploys are picked up immediately.

Serve with gzip or brotli compression and HTTP/2 or later.
