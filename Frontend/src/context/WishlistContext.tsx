import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { getProduct, type Product } from '../data/products';
import { usePersistentState } from '../hooks/usePersistentState';

interface WishlistContextValue {
  items: Product[];
  count: number;
  has: (productId: string) => boolean;
  /** Toggles the product and returns true when it was added. */
  toggle: (productId: string) => boolean;
  remove: (productId: string) => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = usePersistentState<string[]>('greennest:wishlist', []);

  const toggle = useCallback(
    (productId: string) => {
      const adding = !ids.includes(productId);
      setIds((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
      return adding;
    },
    [ids, setIds],
  );

  const remove = useCallback(
    (productId: string) => setIds((prev) => prev.filter((id) => id !== productId)),
    [setIds],
  );

  const value = useMemo<WishlistContextValue>(() => {
    const items = ids.flatMap((id) => getProduct(id) ?? []);
    return { items, count: items.length, has: (id) => ids.includes(id), toggle, remove };
  }, [ids, toggle, remove]);

  return <WishlistContext value={value}>{children}</WishlistContext>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return ctx;
}
