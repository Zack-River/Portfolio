import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AlignmentType, BorderStyle, Document, ExternalHyperlink, HeadingLevel, LevelFormat, Packer, Paragraph, Tab, TabStopType, TextRun } from 'docx';
import AR from '../data/ar';
import { CV, PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { cvUrl, linkNames } from '../lib/cv-links';
import { translator, type Lang } from '../lib/translate';

/**
 * Writes the CV as a Word file in both languages, from the same data as the CV page.
 * Word keeps text in reading order, so hiring software reads it reliably, Arabic included.
 * Run `npx tsx scripts/cv-docx.ts` after changing the CV.
 */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FONT = 'Arial';
/** The width of the text: an A4 page without its margins. Dates end here. */
const WIDE = 11906 - 2 * 1080;

function build(lang: Lang) {
  const t = translator(lang === 'ar' ? AR : undefined);
  const rtl = lang === 'ar';
  const comma = rtl ? '، ' : ', ';
  const list = (items: readonly string[]) => items.map((x) => t(x)).join(comma);

  /** English names inside Arabic get their own run, so Word gives each its right direction. */
  const runs = (text: string, bold = false) => (rtl ? text.split(/((?:\.?[A-Za-z][A-Za-z0-9.+#/@-]*)(?: [A-Za-z0-9][A-Za-z0-9.+#/@-]*)*)/) : [text])
    .filter(Boolean).map((part) => new TextRun({ text: part, bold, rightToLeft: rtl && !/[A-Za-z]/.test(part) }));
  const line = (children: (TextRun | ExternalHyperlink)[], after = 0) => new Paragraph({ children, bidirectional: rtl, spacing: { after } });
  const link = (text: string, url: string) => new ExternalHyperlink({ link: url, children: [new TextRun({ text, underline: {} })] });
  const section = (title: string) => new Paragraph({ heading: HeadingLevel.HEADING_1, bidirectional: rtl, children: runs(t(title)), border: { bottom: { style: BorderStyle.SINGLE, size: 8, space: 1, color: '000000' } } });
  const nameLink = (text: string, url: string) => new ExternalHyperlink({ link: url, children: [new TextRun({ text, underline: {}, rightToLeft: rtl && !/[A-Za-z]/.test(text) })] });
  const role = (children: (TextRun | ExternalHyperlink)[]) => new Paragraph({ heading: HeadingLevel.HEADING_2, bidirectional: rtl, children });
  const bullet = (text: string) => new Paragraph({ numbering: { reference: 'points', level: 0 }, bidirectional: rtl, children: linkNames(t(text), lang).flatMap((x): (TextRun | ExternalHyperlink)[] => (x.url ? [nameLink(x.text, x.url)] : runs(x.text))) });
  const entry = (e: { role: string; place?: string; period: string; note?: string; points?: string[]; certificate?: string }) => [
    new Paragraph({ heading: HeadingLevel.HEADING_2, bidirectional: rtl, tabStops: [{ type: TabStopType.RIGHT, position: WIDE }], children: [...runs(t(e.role)), new TextRun({ children: [new Tab()] }), new TextRun({ text: t(e.period), bold: false, boldComplexScript: false, rightToLeft: rtl })] }),
    ...(e.place ? [line(runs(t(e.place)))] : []),
    ...(e.note ? [line([...runs(`${t(e.note)} `), ...(e.certificate ? [link(t('Certificate'), e.certificate)] : [])])] : []),
    ...(e.points ?? []).map(bullet),
  ];
  const gap = () => new TextRun({ text: ' | ' });

  const children = [
    new Paragraph({ heading: HeadingLevel.TITLE, bidirectional: rtl, children: runs(t(PROFILE.realName)) }),
    line(runs(t(CV.title), true), 40),
    line([...runs(t(PROFILE.city)), gap(), link(PROFILE.email, `mailto:${PROFILE.email}`), gap(), new TextRun(PROFILE.phone)]),
    line([link(PROFILE.website, `https://${PROFILE.website}`), gap(), link(PROFILE.linkedin, `https://${PROFILE.linkedin}`), gap(), link(PROFILE.github, `https://${PROFILE.github}`)]),
    section('Summary'), line(runs(t(CV.summary))),
    section('Experience'), ...CV.experience.flatMap(entry),
    section('Projects'),
    ...CV.projects.flatMap(({ id, points }) => {
      const p = PROJECTS.find((x) => x.id === id)!;
      return [role([nameLink(t(p.title), cvUrl(id, lang)), ...runs(`${comma}${t(p.kind)}`), ...(p.repo ? [gap(), nameLink('GitHub', p.repo)] : [])]), line(runs(list(p.stack))), ...points.map(bullet)];
    }),
    section('Skills'), ...CV.skills.map(([k, v]) => line([...runs(`${t(k)}: `, true), ...runs(list(v.split(', ')))])),
    section('Education'), ...entry(CV.education),
    section('Training and Certifications'), ...CV.training.flatMap(entry),
  ];

  const size = 20;
  return new Document({
    title: `${t(PROFILE.realName)} - ${t(PROFILE.title)}`, creator: PROFILE.realName, description: '',
    styles: { default: {
      document: { run: { font: FONT, size, sizeComplexScript: size, language: { value: 'en-GB', bidirectional: 'ar-EG' } }, paragraph: { spacing: { line: 250 } } },
      title: { run: { font: FONT, size: 40, sizeComplexScript: 40, bold: true, boldComplexScript: true, color: '000000' }, paragraph: { spacing: { before: 0, after: 20 }, keepNext: true } },
      heading1: { run: { font: FONT, size: 24, sizeComplexScript: 24, bold: true, boldComplexScript: true, color: '000000' }, paragraph: { spacing: { before: 130, after: 50 }, keepNext: true } },
      heading2: { run: { font: FONT, size: 21, sizeComplexScript: 21, bold: true, boldComplexScript: true, color: '000000' }, paragraph: { spacing: { before: 60, after: 0 }, keepNext: true } },
    } },
    numbering: { config: [{ reference: 'points', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.START, style: { paragraph: { indent: { start: 300, hanging: 220 } } } }] }] },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1080, right: 1080 } } }, children }],
  });
}

for (const lang of ['en', 'ar'] as const) {
  const file = (lang === 'ar' ? PROFILE.cvFileAr : PROFILE.cvFile).replace('.pdf', '.docx');
  fs.writeFileSync(path.join(ROOT, 'public', file), await Packer.toBuffer(build(lang)));
  console.log(`Wrote public${file}`);
}
