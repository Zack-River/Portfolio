import React, { useState } from 'react';
import { useLanguage } from '../../lib/i18n';
import { Chip, Meter, Model, type Game } from './kit';

/* 1. Keep only the icons the page shows */
const ICONS: [string, string, boolean][] = [
  ['Scales', 'M12 3v18M7 21h10M4 7h16M4 7l-3 7h6zM20 7l-3 7h6z', true],
  ['Rocket', 'M12 2q6 5 5 13H7Q6 7 12 2zM7 15l-3 5h4M17 15l3 5h-4', false],
  ['Phone', 'M6 3l4 5-2 3q2 4 5 5l3-2 5 4-3 3Q7 19 3 6z', true],
  ['Cloud', 'M6 18h12a4 4 0 0 0 0-9 6 6 0 0 0-12 1 4 4 0 0 0 0 8z', false],
  ['Map pin', 'M12 22Q4 13 5 9a7 7 0 0 1 14 0q1 4-7 13zM12 7v4', true],
  ['Heart', 'M12 21Q1 13 3 7t9-1q7-5 9 1t-9 14z', false],
  ['Trophy', 'M7 3h10v7a5 5 0 0 1-10 0zM12 15v6M8 21h8M7 5H3q0 5 4 5M17 5h4q0 5-4 5', false],
  ['Letter', 'M3 5h18v14H3zM3 6l9 8 9-8', true],
  ['Camera', 'M3 7h5l2-3h4l2 3h5v13H3zM12 10a4 4 0 1 0 0 7 4 4 0 0 0 0-7', false],
  ['Star', 'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z', false],
  ['Clock', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 6v6l4 3', true],
  ['Gift', 'M3 9h18v12H3zM12 9v12M12 9Q5 9 7 5t5 4q3-8 5-4t-5 4', false],
  ['Bell', 'M5 18q2-2 2-8a5 5 0 0 1 10 0q0 6 2 8zM10 21h4', false],
  ['Cart', 'M2 4h4l3 12h9l3-8H7M10 20h.1M17 20h.1', false],
  ['Moon', 'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11z', false],
];
const Glyph: React.FC<{ d: string }> = ({ d }) => <svg viewBox="0 0 24 24" className="glyph" aria-hidden="true"><path d={d} /></svg>;
const needed = ICONS.filter((x) => x[2]).map((x) => x[0]);

export const PackGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [kept, setKept] = useState<string[]>(solved ? needed : []);
  const pick = (name: string, right: boolean) => {
    const next = kept.includes(name) ? kept.filter((x) => x !== name) : [...kept, name];
    setKept(next);
    if (next.length === needed.length && next.every((x) => needed.includes(x))) win();
    else if (next.includes(name) && !right) say(t('Nobody on this page uses that one. Put it back.'));
    else say(t('{n} packed.', { n: next.length }));
  };
  return (
    <div className="g-pack">
      <div className="mini">
        <b>{t('The law office')}</b>
        {['Practice areas', 'Call the office', 'Find the office', 'Write to us', 'Opening hours'].map((x, i) => (
          <span key={x}><Glyph d={ICONS.filter((y) => y[2])[i][1]} />{t(x)}</span>
        ))}
      </div>
      <div className="shelf" role="group" aria-label={t('Icons in the font')}>
        {ICONS.map(([name, d, right]) => <Chip key={name} on={kept.includes(name)} label={t(name)} onClick={() => pick(name, right)}><Glyph d={d} /></Chip>)}
      </div>
      <Model>Fifteen icons stand for the whole set. On the real site: 1.1 MB before, 26 KB after.</Model>
    </div>
  );
};

