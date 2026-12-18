import { Headphones, RotateCcw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { images } from '../data/images';
import ResponsiveImage from './ResponsiveImage';

interface Benefit {
  icon: LucideIcon;
  title: string;
  text: string;
}

const left: Benefit[] = [
  { icon: Truck, title: 'Free and Fast Delivery', text: 'Plants delivered fresh to your door, free on orders over $50.' },
  { icon: RotateCcw, title: 'Hassle-Free Returns', text: 'Changed your mind? Return it within 30 days, no stress.' },
];

const right: Benefit[] = [
  { icon: Headphones, title: '24/7 Customer Support', text: 'We’re here whenever you need us, day or night.' },
  { icon: ShieldCheck, title: 'Secure Payments', text: 'Pay safely with 100% encrypted checkout.' },
];

function BenefitItem({ icon: Icon, title, text, align }: Benefit & { align: 'left' | 'right' }) {
  return (
    <li className={`flex flex-col items-center text-center sm:items-start sm:text-left ${align === 'right' ? 'lg:pl-10' : 'lg:pr-6'}`}>
      <span className="grid size-10 place-items-center rounded-lg bg-mint text-forest">
        <Icon className="size-[18px]" strokeWidth={1.8} />
      </span>
      <h3 className="mt-4 font-serif text-lg font-semibold text-forest">{title}</h3>
      <p className="mt-1.5 max-w-[240px] text-sm leading-relaxed text-muted">{text}</p>
    </li>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="why-title">
      <div className="container-page">
        <SectionHeading
          title={<span id="why-title">Why Shop with GreenNest?</span>}
          subtitle="Everything you need to grow your space with a little more life."
        />

        <div className="mt-12 grid items-center gap-10 lg:mt-8 lg:grid-cols-[1fr_minmax(300px,380px)_1fr] lg:gap-6">
          <ul className="order-2 grid gap-10 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-20">
            {left.map((b) => (
              <BenefitItem key={b.title} {...b} align="left" />
            ))}
          </ul>

          <div className="order-1 mx-auto w-full max-w-[300px] lg:order-2 lg:max-w-none">
            <ResponsiveImage
              image={images.whyPlant}
              sizes="(min-width: 1024px) 380px, 300px"
              alt="Snake plant in a white ceramic pot"
              className="aspect-[3/4] w-full object-cover object-bottom mix-blend-multiply brightness-[1.06] [mask-image:radial-gradient(ellipse_62%_70%_at_50%_52%,#000_55%,transparent_100%)]"
            />
          </div>

          <ul className="order-3 grid gap-10 sm:grid-cols-2 lg:grid-cols-1 lg:gap-20">
            {right.map((b) => (
              <BenefitItem key={b.title} {...b} align="right" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
