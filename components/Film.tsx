import React, { useState } from 'react';
import type { Film as FilmInfo } from '../data/projects';
import { useLanguage } from '../lib/i18n';
import { pictureOf } from '../lib/pictures';

/** A film kept on another server. Until someone presses play, only its cover is loaded. */
const Film: React.FC<{ film: FilmInfo }> = ({ film }) => {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const [lost, setLost] = useState(false);
  const length = `${Math.floor(film.seconds / 60)}:${String(film.seconds % 60).padStart(2, '0')}`;
  return (
    <figure className="film">
      {playing ? (
        <video controls autoPlay playsInline poster={film.cover} ref={(v) => v?.focus()} aria-label={t(film.caption)}>
          <source src={film.src} type="video/mp4" onError={() => setLost(true)} />
        </video>
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={t('Play the film. {length}', { length })}>
          <img {...pictureOf(film.cover, '1200px')} loading="lazy" alt="" />
          <span className="btn play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2l16 10L5 22z" /></svg></span>
        </button>
      )}
      <figcaption>{t(film.caption)} <bdi dir="ltr">{length}</bdi>{lost && <> <a href={film.src}>{t('The film did not load. Open it here.')}</a></>}</figcaption>
    </figure>
  );
};
export default Film;
