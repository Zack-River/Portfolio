# Zack River: brand and style guide

One system for the site, the CV, project pages, slides, social posts and anything else with my name on it.

**The idea:** an engineer's work, told with the precision of a manga page. Black ink, white paper, one lime spot colour. The drama belongs to the work. The words stay calm and factual.

**The test for any new piece:** could a recruiter get the facts in ten seconds, and would they remember it tomorrow? If only one is true, it is not finished.

## 1. Two volumes

Pick the volume before designing anything.

| | Loud | Quiet |
|---|---|---|
| Use for | Home cover, section openers, closing panel, social covers | CV, project text, specs, forms, email, proposals |
| Has | Focus lines, slanted panels, large lettering, bubbles, sound effects | Straight frames, body type, black rules, white space |
| Lime | Full background fields | One element at most, or none |

Each page gets one loud moment at the top and one at the end. Everything between is quiet, unless a section demonstrates something. The CV is always quiet.

## 2. Colour

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0b0b0b` | Text, lines, frames, night pages |
| `--paper` | `#ffffff` | Default page, captions, bubbles |
| `--spot` | `#c7f000` | The only colour: openers, active state, the one thing that matters |

- Lime is a surface with black on it, or text on black. Never lime text on white: it cannot be read.
- Black on lime and lime on black are both safe at every size.
- No greys for text. Grey is made with dots, see section 5.
- No gradients, soft shadows, transparency effects or rounded corners. Bubbles are the only round shape.
- Error and refusal is black with lime lettering, never red.

## 3. Type

| Role | Font | Where |
|---|---|---|
| Title `--title` | Reggae One | Name, page titles, section titles, big numbers |
| Text `--text` | IBM Plex Sans, with IBM Plex Sans Arabic | Everything people read or press |
| Voice `--voice` | Shantell Sans, 700 | Inside speech and thought bubbles only |
| Sound | Lalezar | Arabic sound effects only |
| Letterforms | Amiri Bold | Showing Arabic letters as a subject |

All are open fonts (SIL Open Font License). The site serves its own copies from `public/fonts`, cut down to basic Latin and Arabic, so no page waits for another server. Each has a stand-in in `styles/fonts.css` with the same measured width, so text does not jump when the real font arrives.

| Size | Value |
|---|---|
| Cover name | `clamp(76px, 15.5vw, 270px)`, line height 0.88 |
| Page title | `clamp(48px, 9vw, 132px)` |
| Section title | `clamp(34px, 5vw, 68px)`, line height 1.05 |
| Lead | `clamp(19px, 1.8vw, 24px)`, 700 |
| Body | 17px, line height 1.55, at most 38em wide |
| Smallest | 15px on screen, 9.5pt in print |

- A title and the line under it belong together: 16px between them, the same on every page. Titles, buttons and text start on the same edge.
- Sentence case everywhere. No all capitals, no letter spacing.
- Reggae One is for short lines, up to about eight words. Never for paragraphs.
- If it is not spoken by someone, it is not in the Voice font.

## 4. Panels and frames

- Frames are 5px black, or white on night pages. Rules are 4 to 5px between sections, 2px between rows.
- Gaps between panels are 12px, 8px on phones. On night pages the gap is the black page.
- Slant only an edge that two panels share, or the free edge of a lead image. Both sides stay parallel.
- On phones, panels stack and the slant moves to the top and bottom edges.
- Vary widths 6:4, 5:5, 4:6. Two rows in a row never use the same split.
- No holes: pick a number of columns that the cards fill. Two cards get two columns.
- Text panels, tables, screenshots on project pages and the CV are never slanted.

```tsx
<div className="row">
  <Panel cut="cr" className="w6">…</Panel>   {/* cuts the right edge */}
  <Panel cut="cl" className="w4">…</Panel>   {/* cuts the left edge */}
</div>
```

## 5. Ink effects

