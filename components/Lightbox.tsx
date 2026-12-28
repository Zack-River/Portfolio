import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../lib/i18n';
import type { Shot } from '../data/projects';
import { pictureOf } from '../lib/pictures';
import { play } from '../lib/sound';

/** Full-screen picture viewer: arrow keys, swipe, Escape. Uses the browser's own dialog. */
export function useLightbox(shots: Shot[]) {
  const { lang, t } = useLanguage();
  const rtl = lang === 'ar';
  const [at, setAt] = useState(-1);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef(0);
  const shot = shots[at];
  const isOpen = at >= 0;

  const go = useCallback((step: number) => {
    play('page');
    setAt((i) => (i + step + shots.length) % shots.length);
  }, [shots.length]);

  useEffect(() => {
    const d = dialog.current;
    if (isOpen && d && !d.open) { d.showModal(); play('stamp'); }
    document.documentElement.classList.toggle('held', isOpen);
    return () => document.documentElement.classList.remove('held');
  }, [isOpen]);

  const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
  const back = rtl ? 'ArrowRight' : 'ArrowLeft';
  const many = shots.length > 1;

  const viewer = isOpen && shot && (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={t('Picture viewer')}
      onClose={() => setAt(-1)}
      onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === forward) go(1);
        if (e.key === back) go(-1);
      }}
      onPointerDown={(e) => { swipe.current = e.clientX; }}
      onPointerUp={(e) => {
        const moved = e.clientX - swipe.current;
        if (many && e.pointerType !== 'mouse' && Math.abs(moved) > 50) go((moved < 0) === !rtl ? 1 : -1);
      }}
    >
      <figure>
        <img src={shot.src} alt={shot.caption} draggable={false} />
        <figcaption>
          <p aria-live="polite"><b>{shot.caption}</b> {many && <span dir="ltr">{at + 1} / {shots.length}</span>}</p>
          <div>
            {many && <button type="button" className="btn" onClick={() => go(-1)}>{t('Previous')}</button>}
            {many && <button type="button" className="btn" onClick={() => go(1)}>{t('Next')}</button>}
            <button type="button" className="btn" onClick={() => dialog.current?.close()}>{t('Close')}</button>
          </div>
        </figcaption>
      </figure>
    </dialog>
  );

  return { open: setAt, viewer };
}

/** A picture that opens in the viewer. */
export const Zoom: React.FC<{ shot: Shot; onOpen: () => void; eager?: boolean; caption?: boolean }> = ({ shot, onOpen, eager, caption = true }) => {
  const { t } = useLanguage();
  return (
  <figure className="zoom">
    <button type="button" onClick={onOpen} aria-label={t('{caption}. Open the picture', { caption: shot.caption })}>
      <img className="shot" {...pictureOf(shot.src, '1200px')} {...(eager ? { fetchpriority: 'high' } : { loading: 'lazy' as const })} alt="" />
    </button>
    {caption && <figcaption>{shot.caption}</figcaption>}
  </figure>
  );
};

/** Every screen, as a contact sheet. */
export const Sheet: React.FC<{ shots: Shot[]; onOpen: (index: number) => void }> = ({ shots, onOpen }) => (
  <ul className="contact-sheet">
    {shots.map((s, i) => {
      const picture = pictureOf(s.src, '420px');
      return (
      <li key={s.src}>
        <button type="button" className="tile" onClick={() => onOpen(i)}>
          <img {...picture} className={picture.height > picture.width ? 'tall' : undefined} loading="lazy" alt="" />
          <span>{s.caption}</span>
        </button>
      </li>
      );
    })}
  </ul>
);
