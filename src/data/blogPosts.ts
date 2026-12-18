import { images, type ImageAsset } from './images';

export interface BlogSection {
  heading: string;
  body: string;
  tips?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string; // ISO date
  readTime: string;
  excerpt: string;
  image: ImageAsset;
  intro: string;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'easy-plants-for-beginners',
    title: '5 Easy Plants for Beginners',
    category: 'Beginner Guide',
    date: '2025-04-08',
    readTime: '4 min read',
    excerpt:
      'Just getting started with plants? These five low-maintenance beauties are perfect for beginners: easy to grow, hard to kill.',
    image: images.blog.beginners,
    intro:
      'Every plant collection starts with a first pot. Choose forgiving plants and you will build confidence (and a greener home) in no time.',
    sections: [
      {
        heading: 'Start with forgiving plants',
        body: 'Beginner-friendly plants tolerate a missed watering, adapt to different light levels and recover quickly from small mistakes.',
        tips: [
          'ZZ Plant: thrives on neglect and low light.',
          'Pothos: trailing vines that tell you when they are thirsty.',
          'Snake Plant: upright, architectural and drought tolerant.',
          'Spider Plant: fast growing and pet friendly.',
          'Pilea: compact, cheerful and easy to propagate.',
        ],
      },
      {
        heading: 'Set them up for success',
        body: 'Use a pot with drainage holes and a light, airy potting mix. Most beginner plants prefer to dry out slightly between waterings, so check the top few centimetres of soil with your finger before reaching for the watering can.',
      },
    ],
  },
  {
    slug: 'air-purifying-plants',
    title: 'Top 5 Air-Purifying Plants',
    category: 'Wellbeing',
    date: '2025-04-12',
    readTime: '5 min read',
    excerpt:
      'Breathe easy with these leafy friends, known to filter indoor air and brighten bedrooms and workspaces.',
    image: images.blog.airPurifying,
    intro:
      'Plants will not replace good ventilation, but a few well-placed leafy companions make rooms feel fresher, calmer and more alive.',
    sections: [
      {
        heading: 'Our favourite fresh-air friends',
        body: 'These plants are popular for bedrooms and offices thanks to their lush foliage and easy-going nature.',
        tips: [
          'Peace Lily: graceful blooms and deep green leaves.',
          'Snake Plant: releases oxygen at night, great for bedrooms.',
          'Rubber Plant: big leaves, big presence.',
          'Spider Plant: hardy and safe around pets.',
          'Pothos: perfect for shelves and hanging baskets.',
        ],
      },
      {
        heading: 'Keep leaves clean',
        body: 'Dusty leaves cannot photosynthesise efficiently. Wipe broad leaves gently with a damp cloth once a month to keep them glossy and healthy.',
      },
    ],
  },
  {
    slug: 'watering-basics',
    title: 'Watering Basics for Houseplants',
    category: 'Plant Care',
    date: '2025-04-20',
    readTime: '6 min read',
    excerpt:
      'Confused about how often to water? Learn the simple signs and routines to keep your plants healthy.',
    image: images.blog.watering,
    intro:
      'Overwatering is the most common reason houseplants struggle. The good news: a few simple habits fix almost every watering problem.',
    sections: [
      {
        heading: 'Check before you water',
        body: 'Instead of watering on a strict schedule, feel the soil. If the top 2–3 cm are dry, it is usually time to water thoroughly until it drains from the bottom.',
        tips: [
          'Drooping, crispy leaves often mean underwatering.',
          'Yellow, soft leaves and soggy soil usually mean overwatering.',
          'Water less in winter when growth slows down.',
          'Always empty the saucer after watering.',
        ],
      },
      {
        heading: 'Choose the right pot',
        body: 'Drainage holes are non-negotiable. Terracotta dries quickly and suits succulents, while glazed ceramic keeps moisture-loving plants happier for longer.',
      },
    ],
  },
  {
    slug: 'low-light-plants',
    title: 'Low-Light Plants That Thrive',
    category: 'Plant Care',
    date: '2025-04-27',
    readTime: '4 min read',
    excerpt:
      'No sunny windows? No problem. These shade-tolerant plants stay lush in darker rooms and hallways.',
    image: images.blog.lowLight,
    intro:
      'North-facing rooms and hallways can still be green. Pick plants that evolved on the shady forest floor and they will feel right at home.',
    sections: [
      {
        heading: 'Plants that love the shade',
        body: 'These plants tolerate lower light levels while keeping their colour and shape.',
        tips: [
          'ZZ Plant: glossy leaves that reflect what little light there is.',
          'Peace Lily: may even bloom in medium light.',
          'Pothos: variegation fades slightly but growth continues.',
          'Lucky Bamboo: happy in a vase on a shaded shelf.',
        ],
      },
      {
        heading: 'Low light means less water',
        body: 'Plants in shade use water more slowly, so stretch the time between waterings and always check the soil first.',
      },
    ],
  },
];

export const getBlogPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
