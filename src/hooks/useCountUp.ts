import { useEffect, useRef } from 'react';

export const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export interface CountUpOptions {
  /** Animation length in ms. */
  duration?: number;
  /** Wait this long (ms) after `start` becomes true before counting. */
  delay?: number;
  /** Fraction digits to display (0 for integers, 1 for a rating like 4.9). */
  decimals?: number;
  /** Text appended to the number, e.g. "+" or "★". */
  suffix?: string;
  /** The animation runs once, the first time this becomes true. */
  start: boolean;
}

export function formatCount(value: number, decimals = 0, suffix = '') {
  return (
    value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix
  );
}

/**
 * Counts from 0 to `target` with requestAnimationFrame and easeOutQuart.
 *
 * Frames are written straight into the element's text node through the
 * returned ref, so the animation causes no React re-renders at all.
 * Render `formatCount(0, decimals, suffix)` as the element's initial text.
 */
export function useCountUp<T extends HTMLElement>(
  target: number,
  { duration = 2000, delay = 0, decimals = 0, suffix = '', start }: CountUpOptions,
) {
  const ref = useRef<T>(null);
  const finished = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!start || !el || finished.current) return;

    // Update React's own text node so later re-renders stay in sync with the DOM.
    const write = (value: number) => {
      const text = formatCount(value, decimals, suffix);
      const node = el.firstChild;
      if (node && node.nodeType === Node.TEXT_NODE) node.nodeValue = text;
      else el.textContent = text;
    };

    const finish = () => {
      write(target);
      finished.current = true;
    };

    if (duration <= 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    const factor = 10 ** decimals;
    let frame = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      startTime ??= now + delay;
      const elapsed = now - startTime;
      if (elapsed >= 0) {
        const progress = Math.min(1, elapsed / duration);
        if (progress >= 1) {
          finish();
          return;
        }
        // Floor so the display never rounds up past the target early.
        write(Math.floor(target * easeOutQuart(progress) * factor) / factor);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target, duration, delay, decimals, suffix]);

  return ref;
}
