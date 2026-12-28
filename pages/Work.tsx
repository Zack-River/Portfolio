import React from 'react';
import { PAGES } from '../data/pages';
import { Link, useLanguage } from '../lib/i18n';
import { PROJECTS, type Project } from '../data/projects';
import { Panel } from '../components/art';
import { briefOf, hasStop } from '../data/story';
import { useDone } from '../lib/progress';
import Headline from '../components/story/Headline';
import { UserStory } from '../components/story/Record';
import StoryWords from '../components/story/StoryWords';
import { pictureOf } from '../lib/pictures';
import { usePage } from '../components/Layout';

const stopOf = (p: Project) => briefOf(p.id);

const Tile: React.FC<{ project: Project }> = ({ project: p }) => {
  const { t } = useLanguage();
  return (
  <li>
    <Link to={`/projects/${p.id}`} className="tile">
      <img {...pictureOf(p.image, '420px')} loading="lazy" alt="" />
      <h3>{t(p.title)}</h3>
      <p>{t(p.kind)}</p>
      <Headline stop={stopOf(p)} />
    </Link>
  </li>
  );
};

const All: React.FC = () => {
  const { t } = useLanguage();
  const done = useDone();
  usePage(...PAGES['/projects']);
  const lead = PROJECTS.filter((p) => p.lead);
  const rest = PROJECTS.filter((p) => !p.lead);
  return (
    <>
      <section className="head">
        <h1>{t('Work')}</h1>
        <p className="lead">{t('Products I built, alone and with teams, then the websites around them.')}</p>
      </section>
      <section className="page cases">
        {lead.map((p, i) => (
          <article key={p.id} className={`case ${i % 2 ? 'flip' : ''}`}>
            <Panel cut={i % 2 ? 'cl' : 'cr'}><img {...pictureOf(p.image, '800px')} {...(i ? { loading: 'lazy' as const } : { fetchpriority: 'high' })} alt={t(p.title)} /></Panel>
            <div>
              <h2>{t(p.title)}</h2>
              <p className="kind">{t(p.kind)}</p>
              <p>{t(p.summary)}</p>
              <UserStory stop={stopOf(p)} />
              <Headline stop={stopOf(p)} />
              <div className="go">
                {hasStop(p.id) && <Link to={`/story/${p.id}`} className="btn play-it">{t(done.includes(p.id) ? 'Play again' : 'Play this chapter')}</Link>}
                <Link to={`/projects/${p.id}`} className={hasStop(p.id) ? 'btn' : 'btn play-it'}>{t('Read the case')}</Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="page tone">
        <h2>{t('More products and systems')}</h2>
        <ul className="tiles two">{rest.filter((p) => p.group === 'product').map((p) => <Tile key={p.id} project={p} />)}</ul>
        <h2 className="sub">{t('Websites')}</h2>
        <ul className="tiles">{rest.filter((p) => p.group === 'website').map((p) => <Tile key={p.id} project={p} />)}</ul>
      </section>
      {rest.filter((p) => p.group === 'past').map((p) => (
        <section key={p.id} className="page cases">
          <h2>{t('Before this site')}</h2>
          <article className="case">
            <Panel cut="cr"><img {...pictureOf(p.image, '800px')} loading="lazy" alt={t(p.kind)} /></Panel>
            <div>
              <h3>{t(p.title)}</h3>
              <p className="kind">{t(p.kind)}</p>
              <p>{t(p.summary)}</p>
              <Headline stop={stopOf(p)} />
              <div className="go"><Link to={`/projects/${p.id}`} className="btn play-it">{t('Read the case')}</Link></div>
            </div>
          </article>
        </section>
      ))}
    </>
  );
};

const Work: React.FC = () => <StoryWords tall><All /></StoryWords>;
export default Work;