| Effect | Means | Limit |
|---|---|---|
| Focus lines `<FocusLines>` | Look here | Two or three per page, always aimed at the subject |
| Dot tone | Grey, pause, not reached | Backgrounds only. Text over it sits on solid paper |
| Speech bubble `<Bubble tail={90}>` | A real quote, or a person from a use case inside the story | At most 35 words. A client's words are never invented |
| Thought bubble `kind="thought"` | A question I asked | One per page |
| Burst `kind="shout"` | The turning point | One per page |
| Caption box `.caption` | The narrator, plain facts | Two sentences |

### Sound effects

Arabic, in lime with a thick black outline. They mark an event, never decorate.

| Word | Sound | Use for |
|---|---|---|
| طَق! | taq, a crack | Something breaks |
| قف! | qif, stop | A request is refused |
| وصل! | wasal, arrived | A request succeeds |
| تمام! | tamam, all good | The visitor finishes something |

They are always `aria-hidden`, and the same message must also exist as normal text. Never on the CV, project text or formal documents.

## 6. Images

**The character.** The portrait is inked by `art/ink.py`: solid blacks, dots for mid tones, clean lines. It appears in two places only: the home cover and the top of About, once each. Do not stretch it, recolour it or place it on a busy background.

**The photo.** One real photo of me, greyscale and turning to colour on hover (always in colour on touch screens), with a 5px ink border, beside the drawing on About (`public/art/abdallah-portrait.webp`). Nowhere else, and never on the CV.

**Everything else is drawn.** A feeling is an object, not a face: a suitcase that will not close, a blown fuse, empty chairs (`components/Reactions.tsx`). A result is a place: the street in `components/story/Street.tsx`. Same 5 to 6px ink line, flat black, lime for the one thing to look at. If a sentence already says it, leave the drawing out.

To ink new art, run it through the same script so every picture matches. Dot spacing is 9px at 1400px wide, 7px at 760px.

**Screenshots.** Greyscale in lists and on the home page, turning to colour on hover. Full colour, whole and unslanted on the project page, because there they are evidence. That includes the thumbnails under Every screen. In the chapters every frame is as wide as the column, and a tall picture stands in the middle of dots. Lead images on the work page keep their colour.

Every screenshot gets a caption that says what the screen is, not what to feel about it. Show real screens with data in them, not empty states.

## 7. Voice

First person, short sentences, plain words.

| Write | Not |
|---|---|
| I build backend systems and full-stack products. | Passionate developer crafting seamless digital experiences |
| 256.53 ms to 2.22 ms, in one documented benchmark | Blazing fast performance |
| Works offline. Every sale is stored locally. | Revolutionary local-first solution |
| True multi-bitrate delivery is not built yet. | (saying nothing) |

- **Proof rule:** every number needs a source and its condition. If you cannot explain it in an interview, delete it.
- Do not use: scalable, seamless, cutting-edge, high engagement, high retention, zero latency, unless a measurement stands beside it.
- Say what is unfinished. It makes the rest believable.
- Titles state the point: "One owner for each kind of truth", not "Architecture".
- Buttons say what happens: "Read the case", "Download PDF".
- Client quotes are used word for word.

**Names.** Abdallah Wageeh is the professional name: CV, page titles, contracts, applications, the first line on the cover. Zack River is the brand and nickname: the logo, the big lettering, social. Wherever a new visitor arrives, both are visible.

**Humour.** Dry and short. The joke is always about me, the computer or the situation, never about the client or the visitor. One joke at a time, then the fact. If a line is only funny and says nothing, cut it.

**One-line introduction:** Software engineer in Greater Cairo. I build backend systems and full-stack products that stay clear as they grow.

## 8. Motion

**The rule:** things are drawn, never faded, floated or bounced. Every movement copies something a manga artist does. If you cannot name the tool that would make it, do not add it.

