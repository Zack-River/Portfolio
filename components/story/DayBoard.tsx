import React from 'react';
import { STOPS } from '../../data/story';
import { Link, useLanguage } from '../../lib/i18n';
import { useDone } from '../../lib/progress';
import Headline from './Headline';
import PlayPanel from './PlayPanel';
import StoryWords from './StoryWords';

const Result: React.FC<{ id: string; children: string }> = ({ id, children }) => {
  const { t } = useLanguage();
  return (
    <div className="payoff">
      <p>{children}</p>
      <Headline stop={STOPS.find((s) => s.id === id)!} />
      <Link to={`/story/${id}`} className="btn">{t('How I really did it')}</Link>
    </div>
  );
};

/** The real result of a project, after its job is done. */
export const Payoff: React.FC<{ id: string; children: string }> = (props) => <StoryWords><Result {...props} /></StoryWords>;

const Board: React.FC<{ id: string; after: string }> = ({ id, after }) => {
  const { t } = useLanguage();
  const done = useDone().includes(id);
  const stop = STOPS.find((s) => s.id === id)!;
  return (
    <>
      <p className="lead job">{t(stop.game.goal)}</p>
      <PlayPanel stop={stop} bare />
      {done && <Result id={id}>{t(after)}</Result>}
    </>
  );
};

/** One puzzle of the day, with its real result once it is solved. */
const DayBoard: React.FC<{ id: string; after: string }> = (props) => <StoryWords><Board {...props} /></StoryWords>;
export default DayBoard;
