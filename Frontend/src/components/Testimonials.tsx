import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { testimonials, type Testimonial } from '../data/testimonials';
import ResponsiveImage from './ResponsiveImage';

/** Number of cards per page: 1 on small screens, 2 from md up. */
function usePerPage() {
  const query = '(min-width: 768px)';
  const [perPage, setPerPage] = useState(() => (window.matchMedia(query).matches ? 2 : 1));
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setPerPage(mql.matches ? 2 : 1);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return perPage;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-3.5 ${i < rating ? 'fill-star text-star' : 'fill-line text-line'}`} aria-hidden />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="relative h-full pt-10">
      <div className="absolute inset-x-0 top-10 bottom-0 rounded-2xl bg-white shadow-card ring-1 ring-line/70" aria-hidden />
      <div className="relative flex gap-4 px-4 pb-6 sm:gap-6 sm:px-5">
        <ResponsiveImage
          image={t.image}
          sizes="(min-width: 768px) 170px, 36vw"
          alt={`Portrait of ${t.name}`}
          className="-mt-10 aspect-[4/5] w-[36%] max-w-[170px] shrink-0 self-start rounded-xl object-cover shadow-soft"
        />
        <div className="relative flex-1 pt-6">
        <Quote className="absolute top-4 right-0 size-6 text-mint" aria-hidden />
        <blockquote className="pr-6 text-[13px] leading-relaxed text-ink/80 sm:text-sm">“{t.quote}”</blockquote>
        <div className="mt-3">
          <Stars rating={t.rating} />
        </div>
        <figcaption className="mt-2">
          <span className="block font-serif font-semibold text-forest">{t.name}</span>
          <span className="block text-xs text-muted">{t.role}</span>
        </figcaption>
        </div>
      </div>
    </figure>
  );
}

export default function Testimonials() {
  const perPage = usePerPage();
  const pages = Math.ceil(testimonials.length / perPage);
  const [page, setPage] = useState(0);
  const current = Math.min(page, pages - 1);
  const visible = testimonials.slice(current * perPage, current * perPage + perPage);

  const go = (p: number) => setPage((p + pages) % pages);

  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="testimonials-title" aria-roledescription="carousel">
      <div className="container-page">
        <SectionHeading title={<span id="testimonials-title">Our Happy Customers Say It Best</span>} />

        <div className="relative mx-auto mt-10 max-w-[1000px]">
          <div className="grid gap-8 md:grid-cols-2 md:gap-7" aria-live="polite">
            {visible.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(current - 1)}
              className="grid size-9 place-items-center rounded-full border border-line text-forest hover:border-forest"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show testimonials page ${i + 1}`}
                  aria-current={i === current}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-7 bg-forest' : 'w-2 bg-line hover:bg-sage'}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(current + 1)}
              className="grid size-9 place-items-center rounded-full border border-line text-forest hover:border-forest"
              aria-label="Next testimonials"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