| Movement | Copies | Used on | Time |
|---|---|---|---|
| Rule | A ruling pen going round a frame | Panel borders | 0.7s |
| Hatch | Loose strokes, then solid ink | Panel art, titles, screenshots | 0.9 to 1.2s |
| Outline, then fill | Lettering by hand | The name on the cover | 0.95s a letter, 0.07s apart |
| Line draw | A pen line | Small drawings in "What I can do for you" | 1.1s |
| Pop | A bubble being placed | Speech and thought bubbles | 0.45s |
| Slam | Impact | Sound effects, always last | 0.32s |
| Page turn | Turning the page | Moving between pages | 0.55s |

**Order inside a panel:** frame, art, bubble, sound. The sound is the punchline, so nothing follows it.

**On load.** Only the home cover has a full opening: lines, ink, name, words, thought. The buttons can be pressed after about one second, and it plays while the visitor reads. Other pages hatch in their title and get on with it.

**On view.** Each element is drawn once, when it enters the lower part of the screen. Neighbours start 0.09s apart. It never replays while scrolling back.

**On scroll.** Two things are tied to the scroll position: the house drawn in four passes in "How I work" and the line in "The road so far". One pinned scene per page at most. The lime bar at the top shows reading progress.

**Motion can carry facts.** The benchmark bars fill at very different speeds because the numbers are very different. Prefer this to decoration.

**Not allowed:** loops, parallax, cursor effects, counting numbers, scroll hijacking, or anything on the CV sheet.

**Safety**
- Content is hidden only by `lib/motion.ts`, just before it is drawn. Without scripts, or under `prefers-reduced-motion`, everything is simply there.
- To animate a new element, add its selector to `DRAWN` in `lib/motion.ts` and its movement to `styles/motion.css`.
- Test on a phone. Hatching repaints, so keep it to elements that finish, not large areas that move for long.

### The four passes

The picture doubles as the description of how I work.

| Pass | On paper | In a project |
|---|---|---|
| Pencil | Rough shapes, guide lines | Understand the question |
| Lines | Final contours | Draw the structure |
| Blacks | Weight and contrast | Build |
| Tone | Dots and finish | Test, measure, refine |

The files are `public/art/pass-*.webp`, made by `art/ink.py`. Pencil grey is allowed here and nowhere else.

### Sound

A few soft wooden notes from one chord. A drawing starts with a recording of a page being turned (`public/audio/page-turn.mp3`). Every fresh load starts with sound off, and nothing asks about it: a question before the page costs visitors. The switch in the header turns it on, and the cover draws itself again in time with the sound. It stays on until the page is reloaded. A small bubble points at the switch after the first drawing, stays nine seconds, and covers no link. It comes once in a visit, and never again for someone who has used the switch.

| Sound | Plays on |
|---|---|
| `stamp` | Pressing a button, opening a picture |
| `page` | Moving between pages or pictures |
| `tick` | Each step of the request demo |
| `stop` | A refused request, a mistake in the form |
| `done` | The visitor finishes something |

- Only things the visitor does make a sound. The cover is the one exception. Scrolling and typing are silent.
- Notes stay below 1500 Hz. Never imitate paper or ink with generated noise: use a recording. If a sound is noticed twice, it is too much.
- Sounds stay silent while a client's voice note plays.
- Nothing may depend on hearing it. The same news is always on screen too.

## 9. The first day

Home is one working day. The visitor is the new colleague, does five small jobs, gets a payslip, and then the chairs are switched: now they can hire me.

- **Work first.** Right under the cover stand three projects with one fact each, and one client quote, for people who will not play. Quiet volume. The list is `HOME_FIRST` in `data/profile.ts`.
- **Clear first.** The strip under them answers three questions: what is this, what do I do, what do I get.
- **One hour, one idea.** Each hour has a title, one bubble from the person with the problem, one from me, something to do, and the real result only after it is done.
- **Always a next step.** Every hour ends with a line that makes the next one tempting. The clock at the top shows where you are.
- **Surprises.** Three only: the page goes dark at 15:00, the keys lost at 11:00 turn up on my desk after the payslip, and the payslip can be kept as a picture with the visitor’s name. The name never leaves the device. The dark screen is a slow blink, never a flash, and it is skipped under reduced motion.
- **Never locked.** Anyone can walk past a job, or ask for the answer. People in a hurry get the CV button on the cover.
- The text is in `data/day.ts`. Put new material on another page before you add a sixth job.

