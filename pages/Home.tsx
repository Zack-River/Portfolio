import React, { Suspense } from 'react';
import { PAGES } from '../data/pages';
import { Link, useLanguage } from '../lib/i18n';
import { HOME_FIRST, HOME_LEAD, HOME_WORK, VOICES } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { Bubble, Panel } from '../components/art';
import Cover from '../components/Cover';
import Day from '../components/Day';
import { VoiceNotes } from '../components/Sections';
import Keys from '../components/Keys';
import { pictureOf } from '../lib/pictures';
import { usePage } from '../components/Layout';

const Work: React.FC<{ id: string; cut?: string; at?: string; className?: string }> = ({ id, cut, at, className = '' }) => {
  const { t } = useLanguage();
  const project = PROJECTS.find((p) => p.id === id)!;
  return (
    <Panel cut={cut} className={`work ${className}`}>
      <Link to={`/projects/${id}`}>
        <img {...pictureOf(project.image, '800px')} style={{ objectPosition: at }} loading="lazy" alt="" />
        <span className="caption"><b>{t(project.title)}</b>{t(project.kind)}</span>
      </Link>
    </Panel>
  );
};

/** One project in ten seconds: what it is, whose work it was, and one measured fact. */
const First: React.FC<(typeof HOME_FIRST)[number]> = ({ id, mine, fact }) => {
  const { t } = useLanguage();
  const { title, kind, image } = PROJECTS.find((p) => p.id === id)!;
  return (
    <li>
      <Link to={`/projects/${id}`}>
        <img {...pictureOf(image, '430px')} loading="lazy" alt="" />
        <h3>{t(title)}</h3>
        <p><b>{t(kind)}</b></p>
        <p>{t(mine)}</p>
        <p className="fact"><strong>{t(fact[0])}</strong>{t(fact[1])}</p>
      </Link>
    </li>
  );
};

/** The client quote that stands beside the first three projects. */
const SAID = VOICES[1];

const Home: React.FC = () => {
  const { lang, t } = useLanguage();
  usePage(...PAGES['/']);
  return (
  <>
    <Cover />

    <Suspense fallback={null}>
    <section className="page firsts" id="first">
      <h2>{t('First, three things I built')}</h2>
      <p className="lead">{t('In a hurry? Start here. The story can wait.')}</p>
      <ul>{HOME_FIRST.map((p) => <First key={p.id} {...p} />)}</ul>
      <figure className="said">
        <blockquote>{t(SAID.text)}</blockquote>
        <figcaption><b>{t(SAID.name)}</b> ({t(SAID.about)}). {t('One of four client reviews on Mostaql, 5.0 out of 5.')}</figcaption>
      </figure>
      <Link to="/projects" className="btn big">{t('See all work')}</Link>
    </section>
    </Suspense>

    <dl className="now">
      <div><dt>{t('What is this?')}</dt><dd>{t('My portfolio, told as your first day at work with me.')}</dd></div>
      <div><dt>{t('What do I do?')}</dt><dd>{t('Five small jobs from real projects, and no meetings. If you get stuck, press “Show me the answer”. I will not tell anyone.')}</dd></div>
      <div><dt>{t('What do I get?')}</dt><dd>{t('A fair idea of how I work. The coffee is imaginary.')}</dd></div>
    </dl>

    {/* Each part wakes up on its own, so the page never freezes while it does */}
    <Suspense fallback={null}><Day /></Suspense>

    <Suspense fallback={null}>
    <section className="page night" id="works">
      <div className="desk-title"><h2>{t('Also on my desk')}</h2><Keys /></div>
      <div className="row"><Work id={HOME_LEAD} /></div>
      {[HOME_WORK.slice(0, 2), HOME_WORK.slice(2)].map((pair, r) => (
        <div className="row" key={r}>
          {pair.map(({ id, cut, at }, i) => <Work key={id} id={id} cut={cut} at={at} className={(r + i) % 2 ? 'w4' : 'w6'} />)}
        </div>
      ))}
      <Link to="/projects" className="btn big">{t('See all work')}</Link>
    </section>
    </Suspense>

    <Suspense fallback={null}>
    <section className="page" id="voices">
      <h2>{t('Do not take my word for it')}</h2>
      <p className="lead voices-from">{t('Word for word from my Mostaql profile, translated from Arabic: 5.0 out of 5 from four reviews.')}</p>
      <div className="voices">
        {VOICES.map((v) => (
          <figure key={v.name}>
            <Bubble tail={lang === 'ar' ? 68 : 112} reach={62}>{t(v.text)}</Bubble>
            <figcaption><img src={v.image} width="64" height="64" loading="lazy" alt="" /><span>{t(v.name)}<small>{t(v.about)}</small></span></figcaption>
          </figure>
        ))}
      </div>
      <VoiceNotes />
    </section>
    </Suspense>
  </>
  );
};

export default Home;
