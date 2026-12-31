import React from 'react';
import { PAGES } from '../data/pages';
import { Link, useLanguage } from '../lib/i18n';
import { CV, SKILLS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { QUESTIONS } from '../data/questions';
import { Habits } from '../components/Mind';
import Process from '../components/Process';
import { Panel } from '../components/art';
import { Road } from '../components/Sections';
import { usePage } from '../components/Layout';

const About: React.FC = () => {
  const { t, list } = useLanguage();
  usePage(...PAGES['/about']);
  return (
    <>
      <section className="head">
        <h1>{t('About me')}</h1>
        <p className="lead">{t('I am Abdallah Wageeh. Most people meet me as Zack River.')}</p>
      </section>
      <section className="page">
        <div className="split about">
          <Panel cut="cr"><picture><source type="image/avif" srcSet="/art/zack-about.avif" /><img src="/art/zack-ink-sm.webp" width="760" height="1140" {...{ fetchpriority: 'high' }} alt={t('Zack River as a manga character, hand to mouth, thinking by a train window')} /></picture></Panel>
          <div className="prose">
            <h2>{t('The person behind the panels')}</h2>
            <figure className="photo">
              <img src="/art/abdallah-portrait.webp" width="640" height="640" alt={t('Photo of Abdallah Wageeh, smiling, with dark curly hair and a black shirt and jacket')} />
              <figcaption>{t('Me, without the ink.')}</figcaption>
            </figure>
            <p>{t('I am a software engineer in Greater Cairo, and backends are where I am happiest: the data model, the rules about who may do what, and the jobs that run when nobody is looking.')}</p>
            <p>{t('I also design and build the screens. It keeps me honest, because every decision in the backend is eventually something a person has to wait for, read or press.')}</p>
            <p>{t('I studied computer science, and I have been freelancing since 2025. Along the way I have built {n} projects you can read about here, from an Arabic calligraphy studio to a music platform.', { n: PROJECTS.filter((p) => p.group !== 'past').length })}</p>
            <div className="go">
              <Link to="/cv" className="btn big">{t('Read my CV')}</Link>
              <Link to="/contact" className="btn big ghost">{t('Write to me')}</Link>
            </div>
          </div>
        </div>
      </section>
      <Habits />
      <Process />
      <Road />
      <section className="page" id="questions">
        <h2>{t('Quick answers')}</h2>
        <dl className="specs">
          {QUESTIONS.map((q) => <div key={q.ask}><dt>{t(q.ask)}</dt><dd>{t(q.answer)}{q.link && <> <Link to={q.link[0]}>{t(q.link[1])}</Link></>}</dd></div>)}
        </dl>
      </section>
      <section className="page tone" id="skills">
        <h2>{t('What I work with')}</h2>
        <dl className="specs sheeted">{SKILLS.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{list(v.split(', '))}</dd></div>)}</dl>
      </section>
      <section className="page">
        <h2>{t('Education and training')}</h2>
        <ul className="papers">
          {([CV.education, ...CV.training] as { role: string; place: string; period: string; note: string; certificate?: string }[]).map((e) => (
            <li key={e.place} className="tile">
              <span>{t(e.period)}</span>
              <h3>{t(e.role)}</h3>
              <p className="where">{t(e.place)}</p>
              <p>{t(e.note)}</p>
              {e.certificate && <a href={e.certificate} target="_blank" rel="noreferrer" className="btn" aria-label={t('Certificate from {place}', { place: t(e.place) })}>{t('See the certificate')}</a>}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default About;
