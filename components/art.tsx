import React, { useEffect, useMemo, useState } from 'react';

/** Small seeded generator, so every render draws the same lines. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

interface FocusLinesProps {
  /** Vanishing point, in percent of the panel. */
  cx?: number;
  cy?: number;
  /** Clear radius around the vanishing point. */
  inner?: number;
  count?: number;
  weight?: number;
  seed?: number;
  className?: string;
  /** Far down the page: ruled in the browser, so the page itself arrives sooner. */
  later?: boolean;
}

/** Hand-ruled manga focus lines: tapered wedges aimed at one point. */
export const FocusLines: React.FC<FocusLinesProps> = ({
  cx = 50, cy = 50, inner = 34, count = 90, weight = 1, seed = 7, className = '', later = false,
}) => {
  const [ready, setReady] = useState(!later);
  useEffect(() => setReady(true), []);
  const d = useMemo(() => {
    if (!ready) return '';
    const rnd = seeded(seed);
    let path = '';
    for (let i = 0; i < count; i++) {
      const angle = ((i + rnd() * 0.9) / count) * Math.PI * 2;
      const half = (0.003 + rnd() * 0.013) * weight;
      const start = inner * (0.85 + rnd() * 0.7);
      const point = (a: number, r: number) =>
        `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
      path += `M${point(angle, start)}L${point(angle - half, 170)}L${point(angle + half, 170)}Z`;
    }
    return path;
  }, [cx, cy, inner, count, weight, seed, ready]);

  return (
    <svg className={`lines ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
};

interface BubbleProps {
  kind?: 'speech' | 'shout' | 'thought';
  /** Direction of the tail in degrees: 0 is right, 90 is down. */
  tail?: number;
  reach?: number;
  className?: string;
  children: React.ReactNode;
}

/** Speech bubble whose outline and tail are a single inked path. */
export const Bubble: React.FC<BubbleProps> = ({
  kind = 'speech', tail, reach = 74, className = '', children,
}) => {
  const d = useMemo(() => {
    const rnd = seeded(31);
    const points: string[] = [];
    const steps = kind === 'shout' ? 44 : 120;
    const tailAngle = tail === undefined ? null : (tail * Math.PI) / 180;
    let tailDrawn = false;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      if (tailAngle !== null && kind !== 'thought') {
        const gap = Math.abs(Math.atan2(Math.sin(a - tailAngle), Math.cos(a - tailAngle)));
        if (gap < 0.16) {
          if (!tailDrawn) {
            points.push(`${50 + Math.cos(tailAngle + 0.1) * reach} ${50 + Math.sin(tailAngle + 0.1) * reach}`);
            tailDrawn = true;
          }
          continue;
        }
      }
      let r = 1;
      if (kind === 'shout') r = i % 2 ? 0.88 : 1.02 + rnd() * 0.1;
      // Superellipse: roomier for text than a true oval.
      const n = kind === 'shout' ? 0.85 : 0.74;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const x = 50 + Math.sign(c) * Math.abs(c) ** n * 50 * r;
      const y = 50 + Math.sign(s) * Math.abs(s) ** n * 50 * r;
      points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return `M${points.join('L')}Z`;
  }, [kind, tail, reach]);

  return (
    <div className={`bubble ${kind} ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={d} vectorEffect="non-scaling-stroke" />
      </svg>
      {kind === 'thought' && <><i className="puff a" /><i className="puff b" /></>}
      <div>{children}</div>
    </div>
  );
};

interface PanelProps {
  /** Slant class from manga.css: `cr` cuts the right edge, `cl` the left. */
  cut?: string;
  className?: string;
  children?: React.ReactNode;
  /** Drawn over the frame, so bubbles and sound effects can break out of it. */
  over?: React.ReactNode;
}

export const Panel: React.FC<PanelProps> = ({ cut = '', className = '', children, over }) => (
  <div className={`cell ${cut} ${className}`}>
    <div className="frame"><div className="art">{children}</div></div>
    {over}
  </div>
);

/** Arabic sound effect. Decorative, so hidden from screen readers. */
export const Sfx: React.FC<{ children: string; className?: string }> = ({ children, className = '' }) => (
  <span className={`sfx ${className}`} lang="ar" dir="rtl" aria-hidden="true">{children}</span>
);
