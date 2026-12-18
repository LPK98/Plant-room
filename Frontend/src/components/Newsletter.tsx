import { useEffect, useId, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { images } from '../data/images';
import ResponsiveImage from './ResponsiveImage';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = 'idle' | 'submitting' | 'success';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const errorId = useId();

  // Simulated request until the backend exists; cleared if the section unmounts first.
  useEffect(() => {
    if (status !== 'submitting') return;
    const t = window.setTimeout(() => setStatus('success'), 700);
    return () => window.clearTimeout(t);
  }, [status]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return setError('Please enter your email address.');
    if (!EMAIL_PATTERN.test(value)) return setError('That doesn’t look like a valid email. Try name@example.com.');

    setError('');
    setStatus('submitting');
  };

  return (
    <section className="relative isolate overflow-hidden py-24 lg:py-32" aria-labelledby="newsletter-title">
      <ResponsiveImage
        image={images.newsletter}
        sizes="(min-width: 768px) 100vw, 640px"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover object-[center_40%]"
      />
      <div className="absolute inset-0 -z-10 bg-forest/55" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-radial from-forest-deep/50 to-transparent to-70%" aria-hidden />

      <div className="container-page text-center">
        <h2 id="newsletter-title" className="text-[30px] leading-tight font-semibold text-white sm:text-4xl lg:text-[42px]">
          Get the Green in Your Inbox
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/80 sm:text-[15px]">
          Subscribe for plant care tips, exclusive offers, and fresh finds.
        </p>

        {status === 'success' ? (
          <div
            role="status"
            className="mx-auto mt-8 flex max-w-md animate-fade-in items-center justify-center gap-3 rounded-xl bg-white/95 px-5 py-4 text-left shadow-glass"
          >
            <CheckCircle2 className="size-6 shrink-0 text-moss" />
            <p className="text-sm text-ink">
              <strong className="block font-serif text-base text-forest">You’re on the list!</strong>
              Look out for a welcome email at <span className="font-medium">{email.trim()}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 max-w-md">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-0">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email…"
                aria-invalid={!!error}
                aria-describedby={error ? errorId : undefined}
                className={`h-12 w-full rounded-md bg-white sm:flex-1 px-4 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-mint sm:rounded-r-none ${
                  error ? 'ring-2 ring-red-300' : ''
                }`}
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="flex h-12 items-center justify-center gap-2 rounded-md bg-forest px-7 text-sm font-medium text-white transition-colors hover:bg-moss disabled:opacity-80 sm:rounded-l-none"
              >
                {status === 'submitting' && <Loader2 className="size-4 animate-spin" />}
                Subscribe
              </button>
            </div>
            {error && (
              <p id={errorId} role="alert" className="mt-2.5 text-left text-sm text-red-100">
                {error}
              </p>
            )}
            <p className="mt-3 text-xs text-white/60">No spam, ever. Unsubscribe in one click.</p>
          </form>
        )}
      </div>
    </section>
  );
}