## 10. The story

`/story` is one manga in thirteen stops and a last page. The visitor finishes it: every solved stop inks one building on a street, one row for each act. Unsolved buildings are dashed pencil. When all thirteen are done, the moon and the street lamps come on.

**The order teaches.** Act 1 is about arriving quickly, act 2 about answering quickly, act 3 about deserving trust. Each stop leaves one note, and the last page asks for those notes without naming them.

| Part of a stop | Job |
|---|---|
| Four panels | Place, object, what the person says, the turning point |
| Puzzle, on lime | The real mechanism, small enough to solve in a minute |
| How, and the numbers | Three steps, before and after, method, what is still open |
| The note | One sentence worth keeping, and the building it inked |

**Rules for a puzzle**
- It shows the real mechanism. If the picture could belong to any project, find another one.
- A wrong move gets an answer that explains, never a penalty. No timers, lives or scores.
- Everything works with a keyboard and by touch. "Show me the answer" and "Ink it without playing" are always there.
- Say under it what is simplified and what is measured.
- People in the panels come from the use cases. They are never named as real clients or quoted as clients.

**Rules for the numbers.** Measure, improve, measure again the same way, and write all rounds in `docs/story/measurements.md`, including attempts that failed. `waiting: true` tells visitors the better version is not live yet. Remove it on the day it is.

To add a stop: an entry in `data/story.ts`, a drawing in `components/story/scenes.tsx`, a puzzle, and the Arabic in `data/story.ar.ts`.

**The mind behind it.** Show it, never label it: start from the end, look for the truth, hold a standard, stay calm, go deep on one thing. No personality types or codes anywhere on the site. In copy that means firm and quiet: no boasting, no exclamation marks, limits always stated. The text is in `data/mind.ts`.

## 11. Recipes

### Project page
1. Lime opener: name, one sentence that starts the story, then live site, code and "Play this chapter".
2. Up to four numbers that matter, each with its "before". Say so if the improved version is not live yet.
3. Main screenshot in colour, then the facts: what it is, my part, built with, highlights.
4. Who it is for: the user story and three use cases.
5. The story in five to ten chapters. Open simple, break it, show what was tried and why it failed, one turning point as a burst, the fix, what is still open.
6. The other numbers, how they were measured and what is still open.
7. The one idea to keep, in a lime box.
8. Test cases if there are any, every screen, then the next project.

Three files feed it. `data/projects.ts` holds the facts and the screens. `data/story.ts` holds the user story, use cases, numbers and the idea to keep. `data/content/<id>/content.en.json` and `content.ar.json` hold the chapters, and every project needs both. Put images in `public/projects/<id>/`.

Writing the chapters:
- English is plain and spoken. Arabic is Egyptian, written fresh from the same facts, not translated.
- First person for my work, "we" where a teammate shared it.
- Every event comes from a commit, a file or a report. Every number says how it was measured.
- A failed idea always gets its reason. If my own notes were wrong, say so.
- One or two dry jokes a page, about me or the machine, never about a client.
- Mark the turning point with `"turn": true`, once per story.

### CV
- One A4 page, one column, black on white. No photo, icons, skill bars or lime.
- Reggae One for the name only. All other text in IBM Plex Sans.
- Order: summary, experience, projects, skills, education, training.
- Each point starts with a verb and names something built or measured.
- Only public links that open. Test every one before sending.
- Edit `CV` in `data/profile.ts`, then open `/cv` and print to PDF over `public/abdallah-wageeh-cv.pdf`.

### LinkedIn banner, 1584 x 396
Lime field, focus lines aimed at the right third, inked portrait on the right. Name in Reggae One and the one-line introduction in a caption box. Keep the lower left empty, the profile photo covers it.

### Social post, 1080 x 1350
One idea, up to four panels: problem, what broke, what I changed, the number. One sound effect at most. Name in the bottom corner.

