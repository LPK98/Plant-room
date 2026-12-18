import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import FilterTabs from '../components/FilterTabs';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { images } from '../data/images';
import {
  isProductFilter,
  matchesFilter,
  products,
  type ProductCategory,
  type ProductFilter,
} from '../data/products';

const categories: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'indoor', label: 'Indoor' },
  { id: 'outdoor', label: 'Outdoor' },
];

const sorts = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  name: 'Name: A–Z',
} as const;
type SortKey = keyof typeof sorts;

export default function Shop() {
  const [params, setParams] = useSearchParams();

  const rawFilter = params.get('filter');
  const filter: ProductFilter = isProductFilter(rawFilter) ? rawFilter : 'all';
  const rawCategory = params.get('category');
  const category = rawCategory === 'indoor' || rawCategory === 'outdoor' ? rawCategory : 'all';
  const rawSort = params.get('sort') ?? 'featured';
  const sort: SortKey = rawSort in sorts ? (rawSort as SortKey) : 'featured';
  const query = params.get('q') ?? '';

  const update = (key: string, value: string, fallback: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value && value !== fallback) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        matchesFilter(p, filter) &&
        (category === 'all' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.botanicalName.toLowerCase().includes(q)),
    );
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [filter, category, sort, query]);

  const hasActiveFilters = filter !== 'all' || category !== 'all' || query !== '';

  return (
    <>
      <PageHeader
        crumb="Shop"
        title="Shop All Plants"
        subtitle="Healthy, greenhouse-grown plants for every room, balcony and garden, delivered to your door."
        image={images.promo}
      />

      <section className="bg-white py-12 lg:py-16" aria-label="Product catalogue">
        <div className="container-page">
          <div className="flex flex-col gap-5 rounded-2xl bg-cream p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => update('q', e.target.value, '')}
                placeholder="Search plants…"
                aria-label="Search plants"
                className="h-10 w-full rounded-full border border-line bg-white pr-4 pl-10 text-sm outline-none focus:border-moss"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex rounded-full border border-line bg-white p-1" role="group" aria-label="Plant location">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={category === c.id}
                    onClick={() => update('category', c.id, 'all')}
                    className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                      category === c.id ? 'bg-forest text-white' : 'text-ink/75 hover:text-forest'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-2 text-sm text-muted">
                <SlidersHorizontal className="size-4" aria-hidden />
                <span className="sr-only">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => update('sort', e.target.value, 'featured')}
                  className="h-10 rounded-full border border-line bg-white px-4 text-sm text-ink outline-none focus:border-moss"
                >
                  {Object.entries(sorts).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <FilterTabs value={filter} onChange={(f) => update('filter', f, 'all')} className="mt-8" />

          <div className="mt-6 flex items-center justify-between text-sm text-muted">
            <p aria-live="polite">
              Showing <strong className="text-forest">{results.length}</strong> of {products.length} plants
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => setParams({}, { replace: true })}
                className="flex items-center gap-1 text-moss hover:text-forest"
              >
                <X className="size-3.5" /> Clear filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-10">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
              <h2 className="text-2xl font-semibold">No plants found</h2>
              <p className="mt-2 text-sm text-muted">Try a different search term or clear your filters.</p>
              <Button onClick={() => setParams({}, { replace: true })} className="mt-6">
                Show all plants
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
