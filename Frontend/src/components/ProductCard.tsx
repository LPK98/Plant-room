import { memo, useEffect, useState } from 'react';
import { Check, Heart, ShoppingBasket } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import { formatPrice, type Product } from '../data/products';
import { useCartActions } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

/** Card is ~240px wide in the 4-column grid, ~30vw in 3 columns, ~45vw in 2 columns. */
const PRODUCT_IMAGE_SIZES = '(min-width: 1024px) 240px, (min-width: 768px) 30vw, 45vw';

// Memoised: the Shop grid re-renders on every search keystroke and filter change,
// and cards whose product did not change can skip that work.
export default memo(function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCartActions();
  const wishlist = useWishlist();
  const notify = useToast();
  const [justAdded, setJustAdded] = useState(false);
  const wished = wishlist.has(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  useEffect(() => {
    if (!justAdded) return;
    const t = window.setTimeout(() => setJustAdded(false), 1600);
    return () => window.clearTimeout(t);
  }, [justAdded]);

  const handleAdd = () => {
    addItem(product.id);
    setJustAdded(true);
    notify(`${product.name} added to cart`);
  };

  const handleWish = () => {
    const added = wishlist.toggle(product.id);
    notify(added ? `${product.name} saved to wishlist` : `${product.name} removed from wishlist`, 'wishlist');
  };

  return (
    <article className="group relative flex flex-col pt-2">
      {/* Soft grey panel the photo "pops" out of */}
      <div
        className="absolute inset-x-0 top-[28%] bottom-0 rounded-xl bg-card shadow-[0_2px_10px_-6px_rgb(23_61_45/0.25)] transition-shadow duration-300 group-hover:shadow-card"
        aria-hidden
      />

      <div className="relative mx-3 overflow-hidden rounded-xl bg-white shadow-soft transition-transform duration-500 group-hover:-translate-y-1.5 sm:mx-4">
        <ResponsiveImage
          image={product.image}
          sizes={PRODUCT_IMAGE_SIZES}
          alt={`${product.name} (${product.botanicalName}) in a pot`}
          className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        {discount > 0 ? (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-forest px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white">
            −{discount}%
          </span>
        ) : product.tags.includes('new') ? (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold tracking-wide text-forest">
            New
          </span>
        ) : null}
        {wished && (
          <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-white/90 text-forest shadow-soft">
            <Heart className="size-3.5 fill-forest" aria-hidden />
          </span>
        )}
      </div>

      <div className="relative flex flex-1 flex-col px-3 pt-4 pb-4 text-center sm:px-4 sm:pb-5">
        <h3 className="font-serif text-[15px] font-semibold text-forest sm:text-[17px]">{product.name}</h3>
        <p className="mt-1 flex items-baseline justify-center gap-2 text-sm">
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">
              <span className="sr-only">Was </span>
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="font-semibold text-forest">
            {product.originalPrice && <span className="sr-only">Now </span>}
            {formatPrice(product.price)}
          </span>
        </p>

        {/* Actions: always visible on touch / small screens, revealed on hover or focus on desktop. */}
        <div className="grid transition-[grid-template-rows,opacity] duration-300 lg:grid-rows-[0fr] lg:opacity-0 lg:group-focus-within:grid-rows-[1fr] lg:group-focus-within:opacity-100 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100">
          <div className="overflow-hidden">
            <div className="flex items-center gap-2 pt-3.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-medium text-white transition-colors ${
                  justAdded ? 'bg-moss' : 'bg-forest hover:bg-moss'
                }`}
                aria-label={`Add ${product.name} to cart`}
              >
                {justAdded ? <Check className="size-3.5" /> : <ShoppingBasket className="size-3.5" />}
                {justAdded ? 'Added' : 'Add to Cart'}
              </button>
              <button
                type="button"
                onClick={handleWish}
                aria-pressed={wished}
                aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                className={`grid size-8 shrink-0 place-items-center rounded-md border transition-colors ${
                  wished
                    ? 'border-forest bg-forest text-white'
                    : 'border-forest/20 bg-white text-forest hover:border-forest'
                }`}
              >
                <Heart className={`size-3.5 ${wished ? 'fill-white' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
});
