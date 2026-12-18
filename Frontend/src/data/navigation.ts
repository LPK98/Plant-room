export interface NavLinkItem {
  label: string;
  to: string;
}

export const mainNav: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Plant Care', to: '/plant-care' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const footerColumns: { title: string; links: NavLinkItem[] }[] = [
  {
    title: 'Shop',
    links: [
      { label: 'All Plants', to: '/shop' },
      { label: 'New Arrivals', to: '/shop?filter=new' },
      { label: 'On Sale', to: '/shop?filter=sale' },
      { label: 'Easy Care', to: '/shop?filter=easy-care' },
      { label: 'Garden Plants', to: '/shop?category=outdoor' },
    ],
  },
  {
    title: 'Site Map',
    links: [
      { label: 'Homepage', to: '/' },
      { label: 'Plant Care', to: '/plant-care' },
      { label: 'Blog', to: '/plant-care#blog' },
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', to: '/contact#faq' },
      { label: 'Shipping & Delivery', to: '/contact#faq' },
      { label: 'Returns', to: '/contact#faq' },
      { label: 'Privacy Policy', to: '/about#policies' },
      { label: 'Terms of Service', to: '/about#policies' },
    ],
  },
];

export const contactInfo = {
  email: 'hello@greennest.shop',
  phone: '+1 (555) 014-2290',
  address: '214 Fernwood Lane, Portland, OR',
  hours: 'Mon–Sat, 9am – 6pm',
};
