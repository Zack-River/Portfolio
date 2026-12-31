import fs from 'fs';
import crypto from 'crypto';
import path from 'path';
import postcss from 'postcss';
import { fileURLToPath, pathToFileURL } from 'url';
import AR from '../data/ar';
import { PAGES } from '../data/pages';
import { CV, SKILLS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import STORY_AR from '../data/story.ar';
import { STOPS } from '../data/story';
import { projectTitle } from '../lib/titles';
import { writePlainText } from './plain-text';
import { structuredData } from './structured-data';
import { missing as missingHere, pathIn, translator, type Lang } from '../lib/translate';

/**
 * Runs after `vite build`. Writes one HTML file for each address, with its own title, description,
 * link preview and the page itself, drawn by the same code as in the browser. Visitors and search engines
 * read it at once, and the scripts are only asked for after that.
 */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const BUNDLE = path.join(ROOT, 'node_modules/.cache/site-server/entry-server.js');
const SITE_URL = 'https://www.zackriver.com';

interface Page {
  /** The address without its language. */
  path: string;
  lang: Lang;
  title: string;
  description: string;
  /** The file in pages/ that draws it. */
  code: string;
  image?: string;
  article?: boolean;
  /** Another form of the same page, as plain text. */
  text?: string;
  /** Pictures on the page, for picture search. */
  pictures?: string[];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Every page in one language. `code` is the file that holds the page, so its script can be asked for early. */
const words = { en: translator(), ar: translator({ ...AR, ...STORY_AR }) };
function pagesIn(lang: Lang): Page[] {
  const t = words[lang];
  const plain: [keyof typeof PAGES, string][] = [
    ['/', 'Home'], ['/projects', 'Work'], ['/services', 'Services'], ['/about', 'About'], ['/cv', 'Cv'], ['/contact', 'Contact'], ['/story', 'Story'], ['/story/last', 'StoryLast'],
  ];
  const pages: Page[] = plain.map(([path, code]) => ({ path, lang, code, title: t(PAGES[path][0]), description: t(PAGES[path][1]) }));
  for (const s of STOPS) {
    const project = PROJECTS.find((x) => x.id === s.id)!;
    pages.push({ path: `/story/${s.id}`, lang, code: 'StoryStop', image: `/previews/${s.id}.jpg`, article: true, title: `${t(s.place)} | ${t(project.title)} | Zack River`, description: t(s.what) });
  }
  for (const x of PROJECTS) {
    const study = JSON.parse(fs.readFileSync(path.join(ROOT, `data/content/${x.id}/content.${lang}.json`), 'utf-8')).project;
    pages.push({
      path: `/projects/${x.id}`, lang, code: 'ProjectPage', image: `/previews/${x.id}.jpg`, article: true, text: `${pathIn(lang, `/projects/${x.id}`)}.md`,
      pictures: [...new Set([x.image, ...x.screens.map((s) => s.src)])], title: projectTitle(t, x), description: study.metaDescription,
    });
  }
  return pages;
}

const { draw, missing } = await import(pathToFileURL(BUNDLE).href) as typeof import('../entry-server');
const manifest = JSON.parse(fs.readFileSync(path.join(DIST, '.vite/manifest.json'), 'utf-8')) as Record<string, { file: string; imports?: string[] }>;

/** Every script a page starts with, so they arrive together. */
function scriptsOf(page: Page) {
  const found = new Set<string>();
  const add = (key: string) => {
    if (found.has(key)) return;
    found.add(key);
    manifest[key].imports?.forEach(add);
  };
  // A page whose code is shared with another file is listed under its own name with a mark in front
  const code = manifest[`pages/${page.code}.tsx`] ? `pages/${page.code}.tsx` : Object.keys(manifest).find((key) => key.startsWith(`_${page.code}-`))!;
  const study = `data/content/${page.path.split('/').pop()}/content.${page.lang}.json`;
  ['index.html', code].forEach(add);
  if (manifest[study]) add(study);
  if (page.lang === 'ar') {
    add('components/ArabicLayout.tsx');
    if ([...found].some((key) => key.startsWith('_StoryWords-'))) add('components/story/ArabicWords.tsx');
  }
  return [...found].map((key) => `/${manifest[key].file}`);
}

/** The fonts at the top of a page are asked for early. The home page leaves more room for its large drawing. */
const FONTS = { en: ['plex-sans', 'reggae-one'], ar: ['plex-arabic-400', 'lalezar-arabic'] };
const fontsOf = (page: Page) =>
  // The CV is set in the plain Arabic letters. Coming late, they would move every line under the reader.
  page.lang === 'ar' && page.path === '/cv' ? ['plex-arabic-400', 'plex-arabic-700'] : FONTS[page.lang].slice(0, page.path === '/' && page.lang === 'en' ? 1 : 2);

const pages = [...pagesIn('en'), ...pagesIn('ar')];
const urlOf = (lang: Lang, path: string) => SITE_URL + pathIn(lang, path);

/**
 * The day the words of a page last changed. Search engines stop trusting dates that move with every build,
 * so data/updated.json remembers what each page said. Commit it with the change.
 */
const UPDATED = path.join(ROOT, 'data/updated.json');
const before: Record<string, [string, string]> = fs.existsSync(UPDATED) ? JSON.parse(fs.readFileSync(UPDATED, 'utf-8')) : {};
const updated: Record<string, [string, string]> = {};
const today = new Date().toISOString().slice(0, 10);
function updatedOf(page: Page, body: string) {
  const address = pathIn(page.lang, page.path);
  const says = crypto.createHash('sha1').update(page.title + page.description + body.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')).digest('hex').slice(0, 12);
  updated[address] = before[address]?.[0] === says ? before[address] : [says, today];
  return updated[address][1];
}

function render(base: string, page: Page, body: string) {
  const url = urlOf(page.lang, page.path);
  const put = (html: string, pattern: RegExp, value: string) => {
    if (!pattern.test(html)) throw new Error(`index.html has no ${pattern}`);
    return html.replace(pattern, () => value);
  };
  const tag = (html: string, kind: string, name: string, value: string) =>
    put(html, new RegExp(`<meta ${kind}="${name}"[^>]*>`), `<meta ${kind}="${name}" content="${esc(value)}" />`);

  let html = put(base, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = tag(html, 'name', 'description', page.description);
  html = tag(html, 'property', 'og:title', page.title);
  html = tag(html, 'property', 'og:description', page.description);
  html = tag(html, 'property', 'og:url', url);
  if (page.article) html = tag(html, 'property', 'og:type', 'article');
  if (page.image) html = tag(html, 'property', 'og:image', SITE_URL + page.image);
  html = tag(html, 'property', 'og:image:alt', page.title);
  if (page.lang === 'ar') html = tag(html, 'property', 'og:locale', 'ar_EG');
  html = put(html, /<!--facts-->/, `<script type="application/ld+json">${structuredData({ ...page, image: SITE_URL + (page.image ?? '/art/zack-cover.jpg'), updated: updatedOf(page, body) }, words[page.lang])}</script>`);
  if (page.text) html = html.replace('</head>', () => `<link rel="alternate" type="text/markdown" href="${page.text}" /></head>`);
  html = put(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = html.replace('</head>', () => `${(['en', 'ar'] as const).map((l) => `<link rel="alternate" hreflang="${l}" href="${urlOf(l, page.path)}" />`).join('')}<link rel="alternate" hreflang="x-default" href="${urlOf('en', page.path)}" /></head>`);
  if (page.lang === 'ar') html = put(html, /<html lang="en" dir="ltr"/, '<html lang="ar" dir="rtl"');
  html = html.replace('</title>', () => `</title>${fontsOf(page).map((f) => `<link rel="preload" href="/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin />`).join('')}`);
  html = put(html, /<!--style-->/, `<style>${styleOf(body, page.lang)}</style>`);
  html = put(html, /<div id="root"><!--page--><\/div>/, `<div id="root" data-path="${pathIn(page.lang, page.path)}">${body}</div>`);
  return html.replace('</body>', () => `${wake(scriptsOf(page))}</body>`);
}

const indexPath = path.join(DIST, 'index.html');
let base = fs.readFileSync(indexPath, 'utf-8');

// The rules a page needs at first go inside it, so the first paint waits for no other file.
// The full stylesheet follows with the scripts.
const [, sheet] = base.match(/<link[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/)!;
const styles = postcss.parse(fs.readFileSync(path.join(DIST, sheet), 'utf-8'));
base = base.replace(/<link[^>]*href="\/assets\/index-[^"]+\.css"[^>]*>/, '<!--style-->');

/** Keeps the rules whose classes and ids all appear in the page. */
function styleOf(html: string, lang: Lang) {
  const used = new Set([...html.matchAll(/\b(?:class|id)="([^"]*)"/g)].flatMap(([, names]) => names.split(/\s+/)));
  const kept = styles.clone();
  kept.walkRules((rule) => {
    if (rule.parent?.type === 'atrule' && (rule.parent as postcss.AtRule).name.endsWith('keyframes')) return;
    const selectors = rule.selectors.filter((selector) => {
      if (selector.includes('data-ink') || (lang === 'en' && selector.includes('rtl'))) return false;
      // A name inside :is() or :not() may be missing without making the rule useless
      // Inside :is() at least one of the choices must be there
      for (const [, choices] of selector.matchAll(/:is\(((?:[^()]|\([^()]*\))*)\)/g)) {
        if (!choices.split(',').some((x) => [...x.matchAll(/[.#]([A-Za-z][\w-]*)/g)].every(([, name]) => used.has(name)))) return false;
      }
      const sure = selector.replace(/:(?:is|not|where|has)\((?:[^()]|\([^()]*\))*\)/g, '');
      return [...sure.matchAll(/[.#]([A-Za-z][\w-]*)/g)].every(([, name]) => used.has(name));
    });
    if (selectors.length) rule.selectors = selectors; else rule.remove();
  });
  // Fonts this language does not start with, and those for print, come with the full stylesheet
  const extra = lang === 'en' ? /Lalezar|Playpen|Logo|Print|Arabic (title )?stand-in|Linux title/ : /Shantell|Reggae|Tongue|Print|Plex stand-in/;
  kept.walkAtRules('font-face', (rule) => { if (extra.test(rule.toString().split(';')[0])) rule.remove(); });
  kept.walkAtRules((rule) => { if (rule.nodes && !rule.nodes.length) rule.remove(); });
  const text = kept.toString();
  kept.walkAtRules(/keyframes$/, (rule) => { if (!new RegExp(`animation[^;}]*\\b${rule.params}\\b`).test(text)) rule.remove(); });
  return kept.toString();
}

// The scripts wait until the page is on screen, or until the visitor touches it, whichever is first
const wake = (files: string[]) => `<script>(function(){var on=['pointerdown','keydown','touchstart'],asked;function go(){if(asked)return;asked=1;on.forEach(function(e){removeEventListener(e,go,true)});${JSON.stringify(files)}.forEach(function(f){var l=document.createElement('link');l.rel='modulepreload';l.href=f;document.head.appendChild(l)});var c=document.createElement('link');c.rel='stylesheet';c.href=${JSON.stringify(sheet)};c.onload=c.onerror=function(){var s=document.createElement('script');s.type='module';s.src=${JSON.stringify(files[0])};document.head.appendChild(s)};document.head.appendChild(c)}on.forEach(function(e){addEventListener(e,go,true)});if(document.readyState==='complete')go();else addEventListener('load',function(){setTimeout(go)})})()</script>`;
base = base.replace(/<script type="module"[^>]*><\/script>|<link rel="modulepreload"[^>]*>/g, '');

for (const page of pages) {
  const dir = path.join(DIST, pathIn(page.lang, page.path));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(base, page, await draw(pathIn(page.lang, page.path))));
}

// Shown, with status 404, for an address that does not exist
fs.writeFileSync(
  path.join(DIST, '404.html'),
  render(base, { path: '/404', lang: 'en', code: 'ProjectPage', title: 'Page not found | Zack River', description: 'This page does not exist.' }, await draw('/404'))
    .replace(/<link rel="(canonical|alternate)"[^>]*>|<script type="application\/ld\+json">[^]*?<\/script>/g, '').replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />'),
);
fs.rmSync(path.join(DIST, '.vite'), { recursive: true });

for (const page of pages) {
  const text = fs.readFileSync(path.join(DIST, pathIn(page.lang, page.path), 'index.html'), 'utf-8');
  if (/[\0\ufffd]/.test(text)) throw new Error(`Broken characters in ${pathIn(page.lang, page.path)}`);
}

delete updated['/404'];
fs.writeFileSync(UPDATED, `{\n${Object.entries(updated).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
writePlainText(ROOT, DIST, words);
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${pages
    .map((x) => `  <url><loc>${urlOf(x.lang, x.path)}</loc><lastmod>${updated[pathIn(x.lang, x.path)][1]}</lastmod>${[...(['en', 'ar'] as const).map((l) => [l, l] as const), ['x-default', 'en'] as const].map(([name, l]) => `<xhtml:link rel="alternate" hreflang="${name}" href="${urlOf(l, x.path)}"/>`).join('')}${(x.pictures ?? []).map((src) => `<image:image><image:loc>${SITE_URL}${encodeURI(src)}</image:loc></image:image>`).join('')}</url>`)
    .join('\n')}\n</urlset>\n`,
);
// Names of tools and products stay as they are in every language
const names = new Set([...PROJECTS.flatMap((x) => [x.title, ...x.stack]), ...[...SKILLS, ...CV.skills].flatMap(([, line]) => line.split(', '))]);
const untranslated = [...new Set([...missing, ...missingHere])].filter((x) => !/[\u0600-\u06ff]/.test(x) && !x.replace(' | Zack River', '').split(' / ').every((part) => names.has(part) || part === 'HTTP-only cookies'));
if (untranslated.length) console.warn(`No Arabic yet for:\n${untranslated.map((x) => `  ${x}`).join("\n")}`);
console.log(`Wrote ${pages.length} pages and the sitemap.`);
