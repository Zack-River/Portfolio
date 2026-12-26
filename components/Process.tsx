import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { prefersStill, useScrollProgress } from '../lib/motion';
import { Sfx } from './art';
import { HouseDrawing } from './HouseDrawing';

const PASSES = [
  { file: 'pencil', name: 'Pencil', title: 'Understand the question', text: 'Requirements, use cases and the things that must never break. Cheap to change here, expensive later.' },
  { file: 'lines', name: 'Lines', title: 'Draw the structure', text: 'The data model, the boundaries, and one owner for each kind of truth.' },
  { file: 'blacks', name: 'Blacks', title: 'Build the weight', text: 'APIs, access rules, background jobs and the interface people actually touch.' },
  { file: 'tone', name: 'Tone', title: 'Test, measure, refine', text: 'Benchmarks, load tests and an honest list of what is still open.' },
] as const;

/** Scrolling draws one picture in four passes, next to the four stages of a project. */
const Process: React.FC = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const draw = useCallback((p: number, el: HTMLElement) => {
    const at = prefersStill() ? PASSES.length : p * (PASSES.length + 0.15);
    PASSES.forEach((_, i) => {
      // Each pass finishes a little before its text leaves, so the result can be seen.
      const t = Math.max(0, Math.min(1, (at - i) / 0.8));
      el.style.setProperty(`--p${i}`, `${(t * 130).toFixed(1)}%`);
    });
    const current = Math.min(PASSES.length - 1, Math.floor(at));
    if (el.dataset.at !== String(current)) {
      el.dataset.at = String(current);
      el.querySelectorAll('.pass').forEach((x, i) => x.classList.toggle('current', i === current));
    }
    el.classList.toggle('finished', at >= PASSES.length - 0.2);
  }, []);
  // Four drawings, far down the page: added once the page is awake
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useScrollProgress(ref, draw, 0.45, 0.75);

  return (
    <section className="page process" id="process">
      <h2>{t('How I work')}</h2>
      <div className="passes" ref={ref}>
        <div className="easel">
          <div className="sheet" role="img" aria-label={t('A corner shop drawn in four passes: pencil, lines, blacks and tone')}>
            {ready && PASSES.map((p, i) => (
              <HouseDrawing key={p.file} pass={p.file} style={{ '--p': `var(--p${i}, 0%)` } as React.CSSProperties} />
            ))}
          </div>
          <Sfx>تمام!</Sfx>
        </div>
        <ol>
          {PASSES.map((p) => (
            <li key={p.file} className="pass">
              <span>{t(p.name)}</span>
              <h3>{t(p.title)}</h3>
              <p>{t(p.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
