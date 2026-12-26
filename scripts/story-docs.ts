import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ACTS, STOPS } from '../data/story';
import { PROJECTS } from '../data/projects';

/** Writes docs/story/projects.md from data/story.ts. Run: npx tsx scripts/story-docs.ts */
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs/story/projects.md');
const lines = ['# The thirteen projects', '', 'Written by `scripts/story-docs.ts` from `data/story.ts`. Change the data, not this file.', ''];
ACTS.forEach((act, a) => {
  lines.push(`## Act ${a + 1}: ${act.title}`, '', act.text, '');
  STOPS.filter((s) => s.act === a).forEach((s) => {
    const p = PROJECTS.find((x) => x.id === s.id)!;
    lines.push(`### ${STOPS.indexOf(s) + 1}. ${p.title}`, '', `**User story.** As ${s.story.as}, I want ${s.story.want}, so that ${s.story.so}.`, '',
      `**What.** ${s.what}`, '', `**Why.** ${s.why}`, '', '**How.**', '', ...s.how.map((h, i) => `${i + 1}. ${h}`), '',
      '**Use cases**', '', '| Who | Does | Gets |', '|---|---|---|', ...s.cases.map((c) => `| ${c.who} | ${c.does} | ${c.gets} |`), '');
    if (s.results) lines.push('**Measured**', '', '| | Before | After |', '|---|---|---|', ...s.results.map((r) => `| ${r.label} | ${r.before} | ${r.after} |`), '');
    if (s.facts) lines.push('**Facts**', '', ...s.facts.map(([n, w]) => `- ${n} ${w}`), '');
    lines.push(`**Method.** ${s.method}${s.waiting ? ' The improved version is not published yet.' : ''}`, '', `**Still open.** ${s.open}`, '', `**The idea to keep.** ${s.note.title}. ${s.note.text}`, '');
  });
});
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, lines.join('\n'));
console.log(`Wrote ${out}`);
