import React, { useMemo, useState } from 'react';
import { useLanguage } from '../../lib/i18n';
import { play } from '../../lib/sound';
import { Chip, Meter, Model, type Game } from './kit';

/* 7. Byte ranges */
const JUMPS = [13, 5, 21];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
export const RangeGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [sent, setSent] = useState<number[]>(solved ? JUMPS : []);
  const [round, setRound] = useState(solved ? 3 : 0);
  const want = JUMPS[round];
  const send = (i: number) => {
    if (want === undefined) return;
    play('tick');
    setSent((s) => (s.includes(i) ? s : [...s, i]));
    if (i !== want) { say(t('That piece plays {a} to {b}. The listener asked for {c}.', { a: clock(i * 10), b: clock(i * 10 + 10), c: clock(want * 10 + 4) })); return; }
    setRound(round + 1);
    if (round === 2) win();
    else say(t('Playing. The next listener jumps to {n}.', { n: clock(JUMPS[round + 1] * 10 + 4) }));
  };
  return (
    <div className="g-range">
      <p className="ask">{want === undefined ? t('Everyone is listening.') : t('The listener jumps to {n}', { n: clock(want * 10 + 4) })}</p>
      <div className="track24" dir="ltr">
        {Array.from({ length: 24 }, (_, i) => (
          <button key={i} type="button" data-at={i % 3 ? undefined : clock(i * 10)} className={sent.includes(i) ? 'on' : ''} onClick={() => send(i)} aria-label={t('Piece from {a} to {b}', { a: clock(i * 10), b: clock(i * 10 + 10) })}>
            <i style={{ height: `${28 + ((i * 37) % 60)}%` }} />
          </button>
        ))}
      </div>
      <Meter label={t('Sent')} value={t('{n} of 24 pieces', { n: sent.length })} part={sent.length / 24} over={sent.length > 6} />
      <Model>In the real one a piece is 64 KB of a 183 MB file, and the answer takes 14 ms.</Model>
    </div>
  );
};

/* 8. An index */
const PILE = ['Nour', 'Mona', 'Tarek', 'Basma', 'Hany', 'Salma', 'Adam', 'Mona', 'Yara', 'Karim', 'Dina', 'Omar', 'Rana', 'Fady', 'Mona', 'Laila'];
export const IndexGame: Game = ({ solved, win, say }) => {
  const { t, lang } = useLanguage();
  const [sorted, setSorted] = useState(solved);
  const monas = PILE.map((n, i) => (n === 'Mona' ? i : -1)).filter((i) => i >= 0);
  const [open, setOpen] = useState<number[]>(solved ? monas : []);
  const order = useMemo(() => {
    const all = PILE.map((_, i) => i);
    return sorted ? all.sort((a, b) => t(PILE[a]).localeCompare(t(PILE[b]), lang)) : all;
  }, [sorted, t, lang]);
  const letter = (i: number) => t(PILE[i])[0];
  const letters = [...new Set(order.map(letter))];
  const show = (cards: number[]) => {
    const next = [...new Set([...open, ...cards])];
    setOpen(next);
    if (!monas.every((m) => next.includes(m))) {
      say(sorted ? t('Not here. The tabs tell you where to look.') : t('{n} cards turned. Where are the others?', { n: next.length }));
    } else if (sorted) win();
    else say(t('Found, after {n} of 16 cards. Now build an index and compare.', { n: next.length }));
  };
  return (
    <div className="g-index">
      {sorted && <div className="tabs" role="group" aria-label={t('Index')}>{letters.map((l) => <Chip key={l} on={false} onClick={() => show(order.filter((i) => letter(i) === l))}>{l}</Chip>)}</div>}
      <div className="cards">
        {order.map((i, n) => (
          <button key={i} type="button" className={`${open.includes(i) ? 'open' : ''} ${PILE[i] === 'Mona' ? 'hers' : ''}`} onClick={() => { play('tick'); show([i]); }} aria-label={open.includes(i) ? t(PILE[i]) : t('Card {n}, face down', { n: n + 1 })}>
            {open.includes(i) ? t(PILE[i]) : '?'}
          </button>
        ))}
      </div>
      <div className="desk-tools">
        <b>{t('{n} cards read', { n: open.length })}</b>
        {!sorted && <button type="button" className="btn" onClick={() => { setSorted(true); setOpen([]); play('page'); say(t('Sorted by name, with a tab for each letter. Find Mona now.')); }}>{t('Build an index')}</button>}
      </div>
    </div>
  );
};

/* 9. How long an answer may be shared */
export const ShareGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [keep, setKeep] = useState(solved ? 10 : 0);
  const counts = keep ? Math.ceil(60 / keep) : 1200;
  const set = () => {
    if (counts >= 10) say(t('{n} counts a minute. The database is still out of breath.', { n: counts }));
    else if (keep > 15) say(t('Someone just won, and the board does not show it for {n} seconds.', { n: keep }));
    else win();
  };
  return (
    <div className="g-share">
      <div className="class" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} className={keep && i ? '' : 'asks'} />)}</div>
      <label>{keep ? t('Share one result for {n} seconds', { n: keep }) : t('Count again for every student')}
        <input type="range" min={0} max={60} value={keep} onChange={(e) => setKeep(+e.target.value)} />
      </label>
      <Meter label={t('Counts a minute')} value={String(counts)} part={Math.sqrt(counts / 1200)} over={counts >= 10} limit={Math.sqrt(10 / 1200)} />
      <Meter label={t('Age of the ranking, at most')} value={t('{n} s', { n: keep })} part={keep / 60} over={keep > 15} limit={0.25} />
      <button type="button" className="btn" onClick={set}>{t('Open the board')}</button>
      <Model>SmartQ shares one result for ten seconds.</Model>
    </div>
  );
};

/* 10. Prepare once, move every frame */
const JOBS: [string, number, boolean][] = [
  ['Read the letter paths', 70, false], ['Move the ink', 1, true], ['Measure edges and directions', 52, false],
  ['Build the drawing', 92, false], ['Move the pen', 1, true], ['Lay out the page', 40, false],
];
export const FrameGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [every, setEvery] = useState<string[]>(JOBS.filter((j) => !solved || j[2]).map((j) => j[0]));
  const cost = JOBS.reduce((s, [n, ms]) => s + (every.includes(n) ? ms : 0), 0);
  const flip = (name: string) => {
    const next = every.includes(name) ? every.filter((x) => x !== name) : [...every, name];
    setEvery(next);
    const total = JOBS.reduce((s, [n, ms]) => s + (next.includes(n) ? ms : 0), 0);
    const still = JOBS.find((j) => j[2] && !next.includes(j[0]));
    if (still) say(t('Now something stands still that should move: {what}.', { what: t(still[0]) }));
    else if (total > 16) say(t('{n} ms for each frame. The hand still jumps.', { n: total }));
    else win();
  };
  return (
    <div className="g-frame">
      <ul>
        {JOBS.map(([name, ms]) => (
          <li key={name}>
            <span>{t(name)} <small>{t('{n} ms', { n: ms })}</small></span>
            <Chip on={every.includes(name)} onClick={() => flip(name)}>{t(every.includes(name) ? 'Every frame' : 'Once, before')}</Chip>
          </li>
        ))}
      </ul>
      <Meter label={t('Each frame')} value={t('{n} ms', { n: cost })} part={cost / 256} over={cost > 16} limit={16 / 256} />
      <Model>The totals follow the benchmark. The split between jobs is simplified.</Model>
    </div>
  );
};
