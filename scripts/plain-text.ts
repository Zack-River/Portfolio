import fs from 'fs';
import path from 'path';
import { CV, PROFILE, SITE } from '../data/profile';
import { PROJECTS, type Project } from '../data/projects';
import { QUESTIONS } from '../data/questions';
import { SERVICES } from '../data/services';
import { briefOf } from '../data/story';
import { pathIn, type Lang, type Translate } from '../lib/translate';

/** The site as plain Markdown, for AI agents and anyone who prefers text. Made from the same data as the pages. */
const read = (root: string, id: string, lang: Lang) => JSON.parse(fs.readFileSync(path.join(root, `data/content/${id}/content.${lang}.json`), 'utf-8'));
const list = (lines: string[]) => lines.map((x) => `- ${x}`).join('\n');
const join = (parts: (string | false | undefined)[]) => parts.filter(Boolean).join('\n\n');

export function projectText(root: string, p: Project, lang: Lang, t: Translate, level = '#') {
  const { project: info, sections } = read(root, p.id, lang);
  const brief = briefOf(p.id);
  const say = (label: string, value: string) => `**${t(label)}**${t(': ')}${value}`;
  return join([
    `${level} ${t(p.title)}${t(': ')}${t(p.kind)}`,
    `> ${info.subtitle}`,
    list([
      say('What it is', t(brief.what)),
      say('My part', info.role.length ? info.role.join(t(', ')) : t(p.role ?? '')),
      say('Built with', info.coreStack.join(', ')),
      ...(p.live ? [`[${t('Open the live site')}](${p.live})`] : []),
      ...(p.repo ? [`[${t('View the code')}](${p.repo})`] : []),
      ...(p.docker ? [`[${t('Run it with Docker')}](${p.docker})`] : []),
      ...(p.credit ? [`${t('The 3D robot')}: [${p.credit.name}](${p.credit.href}), ${p.credit.licence}`] : []),
      `[${lang === 'ar' ? 'الصفحة' : 'Page'}](${SITE.url}${pathIn(lang, `/projects/${p.id}`)})`,
    ]),
    `${level}# ${t('What changed, in numbers')}`,
    list([...(brief.results ?? []).map((r) => `${t(r.label)}${t(': ')}${brief.compared ? `${t('Simple rule')} ${r.before}, ${t('This app')} ${r.after}` : `${r.before} → ${r.after}`}`), ...(brief.facts ?? []).map(([n, what]) => `${t(n)} ${t(what)}`)]),
    [brief.waiting && t('Measured on my improved copy, which is not on the live site yet.'), brief.method && t(brief.method)].filter(Boolean).join(' '),
    ...sections.flatMap((s: any) => [
      `${level}# ${s.title ?? s.titleLines.join(' ')}`,
      s.intro,
      ...(s.paragraphs ?? []),
      s.flow && [s.flow].flat().join(' → '),
      s.evidence && list([s.evidence].flat()),
      s.chips && list(s.chips),
      ...(s.experiments ?? []).map((x: any) => join([
        x.title && `${level}## ${x.title}`,
        list([['Problem', x.problem], ['Idea', x.idea], ['Why it made sense', x.whyItSeemedReasonable], ['What failed', x.whatFailed], ['What it taught me', x.whatWeLearned]].filter(([, v]) => v).map(([k, v]) => say(k, v))),
      ])),
    ]),
    `${level}# ${t(brief.note.title)}`, t(brief.note.text),
  ]) + '\n';
}

export function writePlainText(root: string, dist: string, words: Record<Lang, Translate>) {
  for (const lang of ['en', 'ar'] as const) for (const p of PROJECTS) fs.writeFileSync(path.join(dist, `${pathIn(lang, `/projects/${p.id}`)}.md`), projectText(root, p, lang, words[lang]));

  const link = (path: string) => `${SITE.url}${path}`;
  const answers = QUESTIONS.map((q) => `- **${q.ask}** ${q.answer}`).join('\n');
  const head = join([
    `# ${PROFILE.name} (${PROFILE.realName})`,
    `> Portfolio of ${PROFILE.realName}, known as ${PROFILE.name}, a software engineer in ${PROFILE.city}. ${CV.summary}`,
    answers,
  ]);
  const groups: [string, Project[]][] = [
    ['Products and systems', PROJECTS.filter((p) => p.group === 'product')],
    ['Websites', PROJECTS.filter((p) => p.group === 'website')],
  ];
  fs.writeFileSync(path.join(dist, 'llms.txt'), join([
    head,
    ...groups.map(([name, all]) => `## ${name}\n\n${all.map((p) => `- [${p.title}](${link(`/projects/${p.id}.md`)}): ${p.kind}. ${p.summary}`).join('\n')}`),
    `## Pages\n\n${list([
      `[About](${link('/about')}): who he is, tools, education and training`, `[Services](${link('/services')}): ${SERVICES.map((s) => s.title).join(', ')}`,
      `[CV](${link('/cv')}): one page, also as [PDF](${link(PROFILE.cvFile)})`, `[Contact](${link('/contact')})`, `[The unfinished page](${link('/story')}): the projects as a playable manga`,
    ])}`,
    `## Optional\n\n${list([
      `[Everything in one file](${link('/llms-full.txt')})`, `[The site in Arabic](${link('/ar')}). Each project text is also at /ar/projects/<name>.md`,
      ...PROJECTS.filter((p) => p.group === 'past').map((p) => `[${p.title}](${link(`/projects/${p.id}.md`)}): ${p.summary}`), ...SITE.social.map((s) => `[${s.name}](${s.url})`),
    ])}`,
  ]) + '\n');
  fs.writeFileSync(path.join(dist, 'llms-full.txt'), join([
    head,
    `## Experience\n\n${CV.experience.map((e) => join([`### ${e.role} (${e.period})`, e.note, e.points && list(e.points)])).join('\n\n')}`,
    `## Education and training\n\n${list([CV.education, ...CV.training].map((e) => `${e.role}, ${e.place} (${e.period}). ${e.note}`))}`,
    `## Skills\n\n${list(CV.skills.map(([k, v]) => `${k}: ${v}`))}`,
    `## Services\n\n${list(SERVICES.map((s) => `${s.title}: ${s.text} ${s.includes.join(', ')}.`))}`,
    '## Projects',
    ...PROJECTS.map((p) => projectText(root, p, 'en', words.en, '###')),
  ]) + '\n');
}
