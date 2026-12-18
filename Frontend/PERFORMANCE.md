# GreenNest performance audit and optimisation

Audit and fixes made in December 2026. The aim was to make the site load faster
without changing how it looks or works.

## 1. Audit: what was making the site slow

| # | Problem | Impact | Fix | Files |
|---|---------|--------|-----|-------|
| 1 | **Oversized JPEG photography.** 5.4 MB of JPEGs served at their original size: a 2000 px, 473 KB hero on a 412 px phone, 800 px product photos in roughly 200 px cards, and a 646 KB footer background. No AVIF/WebP, no `srcset`. | 1.3–2.3 MB of images on every page load. The main cause of slow loading. | AVIF + WebP variants at several widths, `srcset`/`sizes` that match the rendered width, intrinsic `width`/`height`. | `scripts/optimize-images.mjs`, `src/components/ResponsiveImage.tsx`, `src/data/images.ts`, every component that shows a photo |
| 2 | **Hero (LCP) image discovered late.** The `<img>` only exists after the JS bundle has downloaded and run, so the request started at about 310 ms. | High LCP on mobile (4.9–6.7 s in Lighthouse). | Inline preload in `<head>` on the home route, using the same `srcset`/`sizes` as the `<img>` so the browser reuses the download. The request now starts at about 35 ms. | `vite.config.ts`, `src/components/Hero.tsx` |
| 3 | **Below-the-fold images competed with the hero.** Chrome's lazy-load margin is about 1250 px, so the 480 KB category background and the card images started downloading while the hero was still loading. | Bandwidth taken from the LCP image. | Much smaller files. The category background is capped on phones, where it sits behind blurred glass cards and a 70% tint. | `src/components/PlantCategories.tsx` |
| 4 | **Single JS bundle.** All 7 pages, the cart drawer and the "How it works" modal were in one 355 KB (110 KB gzip) chunk. | Code for every page was downloaded and parsed on first load. Any deploy invalidated the cache for React as well. | Secondary routes, the drawer and the modal are lazy-loaded. React and the router are in a separate `vendor` chunk. Chunks are prefetched when the browser is idle. | `src/App.tsx`, `src/routes.ts`, `src/components/Layout.tsx`, `src/components/Hero.tsx`, `vite.config.ts` |
| 5 | **Context-wide re-renders.** Every `ProductCard` read the whole cart context, so adding to the cart or opening the drawer re-rendered every card. The Shop grid also re-rendered all cards on each search keystroke. | Small but measurable interaction cost on slow phones. | The cart context is split into state and stable actions (`useCartActions`). `ProductCard` is wrapped in `React.memo`. | `src/context/CartContext.tsx`, `src/components/ProductCard.tsx` |
| 6 | **Timers not cleaned up.** The simulated newsletter and contact submissions used `setTimeout` with no cleanup. | A state update could fire on an unmounted component. | The timers now live in effects with cleanup. | `src/components/Newsletter.tsx`, `src/pages/Contact.tsx` |
| 7 | **No cache policy.** No cache headers were configured. | Repeat visits revalidate everything. | `public/_headers` (Netlify / Cloudflare Pages). README documents the rules for other hosts. | `public/_headers`, `README.md` |

Checked and found **not** to be problems (left unchanged):

