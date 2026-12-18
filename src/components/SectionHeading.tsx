import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2';
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  tone = 'dark',
  as: Tag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const light = tone === 'light';
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <Tag
        className={`text-[28px] leading-tight font-semibold sm:text-[34px] lg:text-[38px] ${light ? 'text-white' : 'text-forest'}`}
      >
        {title}
      </Tag>
      {subtitle && (
        <p className={`mx-auto mt-3 max-w-md text-sm leading-relaxed sm:text-[15px] ${light ? 'text-white/80' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