/* 2. A picture the size of the screen */
export const PictureGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [width, setWidth] = useState(solved ? 800 : 2400);
  const [modern, setModern] = useState(solved);
  const weight = Math.round((1000 * (width / 2400) ** 2 * (modern ? 0.55 : 1)));
  const sharp = width >= 780;
  const send = () => {
    if (!sharp) say(t('Too small. The phone has to stretch it, and it looks soft.'));
    else if (weight > 100) say(t('Sharp, but it weighs {n} KB. The lesson starts before it arrives.', { n: weight }));
    else win();
  };
  return (
    <div className="g-picture">
      <div className="phone"><img src="/projects/sara-ragab/01-Home.webp" alt="" style={{ filter: sharp ? 'none' : `blur(${((780 - width) / 90).toFixed(1)}px)` }} /></div>
      <div className="desk-tools">
        <label>{t('Width of the picture: {n} dots', { n: width })}
          <input type="range" min={300} max={2400} step={20} value={width} onChange={(e) => setWidth(+e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label={t('Format')}>
          <Chip on={!modern} onClick={() => setModern(false)}>{t('Old format')}</Chip>
          <Chip on={modern} onClick={() => setModern(true)}>{t('Modern format')}</Chip>
        </div>
        <Meter label={t('Weight')} value={`${weight} KB`} part={weight / 1000} over={weight > 100} limit={0.1} />
        <button type="button" className="btn" onClick={send}>{t('Send the picture')}</button>
        <Model>A simplified model of weight. On the real page: 1 MB before, 60 KB after.</Model>
      </div>
    </div>
  );
};

/* 3. What the first screen needs */
const PARTS: [string, number, boolean][] = [
  ['Pricing', 30, false], ['The engine that runs the page', 40, true], ['Questions', 22, false], ['Dashboard preview', 48, false], ['Header and menu', 14, true],
  ['Features', 36, false], ['Testimonials', 28, false], ['Opening headline', 38, true], ['How it works', 24, false], ['Footer', 16, false],
];
export const LoadGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [bag, setBag] = useState<string[]>(solved ? PARTS.filter((p) => p[2]).map((p) => p[0]) : []);
  const weight = PARTS.reduce((sum, [name, kb]) => sum + (bag.includes(name) ? kb : 0), 0);
  const toggle = (name: string) => setBag(bag.includes(name) ? bag.filter((x) => x !== name) : [...bag, name]);
  const go = () => {
    const short = PARTS.find((p) => p[2] && !bag.includes(p[0]));
    const spare = PARTS.find((p) => !p[2] && bag.includes(p[0]));
    if (weight > 100) say(t('{n} KB. Too heavy, the porter is still on the stairs.', { n: weight }));
    else if (short) say(t('The door opens on an empty lobby. Missing: {what}.', { what: t(short[0]) }));
    else if (spare) say(t('It fits, but nobody can see this yet: {what}.', { what: t(spare[0]) }));
    else win();
  };
  return (
    <div className="g-load">
      <div className="chips" role="group" aria-label={t('Parts of the page')}>
        {PARTS.map(([name, kb]) => <Chip key={name} on={bag.includes(name)} onClick={() => toggle(name)}>{t(name)} <small>{kb} KB</small></Chip>)}
      </div>
      <Meter label={t('In the bag')} value={`${weight} KB`} part={weight / 296} over={weight > 100} limit={100 / 296} />
      <button type="button" className="btn" onClick={go}>{t('Send the porter')}</button>
      <Model>The totals are measured: 296 KB for everything, 92 KB for the first screen. The split between parts is simplified.</Model>
    </div>
  );
};

/* 4. The queue at the door */
const QUEUE: [string, number][] = [['3D scene', 1.9], ['Movement library', 0.6], ['Icons', 0.5], ['Headline', 0.1], ['Styles', 0.3]];
export const QueueGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [order, setOrder] = useState(solved ? [4, 3, 2, 1, 0] : [0, 1, 2, 3, 4]);
  const readable = (list: number[]) => list.slice(0, Math.max(list.indexOf(3), list.indexOf(4)) + 1).reduce((s, i) => s + QUEUE[i][1], 0);
  const move = (at: number, by: number) => {
    const next = [...order];
    [next[at], next[at + by]] = [next[at + by], next[at]];
    setOrder(next);
    const when = readable(next);
    if (when <= 0.5) win();
    else say(t('The headline can be read after {n} s.', { n: when.toFixed(1) }));
  };
  const at = readable(order);
  return (
    <div className="g-queue">
      <ol>
        {order.map((i, n) => (
          <li key={i} className={i > 2 ? 'words' : ''}>
            <span>{t(QUEUE[i][0])} <small>{t('{n} s', { n: QUEUE[i][1] })}</small></span>
            <button type="button" className="chip" disabled={n === 0} onClick={() => move(n, -1)} aria-label={t('Move {what} forward', { what: t(QUEUE[i][0]) })}>▲</button>
            <button type="button" className="chip" disabled={n === 4} onClick={() => move(n, 1)} aria-label={t('Move {what} back', { what: t(QUEUE[i][0]) })}>▼</button>
          </li>
        ))}
      </ol>
      <Meter label={t('Headline readable after')} value={t('{n} s', { n: at.toFixed(1) })} part={at / 3.4} over={at > 0.5} limit={0.5 / 3.4} />
      <Model>The headline needs its styles, so it waits for both. The times are simplified.</Model>
    </div>
  );
};

