import { images, type ImageAsset } from './images';

export type ProductTag = 'new' | 'sale' | 'easy-care';
export type ProductCategory = 'indoor' | 'outdoor';

export interface Product {
  id: string;
  name: string;
  botanicalName: string;
  price: number;
  originalPrice?: number;
  image: ImageAsset;
  category: ProductCategory;
  tags: ProductTag[];
  light: 'Low light' | 'Bright indirect' | 'Full sun' | 'Partial shade';
  water: 'Weekly' | 'Every 2 weeks' | 'Every 3 weeks' | 'Keep moist';
  petFriendly: boolean;
  description: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'philodendron',
    name: 'Philodendron',
    botanicalName: 'Monstera deliciosa',
    price: 20,
    originalPrice: 30,
    image: images.products.philodendron,
    category: 'indoor',
    tags: ['sale', 'easy-care'],
    light: 'Bright indirect',
    water: 'Weekly',
    petFriendly: false,
    description: 'Split, glossy leaves that make any corner feel like a tropical escape.',
    featured: true,
  },
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    botanicalName: 'Spathiphyllum wallisii',
    price: 20,
    originalPrice: 30,
    image: images.products.peaceLily,
    category: 'indoor',
    tags: ['sale', 'easy-care'],
    light: 'Low light',
    water: 'Weekly',
    petFriendly: false,
    description: 'Deep green foliage and elegant white blooms; tells you when it is thirsty.',
    featured: true,
  },
  {
    id: 'caladium',
    name: 'Caladium',
    botanicalName: 'Caladium bicolor',
    price: 20,
    originalPrice: 30,
    image: images.products.caladium,
    category: 'indoor',
    tags: ['new', 'sale'],
    light: 'Bright indirect',
    water: 'Keep moist',
    petFriendly: false,
    description: 'Painterly pink-and-green leaves for a soft splash of colour.',
    featured: true,
  },
  {
    id: 'zz-plant',
    name: 'ZZ Plant',
    botanicalName: 'Zamioculcas zamiifolia',
    price: 20,
    originalPrice: 30,
    image: images.products.zzPlant,
    category: 'indoor',
    tags: ['sale', 'easy-care'],
    light: 'Low light',
    water: 'Every 3 weeks',
    petFriendly: false,
    description: 'Practically indestructible, with waxy leaves that shine in dim rooms.',
    featured: true,
  },
  {
    id: 'ficus-lyrata',
    name: 'Ficus Lyrata',
    botanicalName: 'Ficus lyrata',
    price: 24,
    originalPrice: 32,
    image: images.products.ficusLyrata,
    category: 'indoor',
    tags: ['new', 'sale'],
    light: 'Bright indirect',
    water: 'Weekly',
    petFriendly: false,
    description: 'The fiddle-leaf fig: sculptural, violin-shaped leaves on a slender stem.',
    featured: true,
  },
  {
    id: 'anthurium',
    name: 'Anthurium',
    botanicalName: 'Anthurium clarinervium',
    price: 28,
    image: images.products.anthurium,
    category: 'indoor',
    tags: ['new'],
    light: 'Bright indirect',
    water: 'Weekly',
    petFriendly: false,
    description: 'Velvety heart-shaped leaves traced with striking silver veins.',
    featured: true,
  },
  {
    id: 'pothos',
    name: 'Pothos',
    botanicalName: 'Epipremnum aureum',
    price: 18,
    originalPrice: 25,
    image: images.products.pothos,
    category: 'indoor',
    tags: ['sale', 'easy-care'],
    light: 'Low light',
    water: 'Every 2 weeks',
    petFriendly: false,
    description: 'Trailing marbled vines; perfect for shelves and hanging planters.',
    featured: true,
  },
  {
    id: 'rubber-plant',
    name: 'Rubber Plant',
    botanicalName: 'Ficus elastica',
    price: 22,
    image: images.products.rubberPlant,
    category: 'indoor',
    tags: ['new', 'easy-care'],
    light: 'Bright indirect',
    water: 'Every 2 weeks',
    petFriendly: false,
    description: 'Bold, leathery leaves that grow into a statement indoor tree.',
    featured: true,
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    botanicalName: 'Dracaena trifasciata',
    price: 26,
    image: images.products.snakePlant,
    category: 'indoor',
    tags: ['easy-care'],
    light: 'Low light',
    water: 'Every 3 weeks',
    petFriendly: false,
    description: 'Upright, architectural leaves and a reputation for thriving on neglect.',
  },
  {
    id: 'pilea',
    name: 'Pilea',
    botanicalName: 'Pilea peperomioides',
    price: 16,
    image: images.products.pilea,
    category: 'indoor',
    tags: ['new'],
    light: 'Bright indirect',
    water: 'Weekly',
    petFriendly: true,
    description: 'The pancake plant: round, coin-like leaves on a cheerful compact form.',
  },
  {
    id: 'spider-plant',
    name: 'Spider Plant',
    botanicalName: 'Chlorophytum comosum',
    price: 15,
    originalPrice: 20,
    image: images.products.spiderPlant,
    category: 'indoor',
    tags: ['sale', 'easy-care'],
    light: 'Bright indirect',
    water: 'Weekly',
    petFriendly: true,
    description: 'Arching striped leaves and baby plantlets you can pass on to friends.',
  },
  {
    id: 'lucky-bamboo',
    name: 'Lucky Bamboo',
    botanicalName: 'Dracaena sanderiana',
    price: 14,
    image: images.products.luckyBamboo,
    category: 'indoor',
    tags: ['easy-care'],
    light: 'Low light',
    water: 'Keep moist',
    petFriendly: false,
    description: 'Graceful green stalks that grow happily in water or soil.',
  },
  {
    id: 'haworthia',
    name: 'Zebra Haworthia',
    botanicalName: 'Haworthiopsis attenuata',
    price: 12,
    image: images.products.haworthia,
    category: 'indoor',
    tags: ['new', 'easy-care'],
    light: 'Bright indirect',
    water: 'Every 3 weeks',
    petFriendly: true,
    description: 'A tiny striped succulent for sunny desks and windowsills.',
  },
  {
    id: 'blue-cactus',
    name: 'Blue Columnar Cactus',
    botanicalName: 'Pilosocereus pachycladus',
    price: 18,
    image: images.products.blueCactus,
    category: 'outdoor',
    tags: ['easy-care'],
    light: 'Full sun',
    water: 'Every 3 weeks',
    petFriendly: true,
    description: 'Powder-blue ribs that glow on a sunny balcony or patio.',
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    botanicalName: 'Aloe barbadensis',
    price: 16,
    originalPrice: 22,
    image: images.products.aloeVera,
    category: 'outdoor',
    tags: ['sale', 'easy-care'],
    light: 'Full sun',
    water: 'Every 3 weeks',
    petFriendly: false,
    description: 'Soothing, spiky rosettes that love warm patios and bright sills.',
  },
  {
    id: 'boxwood-topiary',
    name: 'Boxwood Topiary',
    botanicalName: 'Buxus sempervirens',
    price: 45,
    image: images.products.boxwoodTopiary,
    category: 'outdoor',
    tags: ['new'],
    light: 'Partial shade',
    water: 'Weekly',
    petFriendly: false,
    description: 'A classic clipped standard to frame doorways and garden paths.',
  },
  {
    id: 'garden-fern',
    name: 'Garden Fern',
    botanicalName: 'Dryopteris filix-mas',
    price: 19,
    image: images.products.gardenFern,
    category: 'outdoor',
    tags: ['easy-care'],
    light: 'Partial shade',
    water: 'Keep moist',
    petFriendly: true,
    description: 'Lacy, feathery fronds that soften shady corners of the garden.',
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export type ProductFilter = 'all' | ProductTag;

export const productFilters: { id: ProductFilter; label: string }[] = [
  { id: 'all', label: 'All Plants' },
  { id: 'new', label: 'New Arrivals' },
  { id: 'sale', label: 'Sale' },
  { id: 'easy-care', label: 'Easy Care' },
];

export const isProductFilter = (value: string | null): value is ProductFilter =>
  productFilters.some((f) => f.id === value);

export const matchesFilter = (product: Product, filter: ProductFilter) =>
  filter === 'all' || product.tags.includes(filter);

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
