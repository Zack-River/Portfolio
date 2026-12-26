import { useEffect, type RefObject } from 'react';

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The address that arrived already drawn. What the visitor can see there is left alone. */
export const firstPage = { path: '' };

/** Everything that gets drawn when it scrolls into view. Styles are in motion.css. */
const DRAWN = '.page h2, .last h2, .head h1, .cell, .bubble, .shot, .tile, .do li, .road li, .steps li, .trial';

/**
 * Marks elements data-ink="wait", then "go" when seen, then removes the mark.
 * Content is only ever hidden by this function, so it stays visible if scripts fail
 * or if the visitor prefers reduced motion.
 * With `keepSeen`, whatever is on screen already stays as it is.
 */
export function drawOnView(root: ParentNode, keepSeen = false): () => void {
  if (prefersStill() || !('IntersectionObserver' in window)) return () => {};
  const timers: number[] = [];
  const observer = new IntersectionObserver((entries) => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      observer.unobserve(el);
      el.style.setProperty('--wait', `${Math.min(order++, 5) * 90}ms`);
      el.dataset.ink = 'go';
      timers.push(window.setTimeout(() => delete el.dataset.ink, 3600));
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });

  const marked = [...root.querySelectorAll<HTMLElement>(DRAWN)].filter((el) => !el.closest('.cover') && !(keepSeen && el.getBoundingClientRect().top < innerHeight));
  marked.forEach((el) => {
    el.dataset.ink = 'wait';
    observer.observe(el);
  });
  return () => {
    observer.disconnect();
    timers.forEach(clearTimeout);
    marked.forEach((el) => delete el.dataset.ink);
  };
}

/** Calls back with 0 to 1 as an element travels through the screen. */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number, el: HTMLElement) => void,
  /** Screen height fractions where progress starts and ends. */
  start = 0,
  end = 1,
) {
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const from = innerHeight * start;
      const to = innerHeight * end - box.height;
      onProgress(Math.max(0, Math.min(1, (from - box.top) / (from - to || 1))), el);
    };
    const request = () => { frame ||= requestAnimationFrame(measure); };
    measure();
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
    };
  }, [ref, onProgress, start, end]);
}
