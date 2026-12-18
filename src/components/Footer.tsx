import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { SocialIcon, socialLinks } from './SocialIcons';
import { contactInfo, footerColumns } from '../data/navigation';
import { images } from '../data/images';
import ResponsiveImage from './ResponsiveImage';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden text-white">
      {/* Portrait photo under object-cover: on narrow screens the tall footer makes it render ~740px wide. */}
      <ResponsiveImage
        image={images.footer}
        sizes="(min-width: 768px) 100vw, 740px"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-forest-deep/70" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-forest/20 to-forest-deep/60" aria-hidden />

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr] lg:gap-10 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
            Helping you create a greener, calmer space with hand-picked indoor plants, delivered with care and rooted in
            joy.
          </p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {socialLinks.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`GreenNest on ${s.name}`}
                  className="grid size-9 place-items-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-white hover:bg-white hover:text-forest"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-sans text-sm font-semibold tracking-wide text-white">{col.title}</h2>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-wide text-white">Contact</h2>
          <ul className="mt-5 space-y-3.5 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-white/50" />
              {contactInfo.address}
            </li>
            <li>
              <a href={`tel:${contactInfo.phone.replace(/[^+\d]/g, '')}`} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-white/50" />
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contactInfo.email}`} className="flex gap-3 hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-white/50" />
                {contactInfo.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-white/50" />
              {contactInfo.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {year} GreenNest. All Rights Reserved.</p>
          <p>Grown with care · Shipped plastic-free</p>
        </div>
      </div>
    </footer>
  );
}
