import React from 'react';
import type { Brief } from '../../data/story';
import { useLanguage } from '../../lib/i18n';

export const Numbers: React.FC<{ stop: Brief }> = ({ stop }) => {
  const { t } = useLanguage();
  return (
    <div className={`numbers ${(stop.results?.length ?? 0) % 2 && stop.facts ? 'odd' : ''}`}>
      {stop.results && (
        <dl className="gains">
          {stop.results.map((r) => {
            const top = Math.max(...r.bars);
            return (
              <div key={r.label}>
                <dt>{t(r.label)}</dt>
                <dd><span>{t(stop.compared ? 'Simple rule' : 'Before')}</span><i style={{ width: `${(r.bars[0] / top) * 100}%` }} /><b dir="ltr">{r.before}</b></dd>
                <dd className="hot"><span>{t(stop.compared ? 'This app' : 'After')}</span><i style={{ width: `${(r.bars[1] / top) * 100}%` }} /><b dir="ltr">{r.after}</b></dd>
              </div>
            );
          })}
        </dl>
      )}
      {stop.facts && <dl className="counts">{stop.facts.map(([n, what]) => <div key={what}><dt>{t(what)}</dt><dd dir="auto">{t(n)}</dd></div>)}</dl>}
      <p className="note"><b>{t('How it was measured.')}</b> {t(stop.method)}{stop.waiting && <> {t('The improved version is finished, but not published on the live site yet.')}</>}</p>
      <p className="note"><b>{t('Still open.')}</b> {t(stop.open)}</p>
    </div>
  );
};

export const UseCases: React.FC<{ stop: Brief }> = ({ stop }) => {
  const { t } = useLanguage();
  return (
    <ul className="uses">
      {stop.cases.map((c) => (
        <li key={c.who + c.does}><h3>{t(c.who)}</h3><p>{t(c.does)}</p><p className="gets">{t(c.gets)}</p></li>
      ))}
    </ul>
  );
};

export const UserStory: React.FC<{ stop: Brief }> = ({ stop: { story } }) => {
  const { t } = useLanguage();
  return <p className="wish">{t('As')} <b>{t(story.as)}</b>{t(', I want')} <b>{t(story.want)}</b>{t(', so that')} <b>{t(story.so)}</b>{t('.')}</p>;
};
