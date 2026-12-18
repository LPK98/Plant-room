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
  pages/        Home, Shop, PlantCare, About, Contact, BlogPost, NotFound
  index.css     Tailwind 4 @theme design tokens (colours, fonts, shadows)
public/images/  Locally stored photography, see CREDITS.md for sources and licences
```

## Replacing images

All image paths live in `src/data/images.ts`. Drop new files into
`public/images/` with the same names, or point the registry at new paths/URLs.

## Deployment note

The app uses client-side routing (`BrowserRouter`). Configure your host to
serve `index.html` for unknown paths (SPA fallback).
