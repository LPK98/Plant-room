/**
 * Central image registry. Every photo used on the site is referenced from here,
 * so swapping in the brand's own photography later only touches this file.
 *
 * Originals live in /images-src (not deployed). `npm run images` writes resized
 * AVIF/WebP variants (plus one JPEG fallback) to /public/images and records their
 * sizes in imageManifest.json, which this file turns into srcset strings.
 * Sources and licences are listed in /images-src/CREDITS.md.
 */
import manifest from './imageManifest.json' with { type: 'json' };

type ImageName = keyof typeof manifest;

export interface ImageAsset {
  /** JPEG fallback for browsers without AVIF/WebP support. */
  src: string;
  avifSrcSet: string;
  webpSrcSet: string;
  /** Intrinsic size of the original, used for width/height attributes (aspect ratio). */
  width: number;
  height: number;
}

const srcSet = (name: string, widths: readonly number[], ext: 'avif' | 'webp') =>
  widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');

const img = (name: ImageName): ImageAsset => {
  const { width, height, widths, fallback } = manifest[name];
  return {
    src: `/images/${name}-${fallback}.jpg`,
    avifSrcSet: srcSet(name, widths, 'avif'),
    webpSrcSet: srcSet(name, widths, 'webp'),
    width,
    height,
  };
};

export const images = {
  hero: img('hero-living-room'),
  whyPlant: img('why-snake-plant'),
  categoryBackground: img('category-bg-jungle'),
  categoryIndoor: img('category-indoor'),
  categoryGarden: img('category-garden'),
  promo: img('promo-plants-shelf'),
  newsletter: img('newsletter-green-room'),
  footer: img('footer-ferns'),
  aboutShop: img('about-plant-shop'),
  aboutSeedlings: img('about-seedlings'),
  careRepotting: img('care-repotting'),
  contact: img('contact-interior'),

  products: {
    philodendron: img('product-philodendron'),
    peaceLily: img('product-peace-lily'),
    caladium: img('product-caladium'),
    zzPlant: img('product-zz-plant'),
    ficusLyrata: img('product-ficus-lyrata'),
    anthurium: img('product-anthurium'),
    pothos: img('product-pothos'),
    rubberPlant: img('product-rubber-plant'),
    snakePlant: img('product-snake-plant'),
    pilea: img('product-pilea'),
    spiderPlant: img('product-spider-plant'),
    luckyBamboo: img('product-lucky-bamboo'),
    haworthia: img('product-haworthia'),
    blueCactus: img('product-blue-cactus'),
    aloeVera: img('product-aloe-vera'),
    boxwoodTopiary: img('product-boxwood-topiary'),
    gardenFern: img('product-garden-fern'),
  },

  customers: {
    sarah: img('customer-sarah'),
    emily: img('customer-emily'),
    daniel: img('customer-daniel'),
    olivia: img('customer-olivia'),
  },

  blog: {
    beginners: img('blog-beginner-plants'),
    airPurifying: img('blog-air-purifying'),
    watering: img('blog-watering'),
    lowLight: img('blog-low-light'),
  },
} as const;

/**
 * Rendered width of the full-bleed hero photo. Below 1280px the hero section is tall
 * enough that object-cover scales the photo to ~1200px wide. Shared with the
 * <link rel="preload"> that vite.config.ts injects into index.html.
 */
export const HERO_SIZES = '(min-width: 1280px) 100vw, 1200px';
