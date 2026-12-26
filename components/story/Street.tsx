import React from 'react';
import { ACTS, STOPS } from '../../data/story';
import { useLanguage } from '../../lib/i18n';
import { useDone } from '../../lib/progress';
import { SCENES } from './scenes';

const WIDE = 1200;
const ROW = 390;
const GROUND = 350;

/** The top of each building, drawn from its left wall (0) to its right wall (w), with y going up from the wall. */
const ROOFS: Record<string, (w: number) => React.ReactNode> = {
  'ahmed-hakim': (w) => <><path d={`M-6 0L${w / 2} -56L${w + 6} 0z`} /><circle className="dark" cx={w / 2} cy="-22" r="9" /></>,
  'dr-sara-ragab': (w) => <><path d={`M-4 0V-16H${w + 4}V0z`} /><path className="dark" d={`M${w / 2 - 16} -16v-34h32v34z`} /><circle className="spot" cx={w / 2} cy="-32" r="8" /></>,
  'hotel-pro': (w) => <><path d={`M-4 0V-18H${w + 4}V0z`} /><path className="bare" d={`M${w - 26} -18v-62`} /><path className="spot" d={`M${w - 26} -80l-44 14 44 14z`} /></>,
  'khaled-nasser': (w) => <path className="dark" d={`M-4 0L16 -34H${w - 16}L${w + 4} 0z`} />,
  'luxe-dental': (w) => <><path d={`M0 0Q${w / 2} -46 ${w} 0z`} /><path className="bare" d={`M${w / 2} -12v-22M${w / 2 - 11} -23h22`} /></>,
  'mostafa-nawareg': (w) => <><path d={`M-6 0L${w / 2} -64L${w + 6} 0z`} /><path className="dark" d={`M${w - 44} -32v-34h20v52z`} /></>,
  streamflow: (w) => <><path d={`M0 0v-14h${w}v14z`} /><path className="bare" d={`M${w / 2 - 22} -14L${w / 2} -92L${w / 2 + 22} -14M${w / 2 - 14} -42h28M${w / 2 - 30} -84a30 30 0 0 1 0 -26M${w / 2 + 30} -84a30 30 0 0 0 0 -26`} /><circle className="spot" cx={w / 2} cy="-97" r="8" /></>,
  ding: (w) => <><path className="dark" d={`M-4 0V-14H${w + 4}V0z`} /><path d={`M${w / 2 - 34} -14v-44h68v44z`} /><path className="spot" d={`M${w / 2 - 20} -46h40v20h-40z`} /></>,
  smartq: (w) => <><path d={`M-6 0L${w / 2} -52L${w + 6} 0z`} /><circle cx={w / 2} cy="-20" r="14" /><path className="bare" d={`M${w / 2} -20v-8M${w / 2} -20h6`} /></>,
  abjad: (w) => <path d={`M0 0v-20q${w / 6} -34 ${w / 3} 0q${w / 6} -34 ${w / 3} 0q${w / 6} -34 ${w / 3} 0v20z`} />,
  omnipos: (w) => <path className="dark" d={`M-4 0V-16H${w + 4}V0z`} />,
  karbala: (w) => <><path d={`M${w / 2 - 76} 0Q${w / 2 - 84} -62 ${w / 2} -92Q${w / 2 + 84} -62 ${w / 2 + 76} 0z`} /><path className="bare" d={`M${w / 2} -92v-20`} /><circle className="spot" cx={w / 2} cy="-116" r="7" /></>,
  'beeplayer-qa': (w) => <><path d={`M-4 0V-14H${w + 4}V0z`} /><path className="bare" d={`M${w / 2 - 30} -58l30 44l30 -44`} /><path className="dark" d={`M34 -14v-30h22v30z`} /></>,
};
const HEIGHTS = [214, 236, 262, 206, 226, 212];

/** One place of the story. In pencil until its problem is solved. */
const House: React.FC<{ id: string; x: number; w: number; n: number; state: string }> = ({ id, x, w, n, state }) => {
  const h = HEIGHTS[n % HEIGHTS.length];
  const sign = Math.min(w - 34, 210);
  const high = sign * 0.62;
  const door = w / 2 - 19;
  return (
    <g className={`house ${n % 3 === 1 ? 'heavy' : ''} ${state}`} transform={`translate(${x} ${GROUND - h})`}>
      <g>{ROOFS[id](w)}</g>
      <path className="wall" d={`M0 0h${w}v${h}H0z`} />
      <path className="board" d={`M${(w - sign) / 2 - 5} 16h${sign + 10}v${high + 10}h${-sign - 10}z`} />
      <svg x={(w - sign) / 2} y="21" width={sign} height={high} viewBox="0 0 200 160">{SCENES[id]}</svg>
      <path className="light" d={`M${door} ${h}v-58h38v58z`} />
      <path className="light" d={`M18 ${h - 56}h${door - 34}v30H18zM${w - 18} ${h - 56}h${34 - door}v30h${door - 34}z`} />
    </g>
  );
};

/**
 * The street the visitor inks: one place for each solved problem, one row for each act.
 * With `act` it shows that row only, and `next` means the row of the next unsolved place. `fresh` is the place that was just finished.
 */
const Street: React.FC<{ fresh?: string; act?: number | 'next' }> = ({ fresh, act }) => {
  const { t, lang } = useLanguage();
  const done = useDone();
  const count = STOPS.filter((s) => done.includes(s.id)).length;
  const night = count === STOPS.length;
  const row = act === 'next' ? (STOPS.find((s) => !done.includes(s.id)) ?? STOPS[0]).act : act;
  const rows = row === undefined ? ACTS.map((_, i) => i) : [row];
  return (
    <svg className={`street ${night ? 'night-on' : ''}`} viewBox={`0 0 ${WIDE} ${rows.length * ROW}`} role="img" aria-label={t('A street with thirteen places, {n} of {all} inked', { n: count, all: STOPS.length })}>
      {rows.map((a, r) => {
        const places = STOPS.filter((s) => s.act === a);
        const step = (WIDE - 40) / places.length;
        const w = Math.min(step - 22, 300);
        return (
          <g key={a} transform={`translate(0 ${r * ROW})`}>
            <path className="sky" d={`M0 0h${WIDE}v${ROW}H0z`} />
            {night && r === 0 && <circle className="spot" cx={lang === 'ar' ? WIDE - 695 : 695} cy="56" r="28" />}
            <path className="road" d={`M0 ${GROUND}h${WIDE}M0 ${GROUND + 24}h${WIDE}`} />
            {step - w > 60 && places.slice(1).map((s, i) => <g key={s.id} className="lamp" transform={`translate(${20 + (i + 1) * step} ${GROUND})`}><path className="bare" d="M0 0v-136M-14 0h28" /><path className="spot" d="M-12 -162h24l10 28h-44z" /></g>)}
            {places.map((s, i) => {
              const from = 20 + i * step + (step - w) / 2;
              return <House key={s.id} id={s.id} n={i + a} w={w} x={lang === 'ar' ? WIDE - from - w : from} state={`${done.includes(s.id) ? 'inked' : 'pencil'} ${fresh === s.id ? 'fresh' : ''}`} />;
            })}
          </g>
        );
      })}
    </svg>
  );
};
export default Street;
