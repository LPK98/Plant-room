import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, ChevronDown, Clock, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { images } from '../data/images';
import { contactInfo } from '../data/navigation';

const faqs = [
  {
    q: 'How much does delivery cost?',
    a: 'Delivery is free on orders over $50. Smaller orders ship for a flat $6.95, and most arrive within 2–4 working days.',
  },
  {
    q: 'What if my plant arrives damaged?',
    a: 'Send us a photo within 7 days of delivery and we will replace it or refund you, no questions asked.',
  },
  {
    q: 'Can I return a plant?',
    a: 'Yes. You can return any healthy plant within 30 days. Just get in touch and we will arrange a pickup.',
  },
  {
    q: 'Do you offer plant care support?',
    a: 'Absolutely. Our plant experts are available 24/7 by email and chat to help diagnose and fix any problem.',
  },
];

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = 'Please tell us your name.';
  if (!EMAIL_PATTERN.test(f.email.trim())) errors.email = 'Please enter a valid email address.';
  if (f.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
  return errors;
}

const inputClass =
  'mt-1.5 w-full rounded-lg border bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-moss focus:ring-2 focus:ring-mint';

export default function Contact() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', subject: 'General question', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  // Simulated request until the backend exists; cleared if the page unmounts first.
  useEffect(() => {
    if (status !== 'sending') return;
    const t = window.setTimeout(() => setStatus('sent'), 800);
    return () => window.clearTimeout(t);
  }, [status]);

  const set = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
  };

  const info = [
    { icon: MapPin, label: 'Visit us', value: contactInfo.address },
    { icon: Phone, label: 'Call us', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^+\d]/g, '')}` },
    { icon: Mail, label: 'Email us', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: Clock, label: 'Opening hours', value: contactInfo.hours },
  ];

  return (
    <>
      <PageHeader
        crumb="Contact"
        title="We’d Love to Hear From You"
        subtitle="Questions about an order, a plant that needs help, or a big project? Our team replies within one working day."
        image={images.contact}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold">Get in touch</h2>
            <p className="mt-3 text-[15px] text-muted">Reach out however suits you best.</p>
            <ul className="mt-8 space-y-4">
              {info.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4 rounded-xl bg-cream p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-forest shadow-soft">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-xs text-muted">{label}</span>
                    {href ? (
                      <a href={href} className="font-medium text-forest hover:underline">
                        {value}
                      </a>
                    ) : (
                      <span className="font-medium text-forest">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-line/70 sm:p-8">
            {status === 'sent' ? (
              <div role="status" className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="size-12 text-moss" />
                <h2 className="mt-4 text-2xl font-semibold">Message sent!</h2>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Thanks, {fields.name.trim().split(' ')[0]}. We’ll reply to {fields.email.trim()} within one working day.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setFields({ name: '', email: '', subject: 'General question', message: '' });
                    setStatus('idle');
                  }}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" error={errors.name} id="name">
                  <input
                    id="name"
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => set('name')(e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`${inputClass} h-11 ${errors.name ? 'border-red-400' : 'border-line'}`}
                  />
                </Field>
                <Field label="Email" error={errors.email} id="email">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={fields.email}
                    onChange={(e) => set('email')(e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`${inputClass} h-11 ${errors.email ? 'border-red-400' : 'border-line'}`}
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Subject" id="subject">
                    <select
                      id="subject"
                      value={fields.subject}
                      onChange={(e) => set('subject')(e.target.value)}
                      className={`${inputClass} h-11 border-line`}
                    >
                      <option>General question</option>
                      <option>Order &amp; delivery</option>
                      <option>Plant care help</option>
                      <option>Business &amp; events</option>
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Message" error={errors.message} id="message">
                    <textarea
                      id="message"
                      rows={5}
                      value={fields.message}
                      onChange={(e) => set('message')(e.target.value)}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`${inputClass} resize-y py-3 ${errors.message ? 'border-red-400' : 'border-line'}`}
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" disabled={status === 'sending'} className="w-full sm:w-auto">
                    {status === 'sending' && <Loader2 className="size-4 animate-spin" />}
                    Send message
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 bg-mint/60 py-16 lg:py-24" aria-labelledby="faq-title">
        <div className="container-page max-w-3xl">
          <h2 id="faq-title" className="text-center text-3xl font-semibold sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="group rounded-xl bg-white px-5 shadow-soft open:pb-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-lg font-semibold text-forest [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-[15px] leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
