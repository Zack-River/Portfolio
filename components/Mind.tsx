import React, { useState } from 'react';
import { DECISIONS, HABITS, VOICES_INSIDE } from '../data/mind';
import { PROJECTS } from '../data/projects';
import { Link, useLanguage } from '../lib/i18n';
import { play } from '../lib/sound';

const titleOf = (id: string) => PROJECTS.find((p) => p.id === id)!.title;

/** One real decision, thought by thought. */
export const Mind: React.FC<{ id: string; opening: React.ReactNode; onDone: () => void; children: React.ReactNode }> = ({ id, opening, onDone, children }) => {
  const { t } = useLanguage();
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(1);
  const d = DECISIONS[pick];
  const last = step > d.thoughts.length;
  const next = () => {
    const over = step === d.thoughts.length;
    play(over ? 'done' : 'tick');
    if (over) onDone();
    setStep(step + 1);
  };
  return (
    <section className="page night mind hour" id={id}>
      {opening}
      <p className="lead">{t('The committee has five members. They always speak in this order. Give them a problem I really had.')}</p>
      <div className="chips" role="group" aria-label={t('Problem')}>
        {DECISIONS.map((x, i) => <button key={x.id} type="button" className="chip" aria-pressed={i === pick} onClick={() => { play('tick'); setPick(i); setStep(1); }}>{t(x.name)}</button>)}
      </div>
      <ol className="thoughts" aria-live="polite">
        {VOICES_INSIDE.map((v, i) => (
          <li key={v.name} className={i < step ? 'heard-it' : ''}>
            <h3>{t(v.name)}</h3>
            {i < step ? <p key={d.id} className="inner">{t(d.thoughts[i])}</p> : <p>{t(v.does)}</p>}
          </li>
        ))}
      </ol>
      <div className={`decided ${last ? 'yes' : ''}`}>
        {last ? (
          <>
            <p role="status"><b>{t('Decided.')}</b> {t(d.decision)}</p>
            <Link to={`/story/${d.id}`} className="btn">{t('Play it yourself')}</Link>
          </>
        ) : (
          <>
            <p>{t('Thought {n} of {all}', { n: step, all: d.thoughts.length })}</p>
            <button type="button" className="btn" onClick={next}>{t(step === d.thoughts.length ? 'Decide' : 'Next thought')}</button>
          </>
        )}
      </div>
      {children}
    </section>
  );
};

export const Habits: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="page" id="habits">
      <h2>{t('What stays the same')}</h2>
      <p className="lead">{t('Four habits run through all my work. Each one points to a place where you can check it.')}</p>
      <ul className="habits">
        {HABITS.map((x) => (
          <li key={x.name}>
            <h3>{t(x.name)}</h3>
            <p>{t(x.text)}</p>
            <Link to={`/story/${x.proof}`}>{t('See it in {what}', { what: t(titleOf(x.proof)) })}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
