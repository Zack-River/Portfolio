import React from 'react';
import { useParams } from 'react-router-dom';
import { Link, useLanguage } from '../lib/i18n';
import { PROJECTS, type Project } from '../data/projects';
import { usePage } from '../components/Layout';
import CaseStudy from './CaseStudy';

export const NotFound: React.FC = () => {
  const { t } = useLanguage();
  usePage('Page not found | Zack River', 'This page does not exist.');
  return (
    <section className="head tall">
      <h1>{t('This page was never drawn')}</h1>
      <p className="lead">{t('The link may be old.')}</p>
      <div className="go">
        <Link to="/projects" className="btn big">{t('See all work')}</Link>
        <Link to="/" className="btn big ghost">{t('Start from the cover')}</Link>
      </div>
    </section>
  );
};

export const nextOf = (p: Project) => PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

export const ProjectLinks: React.FC<{ project: Project; children?: React.ReactNode }> = ({ project: p, children }) => {
  const { t } = useLanguage();
  return (
  <div className="go">
    {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn big">{t('Open the live site')}</a>}
    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="btn big ghost">{t('View the code')}</a>}
    {p.docker && <a href={p.docker} target="_blank" rel="noreferrer" className="btn big ghost">{t('Run it with Docker')}</a>}
    {children}
  </div>
  );
};

const ProjectPage: React.FC = () => {
  const { lang } = useLanguage();
  const { id } = useParams();
  const p = PROJECTS.find((x) => x.id === id);
  return p ? <CaseStudy key={p.id} project={p} locale={lang} /> : <NotFound />;
};

export default ProjectPage;
