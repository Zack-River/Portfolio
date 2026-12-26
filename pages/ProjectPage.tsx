import React from 'react';
import { useParams } from 'react-router-dom';
import { Link, useLanguage } from '../lib/i18n';
import { PROJECTS, type Project } from '../data/projects';
import { Sheet, useLightbox, Zoom } from '../components/Lightbox';
import { usePage } from '../components/Layout';
import Record from '../components/story/Record';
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
    {children}
  </div>
  );
};

const Details: React.FC<{ project: Project }> = ({ project: p }) => {
  const { lang, t, list } = useLanguage();
  usePage(`${t(p.title)} | Zack River`, p.summary);
  const screens = p.screens.map((s) => ({ ...s, caption: t(s.caption) }));
  const kind = t(p.kind);
  const shots = [{ src: p.image, caption: t(p.title) + t(', ') + (lang === 'en' ? kind.toLowerCase() : kind) }, ...screens];
  const { open, viewer } = useLightbox(shots);
  const next = nextOf(p);
  const openSrc = (src: string) => open(Math.max(0, shots.findIndex((s) => s.src === src)));

  return (
    <article>
      <header className="head">
        <Link to="/projects" className="back">{t('All work')}</Link>
        <h1>{t(p.title)}</h1>
        <p className="lead">{t(p.summary)}</p>
        <ProjectLinks project={p} />
      </header>
      <div className="page project">
        <Zoom shot={shots[0]} onOpen={() => open(0)} eager caption={false} />
        <dl className="specs">
          <div><dt>{t('What it is')}</dt><dd>{kind}</dd></div>
          {p.role && <div><dt>{t('My part')}</dt><dd>{t(p.role)}</dd></div>}
          <div><dt>{t('Built with')}</dt><dd>{list(p.stack)}</dd></div>
          <div><dt>{t('Highlights')}</dt><dd><ul>{p.built.map((b) => <li key={b}>{t(b)}</li>)}</ul></dd></div>
        </dl>
        {p.chapters?.map((c) => (
          <section key={c.title} className={`chapter ${c.image ? '' : 'solo'}`}>
            <div><h2>{t(c.title)}</h2>{c.text.map((x) => <p key={x}>{t(x)}</p>)}</div>
            {c.image && <Zoom shot={{ src: c.image, caption: t(c.alt ?? c.title) }} onOpen={() => openSrc(c.image!)} caption={false} />}
          </section>
        ))}
        <Record id={p.id} />
        {p.screens.length > 0 && (
          <section>
            <h2>{t(p.tests ? 'From the report' : 'Every screen')}</h2>
            <Sheet shots={screens} onOpen={(i) => open(i + 1)} />
          </section>
        )}
        {p.tests && (
          <section>
            <h2>{t('{n} of the test cases', { n: p.tests.length })}</h2>
            <div className="trials">
              {p.tests.map((c) => (
                <details key={c.id} className="trial">
                  <summary><span>{c.id}</span> {t(c.title)}</summary>
                  <p>{t(c.text)}</p>
                  <ol>{c.steps.map((s) => <li key={s}>{t(s)}</li>)}</ol>
                  <p><b>{t('Expected:')}</b> {t(c.expected)}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
      <Link to={`/projects/${next.id}`} className="next"><span>{t('Next project')}</span><b>{t(next.title)}</b></Link>
      {viewer}
    </article>
  );
};

const ProjectPage: React.FC = () => {
  const { lang } = useLanguage();
  const { id } = useParams();
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return <NotFound />;
  return p.study ? <CaseStudy key={p.id} project={p} locale={lang} /> : <Details key={p.id} project={p} />;
};

export default ProjectPage;
