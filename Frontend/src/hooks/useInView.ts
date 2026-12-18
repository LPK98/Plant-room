import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  /** Fraction of the element that must be visible (0–1). */
  threshold?: number;
  rootMargin?: string;
  /** Stop observing after the first time the element becomes visible. */
  once?: boolean;
}

/**
 * Reports whether an element is in the viewport via IntersectionObserver.
 * With `once` (the default) it latches to `true` and disconnects, so scrolling
 * away and back never resets it.
 */
export function useInView<T extends Element>({ threshold = 0.3, rootMargin = '0px', once = true }: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Very old browsers: show the final state rather than never triggering.
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView] as const;
}