### Slides
White slides in the quiet volume, title in Reggae One, one point each. Lime for the opener, black with a burst for the turning point.

### README on GitHub
Name, one sentence, one screenshot in colour, how to run it, what is unfinished. No badge walls or emoji.

### Email and proposals
IBM Plex Sans or Arial, black on white, one 4px black rule under the name. No manga elements.

### Arabic versions
Every page exists at the same address under `/ar`. Write the English line in the code inside `t('…')`, then add its Arabic to `data/ar.ts` with the English line as the key. `npm run build` lists anything that has no Arabic yet. Case studies have one file per language in `data/content/<id>/`.

- Translate the meaning, not the words. Clear modern Arabic, in the first person.
- Titles in Lalezar, text in IBM Plex Sans Arabic, bubbles in Playpen Sans Arabic. Never letter spacing: it breaks the joins.
- In CSS write `margin-inline-start`, not `margin-left`. The page then mirrors by itself. Slants and moving lines are mirrored in `styles/arabic.css`.
- Keep product and technology names in English, and digits as 0 to 9.
- After changing the CV, print both `/cv` and `/ar/cv` to their PDF files in `public/`.

## 12. Accessibility

- Text contrast of at least 4.5 to 1. The palette passes when section 2 is followed.
- Touch targets of at least 44px, with a visible focus ring.
- Every interaction works by keyboard, or has a button that does the same.
- Images have descriptions. Decorative ink is hidden from screen readers.
- No sideways scrolling at 360px.

## 13. Speed

The aim is 99 or 100 in Lighthouse on the slow phone profile, on every page.

- No loading screen. The page arrives already drawn: `npm run build` runs the real components and saves their HTML.
- Scripts start after the page is on screen, or at the first touch.
- Each page carries only the style rules it uses. The full stylesheet follows with the scripts.
- Anything that differs between visitors (progress, screen size, time) is read in an effect, never while drawing. Otherwise the saved page and the browser disagree.
- Pictures go through `pictureOf` in `lib/pictures.ts`, which offers phones a smaller copy. The first picture of a page gets `fetchpriority="high"`, the others `loading="lazy"`.
- Focus lines far down a page take `later`.
- The entrance of the cover is plain CSS, so it never waits for a script.

## 14. The CV and hiring software

- One column, one page, usual headings: Summary, Experience, Projects, Skills, Education, Training.
- Place and dates share a line of plain text. Nothing is pushed to the far side of the page: some software then reads it as a separate column.
- Skills are written as "Backend: Node.js, NestJS", not as a table.
- Print uses the fixed "Plex Print" fonts with kerning off. With kerning, "Software" came out as "So ftware" in one reader.
- After every new PDF, copy all of its text into a plain editor and read it.

## 15. Before publishing

- [ ] The facts are clear in ten seconds
- [ ] One loud opening, one loud ending, quiet between
- [ ] Lime marks the thing that matters, and nothing else
- [ ] Every number has a source and a condition
- [ ] Every link opens
- [ ] It works on a phone, with the keyboard, and with reduced motion
- [ ] Nothing is there only because it looks like manga

## Where it lives

| What | File |
|---|---|
| Fonts | `styles/fonts.css`, `public/fonts/` |
| Tokens, panels, lettering, home page | `styles/manga.css` |
| Work, project and CV layouts, print | `styles/pages.css` |
| Services, process, road, voice notes | `styles/sections.css` |
| Movement | `lib/motion.ts`, `styles/motion.css` |
| Panels, bubbles, focus lines, sound effects | `components/art.tsx` |
| Profile, CV, quotes | `data/profile.ts` |
| Projects | `data/projects.ts` |
| Image viewer, case study, forms | `styles/reader.css` |
| Services | `data/services.tsx` |
| The story | `data/story.ts`, `components/story/`, `styles/story.css` |
| Case study text | `data/content/<id>/` |
| Sound | `lib/sound.ts` |
| Inking script | `art/ink.py` |
