# Zack River, portfolio

The site of Abdallah Wageeh (Zack River), software engineer in Greater Cairo, drawn as a manga: black ink, white paper and one lime spot colour.

Live at [zackriver.com](https://zackriver.com).

[![The home page: a manga panel with the name Zack River](docs/pictures/home.webp)](https://www.zackriver.com)

Each project has a case study that says how its numbers were measured:

[![The Kids Clinic case study, with four measured numbers](docs/pictures/case-study.webp)](https://www.zackriver.com/projects/kids-clinic)

## Run it

```bash
git clone https://github.com/Zack-River/Portfolio.git
cd Portfolio
npm install
cp .env.example .env.local   # EmailJS keys, needed only by the contact form
npm run dev
```

`npm run build` writes the site to `dist/`: one HTML file for each address, already drawn, plus a sitemap, a 404 page and phone-sized copies of the pictures. `entry-server.tsx` draws the pages, `scripts/generate-html.ts` saves them, and `index.tsx` wakes them up in the browser.

Small copies of the character art come from `node scripts/phone-art.mjs`. Run it after changing `public/art/zack-ink.webp`.

## The story

`/story` is a playable manga: thirteen projects, each with one real problem to solve and its measured result. Progress is kept in the browser. After changing `data/story.ts`, run `npx tsx scripts/story-docs.ts` to rewrite `docs/story/projects.md`.

## Where things are

| What | Where |
|---|---|
| Projects | `data/projects.ts` |
| The story: stops, puzzles text, measured numbers | `data/story.ts`, Arabic in `data/story.ar.ts` |
| The puzzles and drawings | `components/story/` |
| How the numbers were measured | `docs/story/measurements.md` |
| Home: the first day, its five jobs and jokes | `data/day.ts`, shown by `components/Day.tsx` |
| The 16:00 meeting, and the habits on About | `data/mind.ts`, shown by `components/Mind.tsx` |
| Case study text, English and Arabic | `data/content/<id>/` |
| Profile, CV, quotes, skills | `data/profile.ts` |
| Arabic text | `data/ar.ts` |
| Services | `data/services.tsx` |
| Page titles and descriptions | `data/pages.ts` |
| Panels, bubbles, focus lines | `components/art.tsx` |
| Movement and sound | `lib/` |
| Fonts, served from this site | `public/fonts/`, `styles/fonts.css` |
| Colours, type and layout | `styles/` |
| Rules for all of it | `STYLE.md` |

## Built with

React, TypeScript, Vite and plain CSS. Movement uses browser features only, and the sounds are generated in the browser, except one short recording of a page turn, so there are no animation or audio libraries.

## Search engines and AI agents

The build writes all of this from the same data as the pages, so there is nothing to update by hand:

- Titles, descriptions, link previews and structured data for each page (`scripts/generate-html.ts`, `scripts/structured-data.ts`)
- `sitemap.xml`, with both languages, pictures and real dates. The dates come from `data/updated.json`: commit it with your change
- `llms.txt`, `llms-full.txt` and a Markdown copy of each project, such as `/projects/abjad.md` (`scripts/plain-text.ts`)

After a deploy, `npm run announce` tells Bing and the other IndexNow search engines what changed.
