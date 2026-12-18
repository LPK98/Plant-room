import { images, type ImageAsset } from './images';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  image: ImageAsset;
}

export const testimonials: Testimonial[] = [
  {
    id: 'sarah',
    name: 'Sarah M.',
    role: 'Plant lover',
    rating: 5,
    quote:
      'Absolutely love this plant shop! Beautiful, healthy plants and a great selection. The staff was super helpful in recommending the perfect plant for my home. The atmosphere is so calming. I’ll definitely be back.',
    image: images.customers.sarah,
  },
  {
    id: 'emily',
    name: 'Emily R.',
    role: 'Plant lover',
    rating: 5,
    quote:
      'My peace lily arrived perfectly packed and greener than any plant I have bought in a store. The care card was a lovely touch, and three months later it is still blooming happily.',
    image: images.customers.emily,
  },
  {
    id: 'daniel',
    name: 'Daniel K.',
    role: 'First-time plant parent',
    rating: 5,
    quote:
      'I was nervous about keeping anything alive, so the team suggested a ZZ plant and a pothos. Both are thriving in my low-light apartment. Fast delivery and genuinely friendly support.',
    image: images.customers.daniel,
  },
  {
    id: 'olivia',
    name: 'Olivia T.',
    role: 'Interior stylist',
    rating: 4,
    quote:
      'GreenNest is my go-to for client projects. Consistent quality, honest sizing photos and the fiddle-leaf figs are stunning. Returns were effortless the one time I needed them.',
    image: images.customers.olivia,
  },
];
