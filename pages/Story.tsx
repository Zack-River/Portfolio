import React from 'react';
import { PAGES } from '../data/pages';
import { STOPS } from '../data/story';
import { Link, useLanguage } from '../lib/i18n';
import { startOver, useDone } from '../lib/progress';
import { usePage } from '../components/Layout';
import { FocusLines } from '../components/art';
import Street from '../components/story/Street';
import StoryWords from '../components/story/StoryWords';
import Track from '../components/story/Track';

const Map: React.FC = () => {
  const { t } = useLanguage();
  usePage(...PAGES['/story']);
  const done = useDone();
  const count = STOPS.filter((s) => done.includes(s.id)).length;
  const next = STOPS.find((s) => !done.includes(s.id));
  return (
    <>
      <section className="story-cover">
        <FocusLines cx={72} cy={40} inner={34} count={80} weight={1.2} seed={11} />
        <div className="words">
          <h1>{t('The unfinished page')}</h1>
          <p className="lead">{t('A manga you finish by playing. This street is still in pencil. Each of the thirteen stops is a project with one real problem. Solve it, and that place gets its ink.')}</p>
          <p className="caption">{t('{n} of {all} places inked', { n: count, all: STOPS.length })}</p>
          <div className="go">
            <Link to={next ? `/story/${next.id}` : '/story/last'} className="btn big">{t(!count ? 'Start at the first stop' : next ? 'Continue the story' : 'Go to the last page')}</Link>
            <a href="#line" className="btn big ghost">{t('Choose a stop')}</a>
          </div>
        </div>
        <Street />
      </section>
      <section className="page" id="line">
        <h2>{t('Thirteen stops')}</h2>
        <p className="lead">{t('Take them in order and each idea builds on the one before. Or jump in anywhere. Every puzzle can show you its answer.')}</p>
        <Track />
        <div className="go map-end">
          <Link to="/story/last" className="btn big">{t('The last page')}</Link>
          {count > 0 && <button type="button" className="btn" onClick={startOver}>{t('Back to pencil')}</button>}
        </div>
        <p className="note">{t('The systems, the problems and the numbers are real. The people in the panels are drawn from the use cases, and the puzzles are simplified models.')}</p>
      </section>
    </>
  );
};

const Story: React.FC = () => <StoryWords tall><Map /></StoryWords>;
export default Story;
