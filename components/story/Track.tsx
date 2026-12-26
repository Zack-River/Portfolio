import React from 'react';
import { ACTS, STOPS } from '../../data/story';
import { PROJECTS } from '../../data/projects';
import { Link, useLanguage } from '../../lib/i18n';
import { useDone } from '../../lib/progress';
import { Scene } from './scenes';

/** The line with its thirteen stops, in three acts. */
const Track: React.FC = () => {
  const { t } = useLanguage();
  const done = useDone();
  const next = STOPS.find((s) => !done.includes(s.id))?.id;
  return (
    <div className="track-map">
      {ACTS.map((act, a) => (
        <section key={act.title}>
          <h3><span>{t('Act {n}', { n: a + 1 })}</span> {t(act.title)}</h3>
          <p>{t(act.text)}</p>
          <ol>
            {STOPS.map((s, i) => s.act === a && (
              <li key={s.id} className={done.includes(s.id) ? 'inked' : s.id === next ? 'now-at' : ''}>
                <Link to={`/story/${s.id}`}>
                  <em aria-hidden="true">{i + 1}</em>
                  <Scene id={s.id} />
                  <b>{t(s.place)}</b>
                  <span>{t(PROJECTS.find((p) => p.id === s.id)!.title)}</span>
                  <small>{t(done.includes(s.id) ? 'Inked' : s.id === next ? 'Next stop' : 'Pencil')}</small>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
};
export default Track;
