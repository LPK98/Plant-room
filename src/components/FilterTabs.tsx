import { productFilters, type ProductFilter } from '../data/products';

interface FilterTabsProps {
  value: ProductFilter;
  onChange: (value: ProductFilter) => void;
  className?: string;
}

export default function FilterTabs({ value, onChange, className = '' }: FilterTabsProps) {
  return (
    <div role="tablist" aria-label="Filter plants" className={`flex flex-wrap justify-center gap-x-7 gap-y-2 ${className}`}>
      {productFilters.map((f) => {
        const active = f.id === value;
        return (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(f.id)}
            className={`relative py-1.5 text-sm transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:rounded-full after:bg-forest after:transition-transform ${
              active ? 'font-semibold text-forest after:scale-x-100' : 'text-ink/70 after:scale-x-0 hover:text-forest'
            }`}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
