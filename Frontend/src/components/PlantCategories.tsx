import { ArrowRight } from 'lucide-react';
import Button from './Button';
import { images } from '../data/images';
import ResponsiveImage from './ResponsiveImage';

const categories = [
  {
    label: 'Indoor',
    title: 'Low-Maintenance Green',
    text: 'Discover easy-care indoor plants that bring natural beauty to your home.',
    image: images.categoryIndoor,
    alt: 'Snake plant and trailing plant styled in a bright living room',
    to: '/shop?filter=easy-care&category=indoor',
  },
  {
    label: 'Outdoors',
    title: 'Garden-Ready Plants',
    text: 'Bring your garden to life with beautiful plants.',
    image: images.categoryGarden,
    alt: 'Garden path lined with lush flowering shrubs',
    to: '/shop?category=outdoor',
  },
];

export default function PlantCategories() {
  return (
    <section className="relative isolate overflow-hidden py-16 lg:py-24" aria-label="Featured plant categories">
      {/* On phones the photo is almost entirely behind the two blurred glass cards and a 70% tint,
          so a ~1200px file is visually identical to the full-size one there. */}
      <ResponsiveImage
        image={images.categoryBackground}
        sizes="(min-width: 768px) 100vw, 480px"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-forest/70" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-forest-deep/30 via-transparent to-forest-deep/40" aria-hidden />

      <div className="container-page grid gap-5 md:grid-cols-2 lg:gap-8">
        {categories.map((c) => (
          <article
            key={c.title}
            className="glass group grid grid-cols-1 items-center gap-5 rounded-2xl p-5 shadow-glass sm:grid-cols-[1fr_auto] sm:p-6 lg:gap-6 lg:p-7"
          >
            <div className="order-2 sm:order-1">
              <span className="inline-block rounded-full border border-white/40 bg-white/15 px-3 py-1 text-[11px] font-medium tracking-wide text-white">
                {c.label}
              </span>
              <h3 className="mt-4 text-[22px] leading-snug font-semibold text-white lg:text-2xl">{c.title}</h3>
              <p className="mt-2.5 max-w-[300px] text-sm leading-relaxed text-white/80">{c.text}</p>
              <Button to={c.to} variant="light" size="sm" pill className="mt-5 h-9 px-5">
                Explore Now <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
            <div className="order-1 overflow-hidden rounded-xl sm:order-2">
              <ResponsiveImage
                image={c.image}
                sizes="(min-width: 1024px) 190px, (min-width: 640px) 170px, calc(100vw - 80px)"
                alt={c.alt}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-square sm:w-[170px] lg:w-[190px]"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
