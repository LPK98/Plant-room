/**
 * Dynamic imports for code that is not needed to render the first screen.
 * Each loader is used both by React.lazy() and by prefetchWhenIdle(), so a
 * chunk that was prefetched is reused instead of fetched again.
 */
export const loadShop = () => import('./pages/Shop');
export const loadPlantCare = () => import('./pages/PlantCare');
export const loadAbout = () => import('./pages/About');
export const loadContact = () => import('./pages/Contact');
export const loadBlogPost = () => import('./pages/BlogPost');
export const loadNotFound = () => import('./pages/NotFound');
export const loadCartDrawer = () => import('./components/CartDrawer');
export const loadHowItWorksModal = () => import('./components/HowItWorksModal');

/**
 * Once the page has loaded and the main thread is idle, fetch the remaining
 * chunks (a few KB each) so later navigation and the cart drawer open instantly.
 * Skipped when the user has asked to save data.
 */
export function prefetchWhenIdle() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;

  const run = () => {
    for (const load of [loadCartDrawer, loadShop, loadPlantCare, loadAbout, loadContact, loadBlogPost, loadNotFound]) {
      load().catch(() => {
        /* offline or deploy changed: the real navigation will retry */
      });
    }
  };
  const idle = () =>
    typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(run, { timeout: 4000 })
      : window.setTimeout(run, 1500); // Safari < 18 has no requestIdleCallback

  if (document.readyState === 'complete') idle();
  else window.addEventListener('load', idle, { once: true });
}
