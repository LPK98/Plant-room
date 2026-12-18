import { Link } from 'react-router-dom';

export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <path d="M16 25V14" stroke="var(--logo-leaf, #fff)" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 15c0-4.5 3-7.5 8-7.5 0 4.6-3.2 7.5-8 7.5Z" fill="var(--logo-leaf, #fff)" />
      <path d="M16 18c0-3.8-2.6-6.5-7-6.5 0 3.9 2.8 6.5 7 6.5Z" fill="var(--logo-leaf, #fff)" opacity=".75" />
    </svg>
  );
}

interface LogoProps {
  tone?: 'dark' | 'light';
  className?: string;
  onClick?: () => void;
}

export default function Logo({ tone = 'dark', className = '', onClick }: LogoProps) {
  const light = tone === 'light';
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="GreenNest home"
      className={`inline-flex items-center gap-2 ${light ? 'text-white [--logo-leaf:#173D2D]' : 'text-forest'} ${className}`}
    >
      <LogoMark className="size-8" />
      <span className="font-sans text-[22px] font-bold tracking-tight">GreenNest</span>
    </Link>
  );
}
