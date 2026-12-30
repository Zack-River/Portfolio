import React from 'react';
import type { Brief } from '../../data/story';
import { useLanguage } from '../../lib/i18n';

/** The one number of a project: before and after, or a fact when nothing was compared. */
const Headline: React.FC<{ stop: Brief }> = ({ stop }) => {
  const { t } = useLanguage();
  const r = stop.results?.[0];
  if (r) {
    const top = Math.max(...r.bars);
    return (
      <div className="headline">
        <p><s dir="ltr"><span className="sr-only">{t(stop.compared ? 'Simple rule' : 'Before')} </span>{r.before}</s> <b dir="ltr"><span className="sr-only">{t(stop.compared ? 'This app' : 'After')} </span>{r.after}</b></p>
        <div aria-hidden="true"><i style={{ width: `${(r.bars[0] / top) * 100}%` }} /><i className="hot" style={{ width: `${(r.bars[1] / top) * 100}%` }} /></div>
        <small>{t(r.label)}{stop.compared && t(', against the simple rule')}{stop.waiting && <>{t('. ')}{t('Measured, not live yet.')}</>}</small>
      </div>
    );
  }
  const [n, what] = stop.facts![0];
  return <div className="headline"><p><b dir="auto">{t(n)}</b></p><small>{t(what)}</small></div>;
};
export default Headline;
