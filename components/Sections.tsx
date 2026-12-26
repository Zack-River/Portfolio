import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLanguage } from '../lib/i18n';
import { ROAD, VOICE_NOTES } from '../data/profile';
import { SERVICES } from '../data/services';
import { prefersStill, useScrollProgress } from '../lib/motion';

export const Services: React.FC = () => {
  const { t } = useLanguage();
  return (
  <section className="page do-page" id="services">
    <h2>{t('What I can do for you')}</h2>
    <ul className="do">
      {SERVICES.slice(0, 4).map((s) => (
        <li key={s.title}>
          <svg viewBox="0 0 200 160" aria-hidden="true">{s.art}</svg>
          <h3>{t(s.title)}</h3>
          <p>{t(s.text)}</p>
        </li>
      ))}
    </ul>
    <Link to="/services" className="btn">{t('All services')}</Link>
  </section>
  );
};

export const Road: React.FC = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLOListElement>(null);
  const draw = useCallback((p: number, el: HTMLElement) => el.style.setProperty('--road', String(prefersStill() ? 1 : p)), []);
  useScrollProgress(ref, draw, 0.85, 0.8);
  return (
    <section className="page" id="road">
      <h2>{t('The road so far')}</h2>
      <ol className="road" ref={ref}>
        {ROAD.map((r) => (
          <li key={r.title}><span>{t(r.when)}</span><h3>{t(r.title)}</h3><p>{t(r.text)}</p></li>
        ))}
      </ol>
    </section>
  );
};

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const Note: React.FC<{ name: string; src: string }> = ({ name, src }) => {
  const { t } = useLanguage();
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(0);
  // The length of the recording can wait until the page is awake
  const [awake, setAwake] = useState(false);
  useEffect(() => setAwake(true), []);
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      document.querySelectorAll('audio').forEach((x) => x !== a && x.pause());
      a.play().catch(() => setPlaying(false));
    } else a.pause();
  };
  return (
    <div className={`note-card ${playing ? 'playing' : ''}`}>
      <button type="button" className="btn play" onClick={toggle} aria-label={t(playing ? 'Pause the voice note from {name}' : 'Play the voice note from {name}', { name: t(name) })}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M5 2l16 10L5 22z'} /></svg>
      </button>
      <div>
        <p><b>{t(name)}</b> <span>{length ? t('{at} of {length}', { at: clock(at), length: clock(length) }) : t('Voice note')}</span></p>
        <div className="track"><i style={{ transform: `scaleX(${length ? at / length : 0})` }} /></div>
      </div>
      <audio
        ref={audio}
        src={src}
        preload={awake ? 'metadata' : 'none'}
        onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setLength(e.currentTarget.duration)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setAt(0)}
      />
    </div>
  );
};

export const VoiceNotes: React.FC = () => {
  const { t } = useLanguage();
  return (
  <div className="notes">
    <h3>{t('Hear it in their own voice')}</h3>
    <div>{VOICE_NOTES.map((n) => <Note key={n.name} {...n} />)}</div>
  </div>
  );
};
