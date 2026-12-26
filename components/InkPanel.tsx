import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { play, playDraw } from '../lib/sound';
import { Sfx } from './art';

// Outline of the letter ain, from Amiri Bold (SIL Open Font License).
const OUTLINE =
  'M237 -334Q320 -363 433.0 -366.5Q546 -370 688 -346Q733 -337 734 -349Q736 -366 708 -381L578 -458Q561 -468 536.5 -474.0Q512 -480 480 -482Q415 -486 362.0 -483.5Q309 -481 267 -471Q22 -409 63 -115Q84 36 177 154Q70 202 76 249Q93 389 201 462Q241 489 293 458Q330 436 349 409Q356 398 353 389Q350 380 325 386Q216 408 125 304Q198 245 286 251Q298 253 326 270Q369 298 398.0 316.5Q427 335 443 344Q490 371 481 334L450 258Q444 244 431 237Q358 204 256 130Q116 30 101 -128Q86 -281 237 -334Z';
// The path the hand follows. It is not the letter, only the motion.
const HAND =
  'M345 405C290 455 215 440 160 370C105 300 120 215 205 205C290 200 380 270 462 305C370 250 225 165 145 45C55 -95 50 -290 190 -385C330 -450 560 -435 722 -355';
const BRUSH = 150;
const CHECKPOINTS = 48;

type Point = { x: number; y: number };
const toPath = (strokes: Point[][]) =>
  strokes.map((s) => `M${s.map((p) => `${p.x.toFixed(0)} ${p.y.toFixed(0)}`).join('L')}${s.length === 1 ? 'h1' : ''}`).join('');

const InkPanel: React.FC<{ onDone?: () => void }> = ({ onDone }) => {
  const handRef = useRef<SVGPathElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const targets = useRef<Point[]>([]);
  const seen = useRef<Set<number>>(new Set());
  const drawing = useRef(false);
  const frame = useRef(0);
  const { t } = useLanguage();
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [progress, setProgress] = useState(0);
  const done = progress >= 0.94;
  const tell = useRef(onDone);
  tell.current = onDone;
  useEffect(() => { if (done) { play('done'); tell.current?.(); } }, [done]);

  useEffect(() => {
    const path = handRef.current;
    if (path) {
      const length = path.getTotalLength();
      targets.current = Array.from({ length: CHECKPOINTS }, (_, i) =>
        path.getPointAtLength((length * i) / (CHECKPOINTS - 1)));
    }
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const mark = useCallback((p: Point) => {
    targets.current.forEach((t, i) => {
      if (Math.hypot(t.x - p.x, t.y - p.y) < BRUSH * 0.55) seen.current.add(i);
    });
    setProgress(seen.current.size / CHECKPOINTS);
  }, []);

  const reset = () => {
    cancelAnimationFrame(frame.current);
    drawing.current = false;
    seen.current.clear();
    setStrokes([]);
    setProgress(0);
  };

  const locate = (e: React.PointerEvent): Point | null => {
    const matrix = groupRef.current?.getScreenCTM();
    return matrix ? new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse()) : null;
  };

  const start = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = locate(e);
    if (!p || done) return;
    cancelAnimationFrame(frame.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    setStrokes((s) => [...s, [p]]);
    mark(p);
  };

  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const p = locate(e);
    if (!p) return;
    setStrokes((s) => [...s.slice(0, -1), [...(s[s.length - 1] ?? []), p]]);
    mark(p);
  };

  const lift = useRef(() => {});
  useEffect(() => () => lift.current(), []);

  const replay = () => {
    lift.current();
    reset();
    const path = handRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 1 : 2400;
    lift.current = playDraw();
    const began = performance.now();
    const points: Point[] = [];
    let step = 0;
    const tick = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - began) / duration));
      for (; step <= t * 120; step++) {
        const p = path.getPointAtLength((length * step) / 120);
        points.push({ x: p.x, y: p.y });
        mark(p);
      }
      if (points.length) setStrokes([[...points]]);
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const status = done
    ? t('Every edge is the real typeface. The path only decided when it appeared.')
    : progress > 0
      ? t('{n}% inked. Keep following the dashes.', { n: Math.round(progress * 100) })
      : t('Start at the dot and follow the dashes.');

  return (
    <div className="ink">
      <div className="ink-sheet">
        <svg
          viewBox="-140 -530 1020 1060"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={() => { drawing.current = false; }}
          onPointerCancel={() => { drawing.current = false; }}
          role="img"
          aria-label={t('The Arabic letter ain, drawn by following a dashed line')}
        >
          <defs>
            <mask id="mg-hand" maskUnits="userSpaceOnUse" x="-200" y="-600" width="1200" height="1200">
              <path d={toPath(strokes)} fill="none" stroke="#fff" strokeWidth={BRUSH} strokeLinecap="round" strokeLinejoin="round" />
            </mask>
          </defs>
          <g ref={groupRef} transform="scale(1 -1)">
            <path d={OUTLINE} className="ink-ghost" />
            <path d={OUTLINE} mask={done ? undefined : 'url(#mg-hand)'} />
            <path ref={handRef} d={HAND} className={`ink-guide ${done ? 'gone' : ''}`} />
            {!done && <circle cx="345" cy="405" r="22" className="ink-start" />}
          </g>
        </svg>
        {done && <Sfx className="ink-sfx">تمام!</Sfx>}
      </div>
      <div className="ink-bar">
        <p role="status">{status}</p>
        <button type="button" className="btn" onClick={replay}>{t('Draw it for me')}</button>
        <button type="button" className="btn ghost" onClick={reset}>{t('Wipe the panel')}</button>
      </div>
    </div>
  );
};

export default InkPanel;
