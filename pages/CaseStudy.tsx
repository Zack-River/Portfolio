import React, { useEffect, useState } from 'react';
import { Link, useLanguage } from '../lib/i18n';
import { loadStudy, VISUALS, type Locale, type Section, type Study } from '../data/caseStudy';
import type { Project, Shot, TestCase } from '../data/projects';
import { projectTitle } from '../lib/titles';
import { briefOf, hasStop, type Brief } from '../data/story';
import { Bubble, FocusLines } from '../components/art';
import { Numbers, UseCases, UserStory } from '../components/story/Record';
import StoryWords from '../components/story/StoryWords';
import { Sheet, useLightbox, Zoom } from '../components/Lightbox';
import Film from '../components/Film';
import { usePage } from '../components/Layout';
import { nextOf, ProjectLinks } from './ProjectPage';

const list = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const heading = (s: Section) => s.title ?? s.titleLines?.join(' ') ?? '';

/** One line of arrows becomes a strip of steps. Several lines become rows, label first. */
const Flow: React.FC<{ flow: string | string[] }> = ({ flow }) => {
  const lines = list(flow);
  const cut = (l: string) => l.split(/\s*[→←]\s*/);
  if (lines.length === 1) {
    return <ol className="steps" dir={/[\u0600-\u06ff]/.test(lines[0]) ? undefined : 'ltr'}>{cut(lines[0]).map((s) => <li key={s}>{s}</li>)}</ol>;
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

/** How many results go to the top of the page. Facts fill the rest of the four places. */
const gainsOnTop = (stop: Brief) => Math.min(stop.results?.length ?? 0, stop.facts ? 2 : 3);

/** The few numbers worth reading first. The method and the rest are further down. */
const Glance: React.FC<{ stop: Brief }> = ({ stop }) => {
  const { t } = useLanguage();
  const gains = (stop.results ?? []).slice(0, gainsOnTop(stop));
  const facts = (stop.facts ?? []).slice(0, 4 - gains.length);
  return (
    <section>
      <dl className="glance">
        {gains.map((r) => <div key={r.label}><dt>{t(r.label)}</dt><dd><b dir="ltr">{r.after}</b> <span>{t(stop.compared ? 'Simple rule' : 'Before')} <bdi dir="ltr">{r.before}</bdi></span></dd></div>)}
        {facts.map(([n, what]) => <div key={what}><dt>{t(what)}</dt><dd><b dir="auto">{t(n)}</b></dd></div>)}
      </dl>
      <p className="glance-note">{stop.waiting && <>{t('Measured on my improved copy, which is not on the live site yet.')} </>}<a href="#numbers">{t(stop.results ? 'How I measured' : 'Behind the numbers')}</a></p>
    </section>
  );
};

const Tests: React.FC<{ tests: TestCase[] }> = ({ tests }) => {
  const { t } = useLanguage();
  return (
    <section>
      <h2>{t('{n} of the test cases', { n: tests.length })}</h2>
      <div className="trials">
        {tests.map((c) => (
          <details key={c.id} className="trial">
            <summary><span>{c.id}</span> {t(c.title)}</summary>
            <p>{t(c.text)}</p>
            <ol>{c.steps.map((x) => <li key={x}>{t(x)}</li>)}</ol>
            <p><b>{t('Expected:')}</b> {t(c.expected)}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

const Reader: React.FC<{ study: Study; project: Project; locale: Locale }> = ({ study, project, locale }) => {
  const { project: info, sections, gallery } = study;
  const { t, list: joined } = useLanguage();
  const art = VISUALS[project.id];
  const stop = briefOf(project.id);
  const name = t(project.title);
  usePage(projectTitle(t, project), info.metaDescription);

  const hero: Shot = { src: project.image, caption: `${name}${t(', ')}${locale === 'en' ? project.kind.toLowerCase() : t(project.kind)}` };
  const picture = (s: Section): Shot | undefined => {
    const src = art?.sections[s.id] ?? s.primaryImage;
    return src && src !== hero.src ? { src, caption: s.imageSubtitle ?? s.imageAlt ?? heading(s) } : undefined;
  };
  // Abjad has no screens of its own list, so its case study names the pictures
  const screens: Shot[] = project.screens.length
    ? project.screens.map((x) => ({ ...x, caption: t(x.caption) }))
    : (gallery?.items ?? []).map((caption, i) => ({ src: art.gallery[i], caption }));
  const inline = sections.map(picture).filter((x): x is Shot => !!x);
  const shots = [hero, ...inline, ...screens].filter((x, i, all) => all.findIndex((y) => y.src === x.src) === i);
  const { open, viewer } = useLightbox(shots);
  const show = (src: string) => open(shots.findIndex((x) => x.src === src));
  const now = useCurrent(sections.map((s) => `c-${s.id}`));
  const next = nextOf(project);
  const more = stop.facts?.slice(4 - gainsOnTop(stop));
  const role = info.role.length ? joined(info.role) : project.role && t(project.role);

  return (
    <article className="study">
      <header className="head">
        <Link to="/projects" className="back">{t('All work')}</Link>
        <h1>{name}</h1>
        <p className="lead">{info.subtitle}</p>
        <ProjectLinks project={project}>
          {hasStop(project.id) && <Link to={`/story/${project.id}`} className="btn big ghost">{t('Play this chapter')}</Link>}
        </ProjectLinks>
      </header>

      <div className="page project">
        <Glance stop={stop} />
        <Zoom shot={hero} onOpen={() => open(0)} eager caption={false} />
        <dl className="specs">
          <div><dt>{t('What it is')}</dt><dd>{t(stop.what)}</dd></div>
          {role && <div><dt>{t('My part')}</dt><dd>{role}</dd></div>}
          <div><dt>{t('Built with')}</dt><dd>{joined(info.coreStack)}</dd></div>
          <div><dt>{t('Highlights')}</dt><dd><ul>{project.built.map((x) => <li key={x}>{t(x)}</li>)}</ul></dd></div>
          {project.credit && <div><dt>{t('The 3D robot')}</dt><dd><a href={project.credit.href} dir="ltr">{project.credit.name}</a> · <a href={project.credit.terms} dir="ltr">{project.credit.licence}</a> · {t('Compressed for the web')}</dd></div>}
        </dl>

        <section>
          <h2>{t('Who it is for')}</h2>
          <UserStory stop={stop} />
          <UseCases stop={stop} />
        </section>

        {project.film && <section>
          <h2>{t('Watch it work')}</h2>
          <Film film={project.film} />
        </section>}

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
              const image = shot && <Zoom shot={shot} onOpen={() => show(shot.src)} caption={shot.caption !== heading(s)} />;
              if (s.turn || s.id === art?.turn) {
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

        <section id="numbers">
          <h2>{t(stop.results ? 'What changed, in numbers' : 'Behind the numbers')}</h2>
          <Numbers stop={{ ...stop, facts: more?.length ? more : undefined }} />
        </section>

        <aside className="keep">
          <p>{t('The idea to keep')}</p>
          <h2>{t(stop.note.title)}</h2>
          <p>{t(stop.note.text)}</p>
        </aside>

        {project.tests && <Tests tests={project.tests} />}

        <section>
          <h2>{t(project.tests ? 'From the report' : project.allScreens ? 'Some of the screens' : 'Every screen')}</h2>
          <Sheet shots={screens} onOpen={(i) => show(screens[i].src)} />
          {project.allScreens && <p className="all-screens"><a className="btn big ghost" href={project.allScreens.href}>{t('See all {n} screens', { n: project.allScreens.count })}</a></p>}
        </section>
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
  return <StoryWords><Reader study={study} project={project} locale={locale} /></StoryWords>;
};

export default CaseStudy;
