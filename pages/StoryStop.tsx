import React from 'react';
import { useParams } from 'react-router-dom';
import { ACTS, STOPS, type Stop } from '../data/story';
import { PROJECTS } from '../data/projects';
import { Link, useLanguage } from '../lib/i18n';
import { finish, useDone } from '../lib/progress';
import { pictureOf } from '../lib/pictures';
import { usePage } from '../components/Layout';
import { Bubble, FocusLines, Panel } from '../components/art';
import PlayPanel from '../components/story/PlayPanel';
import Street from '../components/story/Street';
import { Numbers, UseCases, UserStory } from '../components/story/Record';
import { Scene } from '../components/story/scenes';
import StoryWords from '../components/story/StoryWords';
import { NotFound } from './ProjectPage';

const Chapter: React.FC<{ stop: Stop }> = ({ stop }) => {
  const { t } = useLanguage();
  const done = useDone();
  const inked = done.includes(stop.id);
  const i = STOPS.indexOf(stop);
  const after = STOPS[i + 1];
  const project = PROJECTS.find((p) => p.id === stop.id)!;
  const flip = i % 2 === 1;
  usePage(`${t(stop.place)} | ${t(project.title)} | Zack River`, stop.what);

  const words = <p className="caption foot">{t(stop.scene)}</p>;
  const picture = (
    <Panel cut={flip ? 'cl' : 'cr'} className="w6 stage">
      <img {...pictureOf(project.image, '800px')} {...{ fetchpriority: 'high' }} alt={t('A screen from {what}', { what: t(project.title) })} />
      {words}
    </Panel>
  );
  const thing = (
    <Panel cut={flip ? 'cr' : 'cl'} className="w4 thing">
      <FocusLines cx={50} cy={50} inner={38} count={70} weight={1.2} seed={i + 3} />
      <Scene id={stop.id} />
    </Panel>
  );
  return (
    <article className="stop">
      <header className="head">
        <Link to="/story" className="back">{t('All thirteen stops')}</Link>
        <p className="count">{t('Act {n}', { n: stop.act + 1 })}{t(': ')}{t(ACTS[stop.act].title)}{t(', ')}{t('stop {n} of {all}', { n: i + 1, all: STOPS.length })}</p>
        <h1>{t(stop.place)}</h1>
        <p className="lead"><b>{t(project.title)}</b>{t('. ')}{t(stop.what)}</p>
        <div className="go">
          <Link to={`/projects/${stop.id}`} className="btn">{t('The project page')}</Link>
        </div>
      </header>

      <section className="page night">
        <div className="row">{flip ? <>{thing}{picture}</> : <>{picture}{thing}</>}</div>
        <div className="row">
          <Panel cut="cr" className={`${flip ? 'w6' : 'w5'} voice`}><Bubble tail={118} reach={66}>{t(stop.says)}</Bubble></Panel>
          <Panel cut="cl" className={`${flip ? 'w4' : 'w5'} truth`}><Bubble kind="shout">{t(stop.turn)}</Bubble></Panel>
        </div>
      </section>

      <section className="page lime" id="play"><PlayPanel stop={stop} /></section>

      <section className="page" id="proof">
        {inked ? (
          <>
            <h2>{t('How I solved it')}</h2>
            <ol className="hows">{stop.how.map((h, n) => <li key={h}><b aria-hidden="true">{n + 1}</b><p>{t(h)}</p></li>)}</ol>
            <h2>{t(stop.results ? 'What changed, in numbers' : 'In numbers')}</h2>
            <Numbers stop={stop} />
          </>
        ) : (
          <div className="blank">
            <h2>{t('This panel is still in pencil')}</h2>
            <p className="lead">{t('Solve the puzzle to ink it, or read it now.')}</p>
            <button type="button" className="btn big" onClick={() => finish(stop.id)}>{t('Ink it without playing')}</button>
          </div>
        )}
      </section>

      {inked && (
        <section className="page tone gain">
          <Street fresh={stop.id} act={stop.act} />
          <div>
            <p className="count">{t('Note {n}', { n: i + 1 })}</p>
            <h2>{t(stop.note.title)}</h2>
            <p className="lead">{t(stop.note.text)}</p>
            <p>{t('{n} of {all} places inked', { n: STOPS.filter((s) => done.includes(s.id)).length, all: STOPS.length })}</p>
          </div>
        </section>
      )}
      <section className="page">
        <h2>{t('Who is asking, and why')}</h2>
        <UserStory stop={stop} />
        <UseCases stop={stop} />
        <div className="cause"><h3>{t('Why it went wrong')}</h3><p>{t(stop.why)}</p></div>
      </section>
      <Link to={after ? `/story/${after.id}` : '/story/last'} className="next"><span>{t(after ? 'Next stop' : 'End of the line')}</span><b>{t(after ? after.place : 'The last page')}</b><em>{t(after ? after.scene : 'Six faults in one night. Bring your notes.')}</em></Link>
    </article>
  );
};

const StoryStop: React.FC = () => {
  const { id } = useParams();
  const stop = STOPS.find((s) => s.id === id);
  return stop ? <StoryWords tall><Chapter key={stop.id} stop={stop} /></StoryWords> : <NotFound />;
};
export default StoryStop;
