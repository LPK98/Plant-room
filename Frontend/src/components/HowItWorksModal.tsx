import { useState } from 'react';
import { ArrowLeft, ArrowRight, PackageCheck, Search, Sprout, X } from 'lucide-react';
import Button from './Button';
import { useOverlay } from '../hooks/useOverlay';
import { images } from '../data/images';
import ResponsiveImage from './ResponsiveImage';

const steps = [
  {
    icon: Search,
    title: 'Pick your plant',
    text: 'Filter by light, care level or size. Every plant page tells you exactly where it will be happiest.',
    image: images.products.pothos,
  },
  {
    icon: PackageCheck,
    title: 'We pack it with care',
    text: 'Plants are grown by local greenhouses, then wrapped in compostable packaging and shipped within 48 hours.',
    image: images.aboutShop,
  },
  {
    icon: Sprout,
    title: 'Watch it thrive',
    text: 'A care card comes in every box, and our plant experts are available 24/7 if you ever need a hand.',
    image: images.aboutSeedlings,
  },
];

export default function HowItWorksModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  useOverlay(open, onClose);
  if (!open) return null;

  const current = steps[step];
  const Icon = current.icon;
  const last = step === steps.length - 1;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="how-title">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-forest-deep/70 backdrop-blur-sm"
      />
      <div className="relative grid w-full max-w-3xl animate-fade-in overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">
        <ResponsiveImage
          image={current.image}
          sizes="(min-width: 768px) 384px, 100vw"
          loading="eager"
          alt=""
          className="h-52 w-full object-cover md:h-full"
        />
        <div className="flex flex-col p-7 sm:p-9">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 text-forest hover:bg-cream"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
          <p className="text-xs font-semibold tracking-[0.18em] text-moss uppercase">How GreenNest works</p>
          <div className="mt-6 grid size-12 place-items-center rounded-full bg-mint text-forest">
            <Icon className="size-5" />
          </div>
          <h2 id="how-title" className="mt-4 text-2xl font-semibold">
            {step + 1}. {current.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{current.text}</p>

          <div className="mt-8 flex items-center gap-2" aria-hidden>
            {steps.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${i === step ? 'w-8 bg-forest' : 'w-3 bg-line'}`}
              />
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 pt-8">
            <Button variant="outline" size="sm" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
              <ArrowLeft className="size-3.5" /> Back
            </Button>
            {last ? (
              <Button to="/shop" size="sm" onClick={onClose}>
                Start shopping <ArrowRight className="size-3.5" />
              </Button>
            ) : (
              <Button size="sm" onClick={() => setStep((s) => s + 1)}>
                Next <ArrowRight className="size-3.5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
