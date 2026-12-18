/**
 * Central image registry. Every photo used on the site is referenced from here,
 * so swapping in the brand's own photography later only touches this file.
 *
 * Files live in /public/images. Sources and licences are listed in /public/images/CREDITS.md.
 */
const img = (name: string) => `/images/${name}.jpg`;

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
