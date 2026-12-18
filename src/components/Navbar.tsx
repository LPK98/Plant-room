import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBasket, X } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';
import { mainNav } from '../data/navigation';
import { formatPrice, products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useOverlay } from '../hooks/useOverlay';
import ResponsiveImage from './ResponsiveImage';

const iconButton =
  'relative grid size-9 place-items-center rounded-full border border-forest/15 bg-white text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openDrawer } = useCart();
  const wishlist = useWishlist();
  const location = useLocation();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useOverlay(menuOpen, closeMenu);

  // Close panels whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || menuOpen
          ? 'border-line bg-white/95 shadow-[0_6px_24px_-18px_rgb(23_61_45/0.5)] backdrop-blur-md'
          : 'border-transparent bg-white'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-6 lg:h-[72px]" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-9 lg:flex">
          {mainNav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[15px] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-forest after:transition-transform after:duration-300 ${
                    isActive
                      ? 'font-semibold text-forest after:scale-x-100'
                      : 'text-ink/80 after:scale-x-0 hover:text-forest hover:after:scale-x-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className={iconButton}
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? 'Close search' : 'Search plants'}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X className="size-4" /> : <Search className="size-4" />}
          </button>
          <button
            type="button"
            className={`${iconButton} hidden sm:grid`}
            onClick={() => openDrawer('wishlist')}
            aria-label={`Wishlist, ${wishlist.count} items`}
          >
            <Heart className="size-4" />
            {wishlist.count > 0 && <Badge value={wishlist.count} />}
          </button>
          <button
            type="button"
            className={iconButton}
            onClick={() => openDrawer('cart')}
            aria-label={`Shopping cart, ${count} items`}
          >
            <ShoppingBasket className="size-4" />
            {count > 0 && <Badge value={count} />}
          </button>
          <div className="ml-2 hidden lg:block">
            <Button to="/shop" size="sm" className="h-9 px-5">
              Shop Now
            </Button>
          </div>
          <button
            type="button"
            className="ml-1 grid size-9 place-items-center rounded-md text-forest lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="animate-fade-in border-t border-line bg-white lg:hidden">
          <ul className="container-page flex h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-6">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3.5 font-serif text-xl ${
                      isActive ? 'bg-mint font-semibold text-forest' : 'text-ink hover:bg-cream'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openDrawer('wishlist');
                }}
                className="flex w-full items-center justify-between rounded-lg px-4 py-3.5 font-serif text-xl text-ink hover:bg-cream"
              >
                Wishlist
                <span className="rounded-full bg-mint px-2.5 py-0.5 font-sans text-sm text-forest">{wishlist.count}</span>
              </button>
            </li>
            <li className="mt-auto pt-6">
              <Button to="/shop" size="lg" className="w-full">
                Shop Now
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Badge({ value }: { value: number }) {
  return (
    <span className="absolute -top-1.5 -right-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-forest px-1 text-[10px] leading-none font-semibold text-white ring-2 ring-white">
      {value > 99 ? '99+' : value}
    </span>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const listId = useId();

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? products.filter((p) => p.name.toLowerCase().includes(q) || p.botanicalName.toLowerCase().includes(q)).slice(0, 5)
    : [];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(q ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <div className="absolute inset-x-0 top-full animate-fade-in border-t border-line bg-white shadow-card">
      <div className="container-page py-5">
        <form onSubmit={submit} role="search" className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plants, e.g. pothos, peace lily…"
            aria-label="Search plants"
            aria-controls={listId}
            className="h-12 w-full rounded-full border border-line bg-cream pr-28 pl-12 text-[15px] outline-none placeholder:text-muted focus:border-moss focus:bg-white"
          />
          <Button type="submit" size="sm" pill className="absolute top-1/2 right-2 h-9 -translate-y-1/2">
            Search
          </Button>
        </form>
        <ul id={listId} className="mt-3 divide-y divide-line">
          {matches.map((p) => (
            <li key={p.id}>
              <Link
                to={`/shop?q=${encodeURIComponent(p.name)}`}
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-cream"
              >
                <ResponsiveImage image={p.image} sizes="44px" alt="" className="size-11 rounded-md object-cover" />
                <span className="flex-1">
                  <span className="block font-serif font-medium text-forest">{p.name}</span>
                  <span className="block text-xs text-muted italic">{p.botanicalName}</span>
                </span>
                <span className="text-sm font-semibold text-forest">{formatPrice(p.price)}</span>
              </Link>
            </li>
          ))}
          {q && matches.length === 0 && (
            <li className="px-2 py-3 text-sm text-muted">No plants match “{query}”. Try another name.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
