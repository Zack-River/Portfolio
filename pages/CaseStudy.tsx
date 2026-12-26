import React, { useEffect, useState } from 'react';
import { Link, useLanguage } from '../lib/i18n';
import { loadStudy, VISUALS, type Locale, type Section, type Study } from '../data/caseStudy';
import type { Project, Shot } from '../data/projects';
import { Bubble, FocusLines } from '../components/art';
import Record from '../components/story/Record';
import { Sheet, useLightbox, Zoom } from '../components/Lightbox';
import { usePage } from '../components/Layout';
import { nextOf, ProjectLinks } from './ProjectPage';

const list = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const heading = (s: Section) => s.title ?? s.titleLines?.join(' ') ?? '';

/** One line of arrows becomes a strip of steps. Several lines become rows, label first. */
const Flow: React.FC<{ flow: string | string[] }> = ({ flow }) => {
  const lines = list(flow);
  const cut = (l: string) => l.split(/\s*[→←]\s*/);
  if (lines.length === 1) {
    return <ol className="steps" dir="ltr">{cut(lines[0]).map((s) => <li key={s}>{s}</li>)}</ol>;
  }
  return (
    <dl className="specs small">
      {lines.map((l) => { const [head, ...rest] = cut(l); return <div key={l}><dt>{head}</dt><dd>{rest.join(', ')}</dd></div>; })}
    </dl>
  );
};

/** Follows the reader: which chapter is on screen now. */
function useCurrent(ids: string[]) {
  const [now, setNow] = useState(ids[0]);
  const key = ids.join();
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setNow(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    key.split(',').forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, [key]);
  return now;
}

const Reader: React.FC<{ study: Study; project: Project; locale: Locale }> = ({ study, project, locale }) => {
  const { project: info, sections, gallery } = study;
  const { t, list: joined } = useLanguage();
  const ar = locale === 'ar';
  const art = VISUALS[project.id];
  usePage(`${info.title} | Zack River`, info.metaDescription);

  const picture = (s: Section): Shot | undefined => {
    const src = art?.sections[s.id] ?? (s.primaryImage?.startsWith('/') ? s.primaryImage : undefined);
    return src ? { src, caption: s.imageSubtitle ?? s.imageAlt ?? heading(s) } : undefined;
  };
  const extra: Shot[] = gallery.items.flatMap((item, i) => {
    const src = typeof item === 'string' ? art?.gallery[i] : item.src;
    const caption = typeof item === 'string' ? item : item.caption ?? item.alt;
    return src ? [{ src, caption }] : [];
  });
  const inline = sections.map(picture).filter((x): x is Shot => !!x);
  const shots = [{ src: info.heroImage, caption: info.heroImageAlt }, ...inline, ...extra];
  const { open, viewer } = useLightbox(shots);
  const now = useCurrent(sections.map((s) => `c-${s.id}`));
  const next = nextOf(project);
  const role = info.role.length ? info.role.join(ar ? '، ' : ', ') : project.role && t(project.role);

  return (
    <article className="study" lang={locale} dir={info.direction}>
      <header className="head">
        <Link to="/projects" className="back">{t('All work')}</Link>
        <h1>{info.title}</h1>
        <p className="lead">{info.subtitle}</p>
        <ProjectLinks project={project} />
      </header>

      <div className="page project">
        <Zoom shot={shots[0]} onOpen={() => open(0)} eager caption={false} />
        <dl className="specs">
          {role && <div><dt>{t('My part')}</dt><dd>{role}</dd></div>}
          <div><dt>{t('Built with')}</dt><dd>{joined(list(info.coreStack))}</dd></div>
        </dl>

        <div className="reader">
          <nav className="contents" aria-label={t('In this case')}>
            <p>{t('In this case')}</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}><a href={`#c-${s.id}`} aria-current={now === `c-${s.id}` ? 'true' : undefined}>{heading(s)}</a></li>
              ))}
            </ol>
          </nav>

          <div className="chapters">
            {sections.map((s) => {
              const shot = picture(s);
              const image = shot && <Zoom shot={shot} onOpen={() => open(1 + inline.findIndex((x) => x.src === shot.src))} caption={shot.caption !== heading(s)} />;
              if (s.id === art?.turn) {
                return (
                  <section key={s.id} id={`c-${s.id}`} className="turning">
                    <div className="burst">
                      <FocusLines cx={50} cy={50} inner={42} count={90} weight={1.2} seed={11} later />
                      <Bubble kind="shout"><h2>{heading(s)}</h2></Bubble>
                    </div>
                    {s.paragraphs?.map((x) => <p key={x}>{x}</p>)}
                    {image}
                  </section>
                );
              }
              return (
                <section key={s.id} id={`c-${s.id}`}>
                  <h2>{heading(s)}</h2>
                  {s.intro && <p>{s.intro}</p>}
                  {s.paragraphs?.map((x) => <p key={x}>{x}</p>)}
                  {s.flow && <Flow flow={s.flow} />}
                  {s.experiments?.map((x) => (
                    <div className="experiment" key={x.title ?? x.problem}>
                      <h3>{x.title ?? x.problem}</h3>
                      <dl className="specs small">
                        {x.title && <div><dt>{t('Problem')}</dt><dd>{x.problem}</dd></div>}
                        <div><dt>{t('Idea')}</dt><dd>{x.idea}</dd></div>
                        <div><dt>{t('Why it made sense')}</dt><dd>{x.whyItSeemedReasonable}</dd></div>
                        <div><dt>{t('What failed')}</dt><dd>{x.whatFailed}</dd></div>
                        <div className="learned"><dt>{t('What it taught me')}</dt><dd>{x.whatWeLearned}</dd></div>
                      </dl>
                    </div>
                  ))}
                  {s.evidence && <ul className="evidence">{list(s.evidence).map((x) => <li key={x}>{x}</li>)}</ul>}
                  {s.chips && <ul className="evidence">{s.chips.map((x) => <li key={x}>{x}</li>)}</ul>}
                  {image}
                </section>
              );
            })}
          </div>
        </div>

        <Record id={project.id} />

        {extra.length > 0 && (
          <section>
            <h2>{gallery.title}</h2>
            <Sheet shots={extra} onOpen={(i) => open(1 + inline.length + i)} />
          </section>
        )}
      </div>
      <Link to={`/projects/${next.id}`} className="next"><span>{t('Next project')}</span><b>{t(next.title)}</b></Link>
      {viewer}
    </article>
  );
};

const studies = new Map<string, Study>();

const CaseStudy: React.FC<{ project: Project; locale: Locale }> = ({ project, locale }) => {
  const key = `${project.id}.${locale}`;
  const study = studies.get(key);
  // Throwing the promise tells React to wait for it, in the browser and while the site is built
  if (!study) throw loadStudy(project.id, locale).then((s) => { studies.set(key, s); }, () => new Promise(() => {}));
  return <Reader study={study} project={project} locale={locale} />;
};

export default CaseStudy;
