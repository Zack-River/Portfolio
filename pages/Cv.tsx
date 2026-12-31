import React from 'react';
import { PAGES } from '../data/pages';
import { Link, useLanguage } from '../lib/i18n';
import { CV, PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { usePage } from '../components/Layout';
import { cvUrl, linkNames } from '../lib/cv-links';

const Entry: React.FC<{ role: string; place?: string; period: string; note?: string; points?: string[]; certificate?: string }> = (e) => {
  const { lang, t } = useLanguage();
  return (
  <div className="entry">
    {/* The dates follow the title in the text, so software that reads the PDF keeps them together */}
    <div className="line"><h3>{t(e.role)}</h3><p className="when">{t(e.period)}</p></div>
    {e.place && <p className="where">{t(e.place)}</p>}
    {e.note && <p>{t(e.note)} {e.certificate && <a href={e.certificate} target="_blank" rel="noreferrer">{t('Certificate')}</a>}</p>}
    {e.points && <ul>{e.points.map((p) => <li key={p}>{linkNames(t(p), lang).map((x) => (x.url ? <a key={x.text} href={x.url}>{x.text}</a> : x.text))}</li>)}</ul>}
  </div>
  );
};

const Cv: React.FC = () => {
  const { lang, t, list } = useLanguage();
  usePage(...PAGES['/cv']);
  return (
    <>
      <section className="head cv-head">
        <p className="lead">{t('My CV, on one sheet. Take the PDF to read, or the Word file for a hiring system.')}</p>
        <div className="go">
          <a href={lang === 'ar' ? PROFILE.cvFileAr : PROFILE.cvFile} download className="btn big">{t('Download PDF')}</a>
          <a href={(lang === 'ar' ? PROFILE.cvFileAr : PROFILE.cvFile).replace('.pdf', '.docx')} download className="btn big ghost">{t('Word version')}</a>
          <Link to="/projects" className="btn big ghost">{t('See the work')}</Link>
        </div>
      </section>
      <div className="desk">
        <article className="cv">
          <header>
            <h1>{t(PROFILE.realName)}</h1>
            <p className="cv-title">{t(CV.title)}</p>
            <p className="cv-links">
              <span>{t(PROFILE.city)}</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <a href={`tel:${PROFILE.phone.replace(/ /g, '')}`} dir="ltr">{PROFILE.phone}</a>
              <a href={`https://${PROFILE.website}`}>{PROFILE.website}</a>
              <a href={`https://${PROFILE.linkedin}`}>{PROFILE.linkedin}</a>
              <a href={`https://${PROFILE.github}`}>{PROFILE.github}</a>
            </p>
          </header>
          <section><h2>{t('Summary')}</h2><p>{t(CV.summary)}</p></section>
          <section><h2>{t('Experience')}</h2>{CV.experience.map((e) => <Entry key={e.role} {...e} />)}</section>
          <section>
            <h2>{t('Projects')}</h2>
            {CV.projects.map(({ id, points }) => {
              const p = PROJECTS.find((x) => x.id === id)!;
              return (
                <div className="entry" key={id}>
                  <h3><a href={cvUrl(id, lang)}>{t(p.title)}</a>{t(', ')}{t(p.kind)}{p.repo && <> | <a href={p.repo}>GitHub</a></>}</h3>
                  <p className="where">{list(p.stack)}</p>
                  <ul>{points.map((x) => <li key={x}>{t(x)}</li>)}</ul>
                </div>
              );
            })}
          </section>
          <section>
            <h2>{t('Skills')}</h2>
            {CV.skills.map(([k, v]) => <p key={k}><b>{t(k)}{t(': ').trim()}</b> {list(v.split(', '))}</p>)}
          </section>
          <section><h2>{t('Education')}</h2><Entry {...CV.education} /></section>
          <section><h2>{t('Training and Certifications')}</h2>{CV.training.map((x) => <Entry key={x.place} {...x} />)}</section>
        </article>
      </div>
    </>
  );
};

export default Cv;
