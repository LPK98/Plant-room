import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ImageAsset } from '../data/images';
import ResponsiveImage from './ResponsiveImage';

interface PageHeaderProps {
  title: string;
  subtitle?: ReactNode;
  image: ImageAsset;
  crumb: string;
}

export default function PageHeader({ title, subtitle, image, crumb }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      {/* First thing on every secondary page, so it is the LCP candidate: load it eagerly. */}
      <ResponsiveImage image={image} sizes="100vw" priority alt="" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-deep/90 via-forest/70 to-forest/40" aria-hidden />
      <div className="container-page py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/70">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="size-3" aria-hidden />
          <span aria-current="page" className="text-white">
            {crumb}
          </span>
        </nav>
        <h1 className="mt-4 max-w-2xl text-4xl leading-tight font-semibold text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80">{subtitle}</p>}
      </div>
    </section>
  );
}