- **Network/API:** there are no API calls. Products, posts and testimonials are static modules, so there are no duplicate requests to remove and no data loading to cache, paginate or show skeletons for. With 17 products, list virtualisation would only add overhead.
- **Fonts:** already self-hosted variable fonts with `font-display: swap` and `unicode-range` subsets. Only the Latin files (plus Lora's "symbols" subset for the ★ in the rating card) download, and one variable file covers every weight. No unused weights to remove.
- **CSS:** Tailwind 4 only emits classes that are used (62 KB, 11.8 KB gzip). No dead CSS worth the risk of removing.
- **Animations:** the stat counters already write to the DOM through a ref (no React re-renders), honour `prefers-reduced-motion`, and the `IntersectionObserver` disconnects after the first trigger. Transitions only animate `transform`, `opacity` and colours.
- **Event listeners:** scroll, keydown and matchMedia listeners are passive where relevant and all clean up after themselves.
- **Dependencies:** only 4 runtime dependencies (React, React Router, lucide-react, two fonts), all needed. lucide icons are tree-shaken per icon.

## 2. What was changed

### Images

- The originals moved to `images-src/` and are no longer deployed. `npm run images` (sharp, dev dependency only) writes these to `public/images/`:
  - AVIF (primary) and WebP variants at 3–5 widths per photo, chosen for how each photo is displayed (160–800 px for products, up to 2000 px for full-bleed backgrounds);
  - one JPEG fallback per photo for very old browsers;
  - `src/data/imageManifest.json` with intrinsic sizes and widths.
- Photos that always sit under a dark tint (hero, section backgrounds) use a slightly lower quality setting. Content photos use a higher one so fine texture stays crisp. Side-by-side screenshots of every page, before and after, at mobile and desktop widths, show no visible difference.
- `<ResponsiveImage>` renders `<picture>` with the AVIF and WebP sources, `width`/`height` (no layout shift) and `loading="lazy"` + `decoding="async"` by default. `priority` switches to eager loading with `fetchpriority="high"` and is used only for the hero, the page-header photo on secondary pages, and the blog post's lead image.
- `<picture>` uses `display: contents`, so existing layout classes on the `<img>` behave exactly as before.

Size of the largest variant compared with the original JPEG: hero 473 → 137 KB, footer 631 → 223 KB, category background 480 → 180 KB. A product card on a phone downloads about 13 KB instead of 50–200 KB.

### JavaScript and React

- `Home` stays in the entry bundle because it is the landing page and its LCP should not wait for a second request. Shop, Plant Care, About, Contact, Blog post and 404 are `React.lazy` routes.
- A single `<Suspense>` boundary around `<Outlet>` keeps the navbar and footer on screen. On a first visit to a secondary page it shows a skeleton of the page header that fills the viewport (no footer jump, CLS 0). Client-side navigation is wrapped in a transition by React Router 7, so the current page stays visible until the next one is ready.
- The cart drawer and the "How it works" modal are loaded on first use. Each stays mounted afterwards, so behaviour is unchanged (for example, the modal remembers its step). The modal chunk is also fetched on hover/focus of "Watch Video".
- `prefetchWhenIdle()` fetches the remaining chunks (about 20 KB in total) after `load` once the browser is idle, so later navigation is instant. It is skipped when Save-Data is on.
- Hash links into lazy pages (for example `/contact#faq` from the footer) wait for the target to render and for fonts to settle before scrolling.

### Build

- `vite.config.ts`: a `vendor` chunk for React and React Router (cached across app deploys), plus a small inline plugin that injects the hero preload (home route only) right after `<meta charset>`.

## 3. Results

Measured on `npm run build && npm run preview` (local, gzip) with Lighthouse 13.9. Mobile uses Lighthouse's default emulation (simulated slow 4G, 4× CPU slowdown); desktop uses `--preset=desktop`. Mobile numbers are medians of 3 runs.

### Lighthouse

| Page / device | Score before → after | LCP before → after | CLS after | Total transfer before → after |
|---|---|---|---|---|
| Home, mobile | 75 → **87** | 6.6 s → **3.1 s** | 0.002 | 1,518 KB → **596 KB** |
| Shop, mobile | 71 → **92** | 5.7 s → **3.2 s** | 0 | 1,800 KB → **678 KB** |
| Home, desktop | 94 → **100** | 1.7 s → **0.6 s** | 0.001 | 2,495 KB → **616 KB** |
| Shop, desktop | 98 → **100** | 1.1 s → **0.7 s** | 0 | 2,431 KB → **606 KB** |

FCP was unchanged (0.2–0.8 s; it is gated by HTML + CSS + JS, which barely changed). Total Blocking Time is too noisy on this machine to compare reliably: identical builds ranged from 60 ms to 2.2 s between runs because of background CPU load. Initial main-thread JS work is essentially the same as before.

### Image transfer per page load

| Page / device | Before | After | Change |
|---|---|---|---|
| Home, desktop | 2,284 KB | 389 KB | −83% |
| Home, mobile | 1,306 KB | 370 KB | −72% |
| Shop, desktop | 2,237 KB | 397 KB | −82% |
| Shop, mobile | 1,606 KB | 468 KB | −71% |

### JavaScript

| | Before | After |
|---|---|---|
| Chunks | 1 × 355 KB (110.5 KB gzip) | entry 67 KB (21.6 KB gzip) + vendor 257 KB (81.4 KB gzip) + 1–3 KB gzip per lazy page |
| Needed to render Home | 107 KB transferred | 104 KB transferred |

The initial JavaScript barely shrank because React 19 and React Router make up about 80% of it. The gains are that page, drawer and modal code are no longer on the critical path, and that `vendor` stays cached across app deploys.

### Interaction latency (INP proxy)

Lighthouse navigation runs cannot measure INP, so interactions were timed with the Event Timing API in Chromium at 4× CPU slowdown on a 412 px mobile viewport (Shop page, median of 3):

| Interaction | Before | After |
|---|---|---|
| Add to cart | 240 ms | 168 ms |
| Open cart drawer | 168 ms | 72 ms |
| Filter tab | 80 ms | 56 ms |
| Search keystroke | 72 ms | 40 ms |
| Wishlist toggle | 120 ms | 136 ms (within noise) |

All are under the 200 ms INP target, even at 4× slowdown.

### Regression checks

- Full-page screenshots of all 6 page types at 390 px and 1440 px: identical page heights. At most 0.4% of pixels differ noticeably, all of it image re-compression noise.
- Automated browser checks (23, all passing): add to cart, quantity, wishlist, move to cart, drawer open/close and scroll lock, modal steps, search, filters, hash navigation (client-side and cold load), cart persistence, blog, 404, the hero downloaded exactly once as AVIF, no hero preload on other routes, no console errors.

## 4. Remaining issues and next steps

1. **Mobile LCP is about 3.1 s in Lighthouse's simulated slow 4G (target 2.5 s).** The hero bytes now arrive early, but the site is client-rendered, so the image cannot paint until about 100 KB of JS has downloaded and run. The next big step is **prerendering the HTML at build time** (for example with React's `react-dom/static` `prerender`, or vite-react-ssg) and hydrating it. That needs hydration-safe handling of `localStorage` (cart/wishlist badges) and `matchMedia` (testimonials). It is a larger architectural change, so it was left out here.
2. **Framework JS (81 KB gzip)** is the floor for React 19 + React Router 7. Lighthouse reports about 39 KB of it as unused on first load. That is normal for the framework and not worth replacing the framework to avoid.
3. **Lora "symbols" font subset (17 KB)** is downloaded only for the ★ in the rating card. Keeping the design means keeping it.
4. **`backdrop-filter` blurs** (sticky navbar, hero stat cards, category glass cards) cost GPU time on low-end phones while scrolling. They were kept because they are part of the design.
5. **Cache headers** apply only on hosts that read `_headers`. Other hosts need the equivalent rules from the README.
6. The deployed `public/images/` folder is about 14 MB because it holds every width and format. Each visitor downloads only the one file per image that fits their screen.

## 5. How to run and test

```bash
npm install
npm run images     # only needed after adding or replacing a photo in images-src/
npm run build      # type-check + production build to dist/
npm run preview    # http://localhost:4173

# Lighthouse (in another terminal, with preview running)
npx lighthouse http://localhost:4173/ --only-categories=performance --view
npx lighthouse http://localhost:4173/ --only-categories=performance --preset=desktop --view
```

Chrome DevTools → Lighthouse gives the same report. The Network panel (filter "Img") shows the AVIF variant each image picked for the current viewport.