/* 5. A colour people can read. Contrast as defined by WCAG 2. */
const PALE = [43, 186, 186];
const DEEP = [10, 61, 61];
const shade = (p: number) => PALE.map((c, i) => Math.round(c + (DEEP[i] - c) * p));
const contrast = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
};
export const ContrastGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [dark, setDark] = useState(solved ? 54 : 0);
  const rgb = shade(dark / 100);
  const ratio = contrast(rgb);
  const check = () => {
    if (ratio < 4.5) say(t('Not yet. Someone at the bus stop still cannot read it.'));
    else if (ratio > 8) say(t('Readable, but this is no longer the clinic’s colour. Go back a little.'));
    else win();
  };
  return (
    <div className="g-contrast">
      <div className="signs">
        <span style={{ background: `rgb(${rgb})` }}>{t('Book a visit')}</span>
        <span className="sun" style={{ background: `rgb(${rgb})` }} aria-hidden="true">{t('Book a visit')}</span>
        <small>{t('Indoors')}</small><small>{t('In the sun')}</small>
      </div>
      <label>{t('Darkness')}
        <input type="range" min={0} max={100} value={dark} onChange={(e) => setDark(+e.target.value)} aria-valuetext={t('Contrast {n} to 1', { n: ratio.toFixed(2) })} />
      </label>
      <Meter label={t('Contrast')} value={t('{n} to 1', { n: ratio.toFixed(2) })} part={ratio / 12} over={ratio < 4.5} limit={4.5 / 12} />
      <button type="button" className="btn" onClick={check}>{t('Paint the button')}</button>
      <Model>The real calculation, on the real colours of the site. It started at 2.3 to 1.</Model>
    </div>
  );
};

/* 6. Words for pictures */
const PICTURES: [string, React.ReactNode][] = [
  ['Cover of a book about leading a team', <><path className="spot" d="M44 14h72v92H44z" /><path d="M56 14v92M66 34h38M66 46h28" /></>],
  ['A speaker on stage in front of an audience', <><path className="dark" d="M10 14h140v54H10z" /><circle className="spot" cx="80" cy="34" r="9" /><path className="spot" d="M68 68q0-22 12-22t12 22z" /><path d="M22 104a12 12 0 0 1 24 0M56 104a12 12 0 0 1 24 0M90 104a12 12 0 0 1 24 0M122 104a12 12 0 0 1 24 0" /></>],
  ['Two people at a table, talking over a plan', <><circle className="dark" cx="40" cy="38" r="12" /><circle className="dark" cx="120" cy="38" r="12" /><path d="M22 84q0-30 18-30t18 30M102 84q0-30 18-30t18 30" /><path className="spot" d="M10 84h140v12H10z" /><path d="M66 72h28v10H66z" /></>],
];
const WORDS = ['image', 'IMG_2043.jpg', PICTURES[1][0], PICTURES[2][0], PICTURES[0][0]];
export const WordsGame: Game = ({ solved, win, say }) => {
  const { t } = useLanguage();
  const [words, setWords] = useState(solved ? PICTURES.map((p) => p[0]) : ['image', 'image', 'image']);
  const choose = (i: number, value: string) => {
    const next = words.map((w, k) => (k === i ? value : w));
    setWords(next);
    if (next.every((w, k) => w === PICTURES[k][0])) win();
    else if (value.startsWith('IMG')) say(t('A file name. Try finding a book with that.'));
    else say(value === PICTURES[i][0] ? t('Yes. That is what someone would need to hear.') : t('Someone who cannot see it would get the wrong idea.'));
  };
  return (
    <div className="g-words">
      {PICTURES.map(([, art], i) => (
        <div key={i}>
          <svg viewBox="0 0 160 120" className="scene" aria-hidden="true">{art}</svg>
          <select value={words[i]} onChange={(e) => choose(i, e.target.value)} aria-label={t('Words for picture {n}', { n: i + 1 })}>
            {WORDS.map((w) => <option key={w} value={w}>{t(w)}</option>)}
          </select>
        </div>
      ))}
      <p className="heard"><b>{t('What a screen reader says:')}</b> {words.map((w) => t(w)).join(t('. '))}</p>
    </div>
  );
};
