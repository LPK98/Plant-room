import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Button from './Button';
import FilterTabs from './FilterTabs';
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';
import { featuredProducts, matchesFilter, type ProductFilter } from '../data/products';

export default function FeaturedProducts() {
  const [filter, setFilter] = useState<ProductFilter>('all');
  const visible = featuredProducts.filter((p) => matchesFilter(p, filter));

  return (
    <section id="favorites" className="scroll-mt-20 bg-white py-20 lg:py-28" aria-labelledby="favorites-title">
      <div className="container-page">
        <SectionHeading
          title={<span id="favorites-title">Our Favorite Plants</span>}
          subtitle="Take home one of our favorites. Easy to care for and beautiful to look at."
        />
        <FilterTabs value={filter} onChange={setFilter} className="mt-7" />

        <div
          role="tabpanel"
          aria-live="polite"
          className="mx-auto mt-10 grid max-w-[1000px] grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-10"
        >
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button to={filter === 'all' ? '/shop' : `/shop?filter=${filter}`} variant="outline" size="sm" className="h-9 px-6">
            Explore More <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
