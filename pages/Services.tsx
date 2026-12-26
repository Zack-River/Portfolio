import React from 'react';
import { PAGES } from '../data/pages';
import { Link, useLanguage } from '../lib/i18n';
import { SERVICES } from '../data/services';
import ProvedBy from '../components/story/ProvedBy';
import StoryWords from '../components/story/StoryWords';
import RequestPanel from '../components/RequestPanel';
import { usePage } from '../components/Layout';

const STEPS = [
  { name: 'Discovery', text: 'We agree on goals, limits and what success looks like before any code is written.' },
  { name: 'Architecture', text: 'I design the system and we settle the tools together.' },
  { name: 'Build', text: 'Work arrives in small pieces every week, so you always see where it stands.' },
  { name: 'Launch', text: 'Deployment, monitoring, documentation and support after release.' },
];

const Services: React.FC = () => {
  const { t } = useLanguage();
  usePage(...PAGES['/services']);
  return (
    <>
      <section className="head">
        <h1>{t('Services')}</h1>
        <p className="lead">{t('What I build, and what is included when I build it.')}</p>
      </section>
      <section className="page">
        <ul className="do offers">
          {SERVICES.map((s) => (
            <li key={s.title}>
              <svg viewBox="0 0 200 160" aria-hidden="true">{s.art}</svg>
              <h2>{t(s.title)}</h2>
              <p>{t(s.text)}</p>
              <ul>{s.includes.map((x) => <li key={x}>{t(x)}</li>)}</ul>
              <StoryWords><ProvedBy service={s.title} /></StoryWords>
              <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="btn">{t('Ask about this')}<span className="sr-only">{t(': ')}{t(s.title)}</span></Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="page" id="build">
        <h2>{t('See a backend say no')}</h2>
        <p className="lead">{t('Send a request through Streamflow, my music platform, and see who gets past the guards.')}</p>
        <RequestPanel />
        <p className="note">{t('A simplified model of the real request path.')}</p>
      </section>
      <section className="page tone">
        <h2>{t('How a project runs')}</h2>
        <ol className="stages">
          {STEPS.map((s) => <li key={s.name} className="tile"><h3>{t(s.name)}</h3><p>{t(s.text)}</p></li>)}
        </ol>
      </section>
    </>
  );
};

export default Services;
