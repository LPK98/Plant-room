import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'outline' | 'light' | 'outline-light';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-forest text-white hover:bg-moss shadow-[0_6px_16px_-8px_rgb(23_61_45/0.6)]',
  outline: 'border border-forest/70 text-forest bg-white hover:bg-forest hover:text-white',
  light: 'bg-white text-forest hover:bg-mint',
  'outline-light': 'border border-white/70 text-white hover:bg-white hover:text-forest',
};

const sizes: Record<Size, string> = {
  sm: 'h-8 px-4 text-xs',
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-7 text-[15px]',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  pill?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = CommonProps & { to: string; onClick?: () => void; 'aria-label'?: string };
type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  pill = false,
  className = '',
}: Partial<CommonProps>) {
  return [base, variants[variant], sizes[size], pill ? 'rounded-full' : 'rounded-md', className].join(' ');
}

export default function Button(props: ButtonProps) {
  const { variant, size, pill, className, children } = props;
  const classes = buttonClasses({ variant, size, pill, className });

  if (props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} aria-label={props['aria-label']} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, pill: _p, className: _c, children: _ch, type = 'button', ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
