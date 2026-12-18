import { ArrowRight } from 'lucide-react';
import Button from './Button';
import { images } from '../data/images';
import ResponsiveImage from './ResponsiveImage';

export default function PromoBanner() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#c5d2c1]"
      aria-labelledby="promo-title"
    >
      {/* Photo: stacked on mobile, bleeding off the right edge on desktop */}
      <div className="relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
        <ResponsiveImage
          image={images.promo}
          sizes="(min-width: 1024px) 56vw, 100vw"
          alt="A row of healthy potted houseplants on a sideboard"
          className="size-full object-cover object-bottom"
        />
        <div
          className="absolute inset-0 hidden bg-linear-to-r from-[#c5d2c1] via-[#c5d2c1]/40 to-[#c5d2c1]/0 lg:block"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#c5d2c1] to-transparent lg:hidden" aria-hidden />
      </div>

      <div className="container-page relative py-12 sm:py-16 lg:py-28">
        <div className="max-w-[580px]">
          <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">Limited spring offer</p>
          <h2 id="promo-title" className="mt-3 text-[28px] leading-tight font-semibold text-forest sm:text-4xl lg:text-[40px]">
            Spring into Green –
            <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 lg:text-[36px]">
              <span className="rounded-lg border-2 border-forest/80 bg-white/70 px-3 py-0.5 leading-snug">25%</span>
              <span>Off All Indoor Plants!</span>
            </span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-ink/75 italic">
            “Bring life to your home with vibrant, easy-care greens.”
          </p>
          <Button to="/shop?filter=sale" className="mt-7 px-6">
            Shop the Sale <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
