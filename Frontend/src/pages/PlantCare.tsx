import { Droplets, Layers, Sun, Thermometer, type LucideIcon } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import BlogCard from '../components/BlogCard';
import Button from '../components/Button';
import { images } from '../data/images';
import { blogPosts } from '../data/blogPosts';
import ResponsiveImage from '../components/ResponsiveImage';

const essentials: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Sun,
    title: 'Light',
    text: 'Most houseplants love bright, indirect light. Rotate pots monthly so every side gets its share.',
  },
  {
    icon: Droplets,
    title: 'Water',
    text: 'Check the top 2–3 cm of soil. Water thoroughly when dry and always let the excess drain away.',
  },
  {
    icon: Layers,
    title: 'Soil & Pots',
    text: 'Use an airy, well-draining mix and pots with drainage holes. Repot every 12–18 months in spring.',
  },
  {
    icon: Thermometer,
    title: 'Humidity',
    text: 'Tropical plants enjoy 50%+ humidity. Group plants together or use a pebble tray in dry seasons.',
  },
];

const repotSteps = [
  'Water the plant a day before so the root ball slides out easily.',
  'Choose a pot only 2–5 cm wider than the current one.',
  'Loosen circling roots gently and trim any that are dark or mushy.',
  'Settle the plant at the same depth, backfill with fresh mix and water in.',
  'Keep it out of direct sun for a week while it recovers.',
];

export default function PlantCare() {
  return (
    <>
      <PageHeader
        crumb="Plant Care"
        title="Plant Care Made Simple"
        subtitle="Friendly, practical guides to help every plant in your home grow happy and healthy."
        image={images.blog.watering}
      />

      <section className="bg-white py-16 lg:py-24" aria-labelledby="essentials-title">
        <div className="container-page">
          <SectionHeading
            title={<span id="essentials-title">The Four Essentials</span>}
            subtitle="Get these right and most plants will practically look after themselves."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {essentials.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-cream p-6 ring-1 ring-line/60">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-forest shadow-soft">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mint/60 py-16 lg:py-24" aria-labelledby="repot-title">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ResponsiveImage
            image={images.careRepotting}
            sizes="(min-width: 1024px) 560px, 100vw"
            alt="Trowel scooping fresh potting soil beside a plant"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">Step-by-step</p>
            <h2 id="repot-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
              How to Repot Without Stress
            </h2>
            <ol className="mt-6 space-y-4">
              {repotSteps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-[15px] leading-relaxed text-ink/80">{step}</p>
                </li>
              ))}
            </ol>
            <Button to="/contact" variant="outline" className="mt-8">
              Ask a plant expert
            </Button>
          </div>
        </div>
      </section>

      <section id="blog" className="scroll-mt-20 bg-white py-16 lg:py-24" aria-labelledby="guides-title">
        <div className="container-page">
          <SectionHeading
            title={<span id="guides-title">From the GreenVibe Blog</span>}
            subtitle="Our latest care guides, plant picks and seasonal tips."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
