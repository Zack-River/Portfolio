import React, { useEffect, useRef, useState } from 'react';
import type { Film as FilmInfo } from '../data/projects';
import { useLanguage } from '../lib/i18n';
import { pictureOf } from '../lib/pictures';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const Icon: React.FC<{ d: string }> = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
const PLAY = 'M5 2l16 10L5 22z';
const PAUSE = 'M5 3h5v18H5zM14 3h5v18h-5z';
const AGAIN = 'M12 4V0L5 6l7 6V8a5 5 0 1 1-5 5H3a9 9 0 1 0 9-9z';
const LOUD = 'M2 8v8h5l7 6V2L7 8zM17 7v10c2-1 3-3 3-5s-1-4-3-5z';
const QUIET = 'M2 8v8h5l7 6V2L7 8zM16 9l2-2 2 2 2-2 1.5 1.5-2 2.5 2 2.5L22 17l-2-2-2 2-1.5-1.5 2-2.5-2-2.5z';
const WIDE = 'M2 2h8v4H6v4H2zM14 2h8v8h-4V6h-4zM2 14h4v4h4v4H2zM18 14h4v8h-8v-4h4z';

type Screen = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/** The player itself. It has no download button and no right-click menu, which stops a casual save, not a determined one. */
const Player: React.FC<{ film: FilmInfo }> = ({ film }) => {
  const { t } = useLanguage();
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<Screen>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const [lost, setLost] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [ended, setEnded] = useState(false);
  const [at, setAt] = useState(0);

  // The cover's button is gone after the press, so the keyboard continues from this one
  useEffect(() => { button.current?.focus({ preventScroll: true }); }, []);

  const start = () => { video.current?.play().catch(() => setWaiting(false)); };
  const toggle = () => { const v = video.current; if (v) { if (v.paused) start(); else v.pause(); } };
  const seek = (to: number) => { const v = video.current; if (v) { v.currentTime = Math.min(Math.max(to, 0), film.seconds); setAt(v.currentTime); setEnded(false); } };
  const mute = () => { const v = video.current; if (v) v.muted = !v.muted; };
  const widen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.current?.requestFullscreen) box.current.requestFullscreen().catch(() => {});
    else video.current?.webkitEnterFullscreen?.(); // iPhone lets only the video itself fill the screen
  };
  const retry = () => { setLost(false); setWaiting(true); video.current?.load(); start(); };

  const keys = (e: React.KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const onButton = (e.target as HTMLElement).tagName === 'BUTTON';
    const act: Record<string, () => void> = {
      ArrowRight: () => seek(at + 5), ArrowLeft: () => seek(at - 5), m: mute, f: widen, k: toggle,
      ...(!onButton && { ' ': toggle }),
    };
    if (act[e.key]) { e.preventDefault(); act[e.key](); }
  };

  return (
    <div ref={box} className="player" role="group" aria-label={t(film.caption)} onKeyDown={keys}>
      <div className="stage">
        <video
          ref={video} src={film.src} poster={film.cover} autoPlay playsInline disablePictureInPicture disableRemotePlayback
          controlsList="nodownload noremoteplayback" draggable={false}
          onClick={toggle} onContextMenu={(e) => e.preventDefault()}
          onPlay={() => { setPlaying(true); setEnded(false); }} onPause={() => setPlaying(false)}
          onPlaying={() => setWaiting(false)} onCanPlay={() => setWaiting(false)} onWaiting={() => setWaiting(true)}
          onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)} onVolumeChange={(e) => setQuiet(e.currentTarget.muted)}
          onEnded={() => setEnded(true)} onError={() => { setLost(true); setWaiting(false); }}
        />
        {waiting && !lost && <p className="film-note" role="status">{t('Loading the film')}</p>}
        {lost && <p className="film-note" role="alert">{t('The film did not load.')} <button type="button" className="btn" onClick={retry}>{t('Try again')}</button></p>}
      </div>
      <div className="bar" dir="ltr">
        <button ref={button} type="button" onClick={toggle} aria-label={t(playing ? 'Pause' : ended ? 'Play the film again' : 'Play')}><Icon d={playing ? PAUSE : ended ? AGAIN : PLAY} /></button>
        <input
          type="range" min={0} max={film.seconds} step={0.1} value={at} onChange={(e) => seek(Number(e.target.value))}
          style={{ '--at': `${(at / film.seconds) * 100}%` } as React.CSSProperties}
          aria-label={t('Place in the film')} aria-valuetext={t('{at} of {length}', { at: clock(at), length: clock(film.seconds) })}
        />
        <span aria-hidden="true">{clock(at)} / {clock(film.seconds)}</span>
        <button type="button" onClick={mute} aria-label={t(quiet ? 'Turn the film’s sound on' : 'Mute the film')}><Icon d={quiet ? QUIET : LOUD} /></button>
        <button type="button" onClick={widen} aria-label={t('Full screen')}><Icon d={WIDE} /></button>
      </div>
    </div>
  );
};

/** A film kept on another server. Until someone presses play, only its cover is loaded. */
const Film: React.FC<{ film: FilmInfo }> = ({ film }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const length = clock(film.seconds);
  return (
    <figure className="film">
      {open ? <Player film={film} /> : (
        <button type="button" className="film-cover" onClick={() => setOpen(true)} aria-label={t('Play the film. {length}', { length })}>
          <img {...pictureOf(film.cover, '1200px')} loading="lazy" alt="" />
          <span className="btn play"><Icon d={PLAY} /></span>
        </button>
      )}
      <figcaption>{t(film.caption)} <bdi dir="ltr">{length}</bdi></figcaption>
    </figure>
  );
};
export default Film;
