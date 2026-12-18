import { lazy, Suspense, useCallback, useState } from 'react';
import { Play } from 'lucide-react';
import Button from './Button';
import StatsCards from './StatsCards';
import ResponsiveImage from './ResponsiveImage';
import { HERO_SIZES, images } from '../data/images';
import { loadHowItWorksModal } from '../routes';

// The modal is only needed after a click, so it is split out of the initial bundle.
const HowItWorksModal = lazy(loadHowItWorksModal);

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  // Mounted on first open and kept mounted, so the current step survives closing (as before).
  const [modalMounted, setModalMounted] = useState(false);
  const closeVideo = useCallback(() => setVideoOpen(false), []);
  const openVideo = () => {
    setModalMounted(true);
    setVideoOpen(true);
  };

  return (
    <section className="relative isolate overflow-hidden bg-forest" aria-labelledby="hero-title">
      {/* LCP image: eager, high priority, and preloaded from index.html (see vite.config.ts). */}
      <ResponsiveImage
        image={images.hero}
        sizes={HERO_SIZES}
        priority
        alt="Bright living room filled with lush potted plants and hanging lights"
        className="absolute inset-0 -z-20 size-full object-cover object-[60%_center]"
      />
      {/* Sage tint + left-side readability gradient */}
      <div className="absolute inset-0 -z-10 bg-[#7d9a83]/40 mix-blend-multiply" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-linear-to-r from-forest-deep/80 via-forest/45 to-transparent lg:via-forest/30"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-forest-deep/45 to-transparent" aria-hidden />

      <div className="container-page flex min-h-[640px] flex-col pt-14 pb-8 sm:pt-20 lg:min-h-[760px] lg:pt-24 lg:pb-14">
        <div className="max-w-[560px]">
          <p className="text-[13px] font-medium tracking-wide text-white/85">Bring life into your space</p>
          <h1
            id="hero-title"
            className="mt-4 text-[38px] leading-[1.15] font-semibold text-white sm:text-5xl lg:text-[56px] lg:leading-[1.14]"
          >
            Discover beautiful indoor plants for every corner of your home
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/85">
            Transform your home with beautiful indoor plants that add style, peace, and nature to every corner.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button to="/shop" size="lg" className="border border-white/15 px-8">
              Shop Now
            </Button>
            <button
              type="button"
              onClick={openVideo}
              onPointerEnter={loadHowItWorksModal}
              onFocus={loadHowItWorksModal}
              className="group flex items-center gap-3 text-left text-white"
            >
              <span className="grid size-11 place-items-center rounded-full bg-white text-forest shadow-soft transition-transform group-hover:scale-105">
                <Play className="ml-0.5 size-4 fill-forest" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold">Watch Video</span>
                <span className="block text-xs text-white/75">See how GreenNest works</span>
              </span>
            </button>
          </div>
          <p className="mt-6 text-xs text-white/75">Join 500+ plant lovers growing their dream spaces.</p>
        </div>

        <StatsCards className="mt-auto pt-14 lg:max-w-[1000px]" />
      </div>

      {modalMounted && (
        <Suspense fallback={null}>
          <HowItWorksModal open={videoOpen} onClose={closeVideo} />
        </Suspense>
      )}
    </section>
  );
}
