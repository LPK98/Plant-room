import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Minus, Plus, ShoppingBasket, Trash2, Truck, X } from 'lucide-react';
import Button from './Button';
import { useCart, type DrawerTab } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../data/products';
import { useOverlay } from '../hooks/useOverlay';
import ResponsiveImage from './ResponsiveImage';

export const FREE_SHIPPING_THRESHOLD = 50;

export default function CartDrawer() {
  const cart = useCart();
  const wishlist = useWishlist();
  const { drawer, closeDrawer, openDrawer } = cart;
  useOverlay(drawer.open, closeDrawer);

  if (!drawer.open) return null;

  const tabs: { id: DrawerTab; label: string; count: number }[] = [
    { id: 'cart', label: 'Cart', count: cart.count },
    { id: 'wishlist', label: 'Wishlist', count: wishlist.count },
  ];

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Your cart and wishlist">
      <button
        type="button"
        aria-label="Close panel"
        onClick={closeDrawer}
        className="absolute inset-0 animate-fade-in bg-forest-deep/50 backdrop-blur-[2px]"
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md animate-slide-in flex-col bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-line px-6 py-4">
          <div className="flex gap-1 rounded-full bg-cream p-1" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={drawer.tab === t.id}
                onClick={() => openDrawer(t.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  drawer.tab === t.id ? 'bg-forest text-white' : 'text-ink/70 hover:text-forest'
                }`}
              >
                {t.label} <span className="opacity-70">({t.count})</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="grid size-9 place-items-center rounded-full text-forest hover:bg-cream"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </header>

        {drawer.tab === 'cart' ? <CartPanel /> : <WishlistPanel />}
      </aside>
    </div>
  );
}

function CartPanel() {
  const { lines, subtotal, setQuantity, removeItem, closeDrawer, clear } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (checkedOut) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-mint text-forest">
          <ShoppingBasket className="size-7" />
        </div>
        <h3 className="text-2xl font-semibold">Order received!</h3>
        <p className="text-sm text-muted">
          This is a demo storefront, so no payment was taken. Secure checkout arrives with the backend in the next phase.
        </p>
        <Button onClick={closeDrawer} className="mt-2">
          Continue browsing
        </Button>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBasket className="size-7" />}
        title="Your cart is empty"
        text="Find a leafy friend for every corner of your home."
        onClose={closeDrawer}
      />
    );
  }

  return (
    <>
      <div className="border-b border-line bg-cream/60 px-6 py-3.5 text-sm">
        <p className="flex items-center gap-2 text-ink">
          <Truck className="size-4 text-moss" />
          {remaining > 0 ? (
            <>
              Add <strong className="text-forest">{formatPrice(remaining)}</strong> more for free delivery
            </>
          ) : (
            <strong className="text-forest">You’ve unlocked free delivery!</strong>
          )}
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-moss transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
        {lines.map(({ product, quantity, lineTotal }) => (
          <li key={product.id} className="flex gap-4 py-4">
            <ResponsiveImage image={product.image} sizes="80px" alt={product.name} className="size-20 rounded-lg bg-card object-cover" />
            <div className="flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-serif font-semibold text-forest">{product.name}</p>
                  <p className="text-xs text-muted italic">{product.botanicalName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  className="grid size-8 place-items-center rounded-full text-muted hover:bg-cream hover:text-forest"
                  aria-label={`Remove ${product.name}`}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <div className="mt-auto flex items-center justify-between pt-2">
                <div className="flex items-center rounded-full border border-line">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    className="grid size-8 place-items-center rounded-full text-forest hover:bg-cream"
                    aria-label={`Decrease ${product.name} quantity`}
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-medium" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    className="grid size-8 place-items-center rounded-full text-forest hover:bg-cream"
                    aria-label={`Increase ${product.name} quantity`}
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
                <span className="font-semibold text-forest">{formatPrice(lineTotal)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <footer className="border-t border-line px-6 py-5">
        <div className="flex items-center justify-between">
          <span className="text-muted">Subtotal</span>
          <span className="font-serif text-xl font-semibold text-forest">{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-1 text-xs text-muted">Taxes and delivery calculated at checkout.</p>
        <Button
          size="lg"
          className="mt-4 w-full"
          onClick={() => {
            clear();
            setCheckedOut(true);
          }}
        >
          Checkout
        </Button>
        <Link
          to="/shop"
          onClick={closeDrawer}
          className="mt-3 block text-center text-sm text-moss underline-offset-4 hover:underline"
        >
          Continue shopping
        </Link>
      </footer>
    </>
  );
}

function WishlistPanel() {
  const { items, remove } = useWishlist();
  const { addItem, closeDrawer, openDrawer } = useCart();
  const notify = useToast();

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<Heart className="size-7" />}
        title="No favourites yet"
        text="Tap the heart on any plant to save it here for later."
        onClose={closeDrawer}
      />
    );
  }

  return (
    <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
      {items.map((product) => (
        <li key={product.id} className="flex items-center gap-4 py-4">
          <ResponsiveImage image={product.image} sizes="80px" alt={product.name} className="size-20 rounded-lg bg-card object-cover" />
          <div className="flex-1">
            <p className="font-serif font-semibold text-forest">{product.name}</p>
            <p className="text-sm text-forest">{formatPrice(product.price)}</p>
            <div className="mt-2 flex gap-2">
              <Button
                size="sm"
                onClick={() => {
                  addItem(product.id);
                  remove(product.id);
                  notify(`${product.name} moved to cart`);
                  openDrawer('cart');
                }}
              >
                Move to cart
              </Button>
              <Button size="sm" variant="outline" onClick={() => remove(product.id)}>
                Remove
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function EmptyState({
  icon,
  title,
  text,
  onClose,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-mint text-forest">{icon}</div>
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="text-sm text-muted">{text}</p>
      <Button to="/shop" onClick={onClose} className="mt-2">
        Browse plants
      </Button>
    </div>
  );
}
