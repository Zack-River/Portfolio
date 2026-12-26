import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../../lib/i18n';
import { prefersStill } from '../../lib/motion';
import { play } from '../../lib/sound';
import { Chip, Model, type Game } from './kit';

/* 11. One unit, or none of it */
const STEPS = ['Save the invoice', 'Take the items off the stock', 'Record the payment', 'Print the receipt'];
export const PowerGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [tied, setTied] = useState<boolean[]>(solved ? [true, true, true, false] : [false, false, false, false]);
  const [cut, setCut] = useState(solved);
  const last = tied.lastIndexOf(true);
  /** What is on the disk if the power fails right after step k. */
  const saved = (k: number) => STEPS.map((_, i) => (tied[i] ? k >= last : k >= i));
  const agrees = (s: boolean[]) => s[0] === s[1] && s[1] === s[2];
  const runs = STEPS.map((_, k) => saved(k));
  const [dark, setDark] = useState(false);
  const lights = useRef(0);
  useEffect(() => () => clearTimeout(lights.current), []);
  // The whole page loses its light for a moment, then shows what was saved
  const pull = () => {
    if (prefersStill()) { test(); return; }
    play('stop');
    setDark(true);
    lights.current = window.setTimeout(() => { setDark(false); test(); }, 1500);
  };
  const test = () => {
    setCut(true);
    if (!runs.every(agrees)) { play('stop'); say(t('Some of these sales are half saved. The drawer and the shelves disagree.')); }
    else if (tied[3]) { play('stop'); say(t('Everything agrees, until the printer jams. Then a paid sale is undone. Does paper belong in the knot?')); }
    else win();
  };
  return (
    <div className="g-power">
      <ol>
        {STEPS.map((s, i) => (
          <li key={s} className={tied[i] ? 'tied' : ''}>
            <span>{t(s)}</span>
            <Chip on={tied[i]} onClick={() => { setTied(tied.map((x, k) => (k === i ? !x : x))); setCut(false); }}>{t(tied[i] ? 'Tied together' : 'On its own')}</Chip>
          </li>
        ))}
      </ol>
      <button type="button" className="btn" disabled={dark} onClick={pull}>{t('Cut the power')}</button>
      {dark && createPortal(<div className="blackout" role="status"><svg viewBox="0 0 260 100" aria-hidden="true"><path d="M10 50a50 38 0 0 1 100 0a50 38 0 0 1 -100 0zM150 50a50 38 0 0 1 100 0a50 38 0 0 1 -100 0z" /><circle cx="70" cy="54" r="15" /><circle cx="190" cy="54" r="15" /></svg><p>{t('Nobody move.')}</p></div>, document.querySelector('.mg')!)}
      {cut && (
        <table>
          <thead><tr><th>{t('Lights out after')}</th><th>{t('Invoice')}</th><th>{t('Stock')}</th><th>{t('Payment')}</th><th>{t('Result')}</th></tr></thead>
          <tbody>
            {runs.map((s, k) => (
              <tr key={k} className={agrees(s) ? '' : 'bad'}>
                <td>{t('step {n}', { n: k + 1 })}</td>
                {s.slice(0, 3).map((x, i) => <td key={i}>{t(x ? 'saved' : 'no')}</td>)}
                <td>{t(!agrees(s) ? 'half a sale' : s[0] ? 'a full sale' : 'no sale, no loss')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

/* 12. Who may read what */
const COLUMNS: [string, string, boolean][] = [
  ['The question', 'What is asked tonight', true],
  ['The options', 'The four answers to choose from', true],
  ['Which one is right', 'The mark beside the correct option', false],
  ['Other people’s answers', 'What everyone else has sent', false],
];
export const GuardGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState<boolean[]>(solved ? COLUMNS.map((c) => c[2]) : [true, true, true, true]);
  const visit = () => {
    if (open[2]) { play('stop'); say(t('The visitor asked the database, read every right answer, and scored full marks in a second.')); }
    else if (open[3]) { play('stop'); say(t('The visitor copied the leader, answer by answer.')); }
    else if (!open[0] || !open[1]) say(t('Nobody can cheat, and nobody can play. The quiz is empty.'));
    else win();
  };
  return (
    <div className="g-guard">
      <ul>
        {COLUMNS.map(([name, what], i) => (
          <li key={name} className={open[i] ? 'open' : ''}>
            <span><b>{t(name)}</b>{t(what)}</span>
            <Chip on={open[i]} onClick={() => setOpen(open.map((x, k) => (k === i ? !x : x)))}>{t(open[i] ? 'Visitors may read' : 'Locked')}</Chip>
          </li>
        ))}
      </ul>
      <button type="button" className="btn" onClick={visit}>{t('Send the curious visitor')}</button>
    </div>
  );
};

/* 13. Three bugs */
const NOTES = ['Right moves one tile to the right.', 'Back returns to the tile you opened.', 'OK pauses a film, and OK plays it again.'];
const NAMES = ['Harbour', 'Night bus', 'Old map', 'The well', 'Paper moon', 'Signal', 'Two keys', 'Winter'];
type Key = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back';
const KEYS: Record<string, Key> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'ok', ' ': 'ok', Backspace: 'back', Escape: 'back' };
export const BugGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [at, setAt] = useState(0);
  const [film, setFilm] = useState(false);
  /** The note that was just broken, if any. */
  const [odd, setOdd] = useState(-1);
  const [found, setFound] = useState<number[]>(solved ? [0, 1, 2] : []);
  const press = (key: Key) => {
    play('tick');
    let wrong = -1;
    if (film) {
      if (key === 'ok') wrong = 2;
      if (key === 'back') { setFilm(false); if (at !== 0) wrong = 1; setAt(0); }
    } else {
      const col = at % 4;
      if (key === 'right' && col < 3) { if (at === 1) { wrong = 0; setAt(3); } else setAt(at + 1); }
      if (key === 'left' && col > 0) setAt(at - 1);
      if (key === 'down' && at < 4) setAt(at + 4);
      if (key === 'up' && at > 3) setAt(at - 4);
      if (key === 'ok') setFilm(true);
    }
    setOdd(wrong);
  };
  const report = () => {
    if (odd < 0) { say(t('That did what the note says. Keep looking.')); return; }
    if (found.includes(odd)) { say(t('Already in the report.')); return; }
    const next = [...found, odd];
    setFound(next);
    if (next.length === 3) win();
    else say(t('Written down. {n} of 3 found.', { n: next.length }));
  };
  const pad = (k: Key, label: string, sign: string) => <button type="button" className={`pad ${k}`} onClick={() => press(k)} aria-label={t(label)}>{sign}</button>;
  return (
    <div className="g-bugs">
      <div className="tv" dir="ltr" tabIndex={0} role="application" aria-label={t('Television. Use the arrow keys, Enter and Escape.')} onKeyDown={(e) => { const k = KEYS[e.key]; if (k && e.target === e.currentTarget) { e.preventDefault(); press(k); } }}>
        {film ? <p className="film"><b>{t(NAMES[at])}</b><span>▶ {t('Playing')}</span></p>
          : NAMES.map((n, i) => <span key={n} className={i === at ? 'here' : ''}>{t(n)}</span>)}
        <span className="sr-only" role="status">{film ? `${t(NAMES[at])}, ${t('Playing')}` : t(NAMES[at])}</span>
      </div>
      <div className="remote" dir="ltr">
        {pad('up', 'Up', '▲')}{pad('left', 'Left', '◀')}{pad('ok', 'OK', 'OK')}{pad('right', 'Right', '▶')}{pad('down', 'Down', '▼')}{pad('back', 'Back', '↩')}
      </div>
      <div className="desk-tools">
        <ol>{NOTES.map((n, i) => <li key={n} className={found.includes(i) ? 'got' : ''}>{t(n)}{found.includes(i) && <b> {t('Bug reported')}</b>}</li>)}</ol>
        <button type="button" className="btn" onClick={report}>{t('Report what just happened')}</button>
        <Model>A small copy of the real job. These three kinds of test come from the real list.</Model>
      </div>
    </div>
  );
};
