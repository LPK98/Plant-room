import { formatCount, useCountUp, type CountUpOptions } from '../hooks/useCountUp';

interface AnimatedCounterProps extends CountUpOptions {
  value: number;
}

/**
 * A number that counts up from zero once `start` is true. Screen readers get the
 * final value straight away instead of every intermediate frame.
 */
export default function AnimatedCounter({ value, decimals = 0, suffix = '', ...options }: AnimatedCounterProps) {
  const ref = useCountUp<HTMLSpanElement>(value, { decimals, suffix, ...options });

  return (
    <>
      <span ref={ref} aria-hidden>
        {formatCount(0, decimals, suffix)}
      </span>
      <span className="sr-only">{formatCount(value, decimals, suffix)}</span>
    </>
  );
}
