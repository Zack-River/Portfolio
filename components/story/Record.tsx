import React from 'react';
import { STOPS, type Stop } from '../../data/story';
import { Link, useLanguage } from '../../lib/i18n';
import StoryWords from './StoryWords';

export const Numbers: React.FC<{ stop: Stop }> = ({ stop }) => {
  const { t } = useLanguage();
  return (
    <div className="numbers">
      {stop.results && (
        <dl className="gains">
          {stop.results.map((r) => {
            const top = Math.max(...r.bars);
            return (
              <div key={r.label}>
                <dt>{t(r.label)}</dt>
                <dd><span>{t('Before')}</span><i style={{ width: `${(r.bars[0] / top) * 100}%` }} /><b dir="ltr">{r.before}</b></dd>
                <dd className="hot"><span>{t('After')}</span><i style={{ width: `${(r.bars[1] / top) * 100}%` }} /><b dir="ltr">{r.after}</b></dd>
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

export const UseCases: React.FC<{ stop: Stop }> = ({ stop }) => {
  const { t } = useLanguage();
  return (
    <ul className="uses">
      {stop.cases.map((c) => (
        <li key={c.who + c.does}><h3>{t(c.who)}</h3><p>{t(c.does)}</p><p className="gets">{t(c.gets)}</p></li>
      ))}
    </ul>
  );
};

export const UserStory: React.FC<{ stop: Stop }> = ({ stop: { story } }) => {
  const { t } = useLanguage();
  return <p className="wish">{t('As')} <b>{t(story.as)}</b>{t(', I want')} <b>{t(story.want)}</b>{t(', so that')} <b>{t(story.so)}</b>{t('.')}</p>;
};

const Body: React.FC<{ stop: Stop }> = ({ stop }) => {
  const { t } = useLanguage();
  return (
    <section className="record">
      <h2>{t('Who it is for')}</h2>
      <UserStory stop={stop} />
      <UseCases stop={stop} />
      <h2>{t(stop.results ? 'What changed, in numbers' : 'In numbers')}</h2>
      <Numbers stop={stop} />
      <Link to={`/story/${stop.id}`} className="btn big">{t('Play this chapter')}</Link>
    </section>
  );
};

/** The user story, use cases and measurements of one project, for its project page. */
const Record: React.FC<{ id: string }> = ({ id }) => {
  const stop = STOPS.find((s) => s.id === id);
  return stop ? <StoryWords><Body stop={stop} /></StoryWords> : null;
};
export default Record;
