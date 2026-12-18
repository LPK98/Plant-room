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

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  isInCart: (productId: string) => boolean;
  drawer: { open: boolean; tab: DrawerTab };
  openDrawer: (tab?: DrawerTab) => void;
  closeDrawer: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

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

  const value = useMemo<CartContextValue>(() => {
    const lines = items.flatMap((item) => {
      const product = getProduct(item.productId);
      return product ? [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }] : [];
    });
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal: lines.reduce((sum, l) => sum + l.lineTotal, 0),
      addItem,
      removeItem,
      setQuantity,
      clear,
      isInCart: (id) => items.some((i) => i.productId === id),
      drawer,
      openDrawer,
      closeDrawer,
    };
  }, [items, drawer, addItem, removeItem, setQuantity, clear, openDrawer, closeDrawer]);

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
