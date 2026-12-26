import React, { useState } from 'react';
import { PAGES } from '../data/pages';
import { FINALE, STOPS } from '../data/story';
import { PROJECTS } from '../data/projects';
import { Link, useLanguage } from '../lib/i18n';
import { useDone } from '../lib/progress';
import { play } from '../lib/sound';
import { usePage } from '../components/Layout';
import { Sfx } from '../components/art';
import Street from '../components/story/Street';
import StoryWords from '../components/story/StoryWords';

const stopOf = (id: string) => STOPS.find((s) => s.id === id)!;

const Last: React.FC = () => {
  const { t } = useLanguage();
  usePage(...PAGES['/story/last']);
  const done = useDone();
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const fault = FINALE[at];
  const choose = (id: string) => {
    if (id !== fault.notes[0]) { play('stop'); setWrong([...wrong, id]); return; }
    play(at === FINALE.length - 1 ? 'done' : 'tick');
    setAt(at + 1);
    setWrong([]);
  };
  // The right answer comes first in the data, so turn the options round by the number of the question
  const options = fault ? fault.notes.map((_, k) => fault.notes[(k + at + 1) % 3]) : [];
  return (
    <article className="stop">
      <header className="head">
        <Link to="/story" className="back">{t('All thirteen stops')}</Link>
        <h1>{t('The last page')}</h1>
        <p className="lead">{t('One system, six faults, all on the same night. This time nobody tells you which idea to use.')}</p>
      </header>
      <section className="page night">
        <div className="exam">
          <ol className="lamps" aria-hidden="true">{FINALE.map((f, i) => <li key={f.says} className={i < at ? 'lit' : i === at ? 'at' : ''} />)}</ol>
          {fault ? (
            <>
              <p className="count" role="status">{t('Fault {n} of {all}', { n: at + 1, all: FINALE.length })}</p>
              <h2>{t(fault.says)}</h2>
              <div className="answers">
                {options.map((id) => (
                  <button key={id} type="button" className="btn" disabled={wrong.includes(id)} onClick={() => choose(id)}>
                    <b>{t(stopOf(id).note.title)}</b><span>{t(stopOf(id).note.text)}</span>
                  </button>
                ))}
              </div>
              <p role="status" className="hint">{wrong.length > 0 ? t('That is a good note for another fault. Try again.') : ''}</p>
            </>
          ) : (
            <>
              <h2>{t('All six lights are on')}</h2>
              <p className="lead" role="status">{t('That is how I work: find what the person needs, find what stands in the way, change it, measure it.')}</p>
              <Sfx className="won-sfx">تمام!</Sfx>
              <button type="button" className="btn" onClick={() => setAt(0)}>{t('Play again')}</button>
            </>
          )}
        </div>
      </section>
      <section className="page tone gain">
        <Street />
        <div>
          <h2>{t('The notebook')}</h2>
          <ol className="notebook">
            {STOPS.map((s) => (
              <li key={s.id} className={done.includes(s.id) ? 'inked' : ''}>
                <Link to={`/story/${s.id}`}><b>{t(s.note.title)}</b><span>{t(done.includes(s.id) ? s.note.text : 'Still in pencil. Visit the stop to ink it.')}</span><small>{t(PROJECTS.find((p) => p.id === s.id)!.title)}</small></Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </article>
  );
};

const StoryLast: React.FC = () => <StoryWords tall><Last /></StoryWords>;
export default StoryLast;
