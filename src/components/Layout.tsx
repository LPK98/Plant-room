import { lazy, Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useCart } from '../context/CartContext';
import { loadCartDrawer } from '../routes';

const CartDrawer = lazy(loadCartDrawer);

/** Scrolls to the hash target when present, otherwise to the top on page change. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // The target may live in a page chunk that is still loading, so keep looking
      // for it each frame (for up to 5s) instead of giving up after one frame.
      // Wait for web fonts too, so a late font swap cannot move the target mid-scroll.
      const id = decodeURIComponent(hash.slice(1));
      const started = performance.now();
      let frame = 0;
      let cancelled = false;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) void document.fonts.ready.then(() => !cancelled && el.scrollIntoView({ behavior: 'smooth' }));
        else if (performance.now() - started < 5000) frame = window.requestAnimationFrame(tryScroll);
      };
      frame = window.requestAnimationFrame(tryScroll);
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(frame);
      };
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

/** Loads the cart drawer the first time it is opened, then keeps it mounted. */
function CartDrawerSlot() {
  const { drawer } = useCart();
  const [mounted, setMounted] = useState(drawer.open);
  if (drawer.open && !mounted) setMounted(true);
  if (!mounted) return null;
  return (
    <Suspense fallback={null}>
      <CartDrawer />
    </Suspense>
  );
}

/**
 * Shown only while a page chunk downloads on a first visit (client-side navigation
 * keeps the current page on screen instead). Mirrors the PageHeader band, and fills
 * the viewport so the footer stays below the fold instead of being pushed down (CLS).
 */
function PageFallback() {
  return (
    <div className="min-h-dvh" aria-busy="true">
      <div className="bg-forest">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="h-3 w-28 animate-pulse rounded-full bg-white/15" />
          <div className="mt-5 h-10 max-w-xl animate-pulse rounded-lg bg-white/15 sm:h-12" />
          <div className="mt-5 h-4 max-w-md animate-pulse rounded-full bg-white/10" />
        </div>
      </div>
      <span className="sr-only" role="status">
        Loading page…
      </span>
    </div>
  );
}

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-[80] rounded-md bg-forest px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <CartDrawerSlot />
    </div>
  );
}
