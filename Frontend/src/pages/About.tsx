import { HandHeart, Leaf, Recycle, type LucideIcon } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import StatsCards from '../components/StatsCards';
import Button from '../components/Button';
import { images } from '../data/images';
import ResponsiveImage from '../components/ResponsiveImage';

const values: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Leaf,
    title: 'Grown locally',
    text: 'We partner with independent local greenhouses so plants travel less and arrive stronger.',
  },
  {
    icon: Recycle,
    title: 'Plastic-free packaging',
    text: 'Every order ships in recycled cardboard and compostable fillers, never single-use plastic.',
  },
  {
    icon: HandHeart,
    title: 'Care for life',
    text: 'Our plant experts are on hand 24/7, long after delivery, to help your plants thrive.',
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        crumb="About"
        title="Rooted in a Love for Green Spaces"
        subtitle="GreenNest started with a single windowsill and a simple belief: everyone deserves a home that breathes."
        image={images.aboutShop}
      />

      <section className="bg-white py-16 lg:py-24" aria-labelledby="story-title">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">Our story</p>
            <h2 id="story-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
              From one pothos cutting to 500+ happy homes
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink/80">
              <p>
                What began as sharing plant cuttings with neighbours has grown into a community of plant lovers across
                the country. We hand-pick every plant, check its roots and leaves, and only ship what we would be proud
                to keep ourselves.
              </p>
              <p>
                Whether you are a first-time plant parent or filling a conservatory, we are here to help you find the
                right green companion for your light, your space and your lifestyle.
              </p>
            </div>
            <Button to="/shop" className="mt-8">
              Explore the collection
            </Button>
          </div>
          <ResponsiveImage
            image={images.aboutSeedlings}
            sizes="(min-width: 1024px) 560px, 100vw"
            alt="Hands planting seedlings in small nursery pots"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
          />
        </div>
      </section>

      <section className="bg-mint/60 py-16 lg:py-20" aria-labelledby="values-title">
        <div className="container-page">
          <SectionHeading title={<span id="values-title">What We Stand For</span>} />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-white p-7 shadow-soft">
                <span className="grid size-11 place-items-center rounded-xl bg-mint text-forest">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <StatsCards className="mx-auto mt-12 max-w-4xl" />
        </div>
      </section>

      <section id="policies" className="scroll-mt-20 bg-white py-16 lg:py-20" aria-labelledby="policies-title">
        <div className="container-page max-w-3xl">
          <h2 id="policies-title" className="text-3xl font-semibold">
            Policies
          </h2>
          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-ink/80">
            <div>
              <h3 className="text-xl font-semibold">Privacy Policy</h3>
              <p className="mt-2">
                We only collect the information needed to process your orders and, if you opt in, to send our
                newsletter. We never sell your data, and you can ask us to delete it at any time.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Terms of Service</h3>
              <p className="mt-2">
                Prices and availability may change without notice. Plants are living things, so each one will vary
                slightly from the photos. Orders are covered by our 30-day happy-plant guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
