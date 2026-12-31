import { CV, PROFILE, SITE, SKILLS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { projectTitle } from '../lib/titles';
import { pathIn, type Lang, type Translate } from '../lib/translate';

const PERSON = { '@id': `${SITE.url}/#person` };
const WEBSITE = { '@id': `${SITE.url}/#website` };

export interface Facts { path: string; lang: Lang; title: string; description: string; image: string; updated: string }

/** What each page is about, for search engines. Every fact here can also be read on the site. */
export function structuredData(page: Facts, t: Translate) {
  const at = (path: string) => SITE.url + pathIn(page.lang, path);
  const url = at(page.path);
  const project = PROJECTS.find((x) => page.path === `/projects/${x.id}`);
  const chapter = PROJECTS.find((x) => page.path === `/story/${x.id}`);

  const person = {
    '@type': 'Person', ...PERSON, name: PROFILE.realName, alternateName: [PROFILE.name, 'Abdallah Wageeh Ahmed', 'عبدالله وجيه'],
    url: `${SITE.url}/`, image: `${SITE.url}/art/zack-cover.jpg`, jobTitle: PROFILE.title, description: CV.summary,
    address: { '@type': 'PostalAddress', addressRegion: 'Greater Cairo', addressCountry: 'EG' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: CV.education.place },
    knowsLanguage: ['ar', 'en'],
    knowsAbout: [...new Set(['Backend development', 'Full-stack web development', ...SKILLS.slice(0, 4).flatMap(([, line]) => line.split(', '))])],
    sameAs: SITE.social.map((s) => s.url),
  };
  const website = {
    '@type': 'WebSite', ...WEBSITE, url: `${SITE.url}/`, name: PROFILE.name, alternateName: PROFILE.realName, inLanguage: ['en', 'ar'], publisher: PERSON,
  };
  const type = page.path === '/about' ? 'ProfilePage' : page.path === '/contact' ? 'ContactPage' : page.path === '/projects' ? 'CollectionPage' : 'WebPage';
  const trail: [string, string][] = page.path === '/' ? [] : [
    [PROFILE.name, '/'],
    ...(project ? [[t('Work'), '/projects']] : page.path.startsWith('/story/') ? [[t('Story'), '/story']] : []) as [string, string][],
    [project ? t(project.title) : page.title.split(' | ')[0], page.path],
  ];
  const webpage = {
    '@type': type, '@id': `${url}#page`, url, name: page.title, description: page.description, inLanguage: page.lang, isPartOf: WEBSITE, dateModified: page.updated,
    primaryImageOfPage: { '@type': 'ImageObject', url: page.image },
    ...(type === 'ProfilePage' ? { mainEntity: PERSON } : ['/', '/cv', '/contact'].includes(page.path) ? { about: PERSON } : {}),
    ...(trail.length && { breadcrumb: { '@id': `${url}#trail` } }),
  };

  const graph: object[] = [website, person, webpage];
  if (trail.length) graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#trail`, itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: at(path) })) });
  const work = project ?? chapter;
  if (work) {
    graph.push({
      '@type': 'Article', '@id': `${url}#article`, headline: project ? projectTitle(t, work).split(' | ')[0] : page.title.split(' | ')[0], description: page.description,
      image: page.image, author: { '@type': 'Person', ...PERSON, name: PROFILE.realName, url: `${SITE.url}/about` }, publisher: PERSON, inLanguage: page.lang, dateModified: page.updated,
      mainEntityOfPage: { '@id': `${url}#page` }, keywords: work.stack.join(', '),
      about: { '@type': 'CreativeWork', name: t(work.title), description: t(work.summary), ...(work.live && { url: work.live }) },
    });
    if (project?.repo) graph.push({ '@type': 'SoftwareSourceCode', name: t(project.title), codeRepository: project.repo, programmingLanguage: project.stack.includes('TypeScript') ? 'TypeScript' : undefined, isPartOf: { '@id': `${url}#article` } });
  }
  if (page.path === '/projects') graph.push({ '@type': 'ItemList', '@id': `${url}#list`, numberOfItems: PROJECTS.length, itemListElement: PROJECTS.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: t(x.title), url: at(`/projects/${x.id}`) })) });
  if (page.path === '/services') graph.push(...SERVICES.map((s) => ({ '@type': 'Service', name: t(s.title), description: t(s.text), serviceType: t(s.title), provider: PERSON, url })));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
