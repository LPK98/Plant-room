import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { getProduct, type Product } from '../data/products';
import { usePersistentState } from '../hooks/usePersistentState';

interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export type DrawerTab = 'cart' | 'wishlist';

interface CartState {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isInCart: (productId: string) => boolean;
  drawer: { open: boolean; tab: DrawerTab };
}

interface CartActions {
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  openDrawer: (tab?: DrawerTab) => void;
  closeDrawer: () => void;
}

// State and actions live in separate contexts: the actions never change, so components
// that only add to the cart (every ProductCard) do not re-render when the cart or drawer changes.
const CartStateContext = createContext<CartState | null>(null);
const CartActionsContext = createContext<CartActions | null>(null);

const MAX_QTY = 20;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = usePersistentState<CartItem[]>('greennest:cart', []);
  const [drawer, setDrawer] = useState<{ open: boolean; tab: DrawerTab }>({ open: false, tab: 'cart' });

  const addItem = useCallback(
    (productId: string, quantity = 1) =>
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + quantity) } : i,
          );
        }
        return [...prev, { productId, quantity }];
      }),
    [setItems],
  );

  const removeItem = useCallback(
    (productId: string) => setItems((prev) => prev.filter((i) => i.productId !== productId)),
    [setItems],
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) =>
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((i) => i.productId !== productId)
          : prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(MAX_QTY, quantity) } : i)),
      ),
    [setItems],
  );

  const clear = useCallback(() => setItems([]), [setItems]);
  const openDrawer = useCallback((tab: DrawerTab = 'cart') => setDrawer({ open: true, tab }), []);
  const closeDrawer = useCallback(() => setDrawer((d) => ({ ...d, open: false })), []);

  const actions = useMemo<CartActions>(
    () => ({ addItem, removeItem, setQuantity, clear, openDrawer, closeDrawer }),
    [addItem, removeItem, setQuantity, clear, openDrawer, closeDrawer],
  );

  const state = useMemo<CartState>(() => {
    const lines = items.flatMap((item) => {
      const product = getProduct(item.productId);
      return product ? [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }] : [];
    });
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal: lines.reduce((sum, l) => sum + l.lineTotal, 0),
      isInCart: (id) => items.some((i) => i.productId === id),
      drawer,
    };
  }, [items, drawer]);

  return (
    <CartActionsContext value={actions}>
      <CartStateContext value={state}>{children}</CartStateContext>
    </CartActionsContext>
  );
}

/** Stable cart actions only; using this does not subscribe to cart contents. */
export function useCartActions() {
  const ctx = useContext(CartActionsContext);
  if (!ctx) throw new Error('useCartActions must be used inside <CartProvider>');
  return ctx;
}

/** Cart contents, drawer state and actions. */
export function useCart() {
  const state = useContext(CartStateContext);
  const actions = useContext(CartActionsContext);
  if (!state || !actions) throw new Error('useCart must be used inside <CartProvider>');
  return { ...state, ...actions };
}
