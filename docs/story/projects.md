# The thirteen projects

Written by `scripts/story-docs.ts` from `data/story.ts`. Change the data, not this file.

## Act 1: Arrive quickly

Six websites. What does a page have to carry before someone can read it?

### 1. Ahmed Hakim

**User story.** As a person looking for a lawyer, I want to see who he is and how to reach him, so that I can decide before I lose patience.

**What.** A sample site for a fictional lawyer: practice areas, his story, his case record and a way to contact him.

**Why.** Icons came from a font file of 1.1 MB. The browser held back the page while it downloaded, so a phone stayed empty for about eight seconds.

**How.**

1. List the icons the pages really use.
2. Cut every other shape out of the font file: 1.1 MB became 26 KB.
3. Let the text appear first and load the fonts beside it.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A new client | opens the site on a phone | the practice areas and a way to call |
| A company | checks the case record | results grouped by kind of case |
| The lawyer | sends one link | a first impression he controls |

**Measured**

| | Before | After |
|---|---|---|
| Speed score on a phone | 57 | 95 |
| First text on screen | 7.97 s | 1.97 s |
| Page weight | 1,530 KB | 459 KB |

**Method.** Lighthouse 12 on a simulated phone, from a local server. The middle result of three runs.

**Still open.** The accessibility score stays at 96. The remaining warning is white text on a dark photo, which the tool cannot judge.

**The idea to keep.** Carry only what you use. The fastest file is the one you do not send.

### 2. Dr. Sara Ragab

**User story.** As a student with a few free minutes, I want to see what the guide gives me, so that I can decide before the bell.

**What.** A landing page for a guide to AI tools for Saudi students, from the design to its own domain.

**Why.** One image weighed about 1 MB, more than everything else on the page together. A tracking script also asked for attention before the page was ready.

**How.**

1. Save the image at the size a phone can show, in a modern format: 1 MB became 60 KB.
2. Load the tracking script after the page.
3. Fix the labels a screen reader needs.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A student | reads what the guide covers | a clear yes or no in one visit |
| An interested reader | presses the WhatsApp button | a conversation instead of a form |
| The author | shares her own domain | one address that belongs to her |

**Measured**

| | Before | After |
|---|---|---|
| Page weight | 1,263 KB | 309 KB |
| First text on screen | 2.75 s | 1.97 s |
| Speed score on a phone | 90 | 95 |
| Accessibility score | 95 | 100 |

**Method.** Lighthouse 12 on a simulated phone, from a local server. The middle result of three runs. The tracking script was blocked in every run. The improved version is not published yet.

**Still open.** The tracking script still costs something on the real site. These numbers leave it out.

**The idea to keep.** Right size, right format. Send the picture the screen can show, not the one you happen to have.

### 3. Hotel Pro

**User story.** As a hotel manager comparing systems, I want to understand the product from the first screen, so that I know if it is worth a call.

**What.** A product page for a hotel management system: the idea, a preview, plans, questions and a call to action.

**Why.** The phone had to read 296 KB of code before it could react to a finger, although most of it was for sections far below the first screen.

**How.**

1. Split the page: the first screen travels alone.
2. Fetch each later section shortly before it scrolls into view.
3. Name every button and field, and repair the contact link, which led nowhere.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A hotel manager | reads the first screen | what the system does, before any price |
| A buyer | compares the plans by month or year | the price for the size of the hotel |
| A visitor with a screen reader | moves through the form | a name for every field |

**Measured**

| | Before | After |
|---|---|---|
| Speed score on a phone | 58 | 83 |
| Time the page ignores a finger | 609 ms | 33 ms |
| Code for the first screen | 296 KB | 92 KB |
| Accessibility score | 76 | 100 |

**Method.** Lighthouse 12 on a simulated phone, from a local server. The middle result of three runs. Code size is after compression. The improved version is not published yet.

**Still open.** The largest text still needs 3.76 s on a slow phone. Drawing the first screen on the server would be the next step.

**The idea to keep.** First things first. Load the first screen now. Load the rest when it is about to be seen.

### 4. Khaled Nasser

**User story.** As a business owner, I want to know how this consultant works, so that I can choose the right person.

**What.** A personal site for a consultant: his method, his services, his results and a choice of accent colour.

**Why.** The browser built the whole style system by itself on every visit, then prepared a 3D scene, and only then showed the words.

**How.**

1. Build the styles once, before publishing: one 40 KB file.
2. Show the words first and start the 3D scene afterwards.
3. Cut the icon font from 319 KB to 23 KB.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A business owner | reads the method | the steps, before the first meeting |
| A returning visitor | picks an accent colour | a page that feels like theirs |
| The consultant | shows his results | a site that answers the usual questions |

**Measured**

| | Before | After |
|---|---|---|
| Speed score on a phone | 70 | 92 |
| First text on screen | 4.68 s | 1.68 s |
| Page weight | 702 KB | 273 KB |

**Method.** Lighthouse 12 on a simulated phone, from a local server. The middle result of three runs.

**Still open.** Nothing is free: the 3D scene now runs while the page is already visible, and blocks it for 238 ms. Before, that work was hidden behind the empty screen.

**The idea to keep.** Mind the queue. Ask what the visitor is waiting for, and move everything else behind it.

### 5. Luxe Dental

**User story.** As a patient with tired eyes, I want to read the button that books my visit, so that I do not have to ask someone for help.

**What.** A sample clinic site in Arabic and English, light and dark, with treatments, prices and booking.

**Why.** The main colour was too pale behind white text. Text needs a contrast of at least 4.5 to 1, so that people with weaker sight can read it.

**How.**

1. Measure the contrast instead of trusting the eye.
2. Use the darker step of the same colour family for text and buttons.
3. Send a smaller first picture and less movement code to phones.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A patient | filters the treatments | the ones that fit |
| An Arabic reader | switches the language | the same page, mirrored |
| The clinic | opens the site at night | a dark version that stays readable |

**Measured**

| | Before | After |
|---|---|---|
| Accessibility score | 95 | 100 |
| Speed score on a phone | 69 | 87 |
| Largest picture or text | 4.22 s | 3.31 s |
| Time the page ignores a finger | 247 ms | 126 ms |

**Method.** Lighthouse 12 on a simulated phone, from a local server. The middle result of three runs.

**Still open.** The first text now appears 0.37 s later than before, while the page as a whole is ready sooner. That trade can still be improved.

**The idea to keep.** Measure what you see. Readable is a number. Check it, because your own eyes will forgive too much.

### 6. Dr. Mostafa Nawareg

**User story.** As a reader who uses a screen reader, I want to hear what each picture shows, so that I can find the right book like anyone else.

**What.** The site of a business consultant and author of 40 books: books, packages, conferences and consultation booking.

**Why.** Search engines and screen readers cannot see. They depend on the words behind the pictures and on labels that say what a page is about.

**How.**

1. Write a description for 25 pictures that had none.
2. Repair the labels that tell a search engine about books, videos and page order.
3. Fix the broken addresses on the English pages.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A reader | opens a book | who it is for and what it teaches |
| A company | chooses a package | a direct way to book a consultation |
| A search engine | reads the labels | the difference between a book, a video and a page |

**Facts**

- 40 books by one author, on one site
- 25 pictures given a description
- 97 accessibility score on a phone

**Method.** The descriptions are counted from the project history. The score is one check of the live site: the middle result of three runs. It is the client’s own site, so I measured it and changed nothing for this story.

**Still open.** Speed on a phone is the next thing I would improve.

**The idea to keep.** Write for those who listen. If a picture matters, its words matter too.

## Act 2: Answer quickly

Four systems. How much work should one question cost?

### 7. Streamflow

**User story.** As a listener, I want to jump to any moment and find any song, so that the music never has to wait for the system.

**What.** A music platform with four roles: listeners, artists, moderators and administrators share one set of rules.

**Why.** Long files, a big catalogue and many listeners at once. If every request does all the work, everyone waits for everyone else.

**How.**

1. Send only the piece of the file that is about to play.
2. Let the database keep a word index, so a search never reads the whole catalogue.
3. Keep a fresh answer for 30 seconds, so the same question is not worked out twice.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A listener | jumps to the chorus | the sound, without the rest of the file |
| An artist | uploads an album | a clear state: waiting, approved or refused |
| An administrator | reviews what is waiting | one list for songs and albums |

**Measured**

| | Before | After |
|---|---|---|
| Different searches a second | 28.2 | 144.2 |
| The same search again, a second | 30.6 | 616.5 |
| Usual wait for the song list | 453 ms | 123 ms |
| App weight on a phone | 1,730 KB | 278 KB |
| Accessibility score | 81 | 100 |

**Facts**

- 14 ms to answer a jump inside a 183 MB file
- 71 REST endpoints
- 4 roles

**Method.** My own computer, 50,000 invented songs, 20 listeners asking at the same time for ten seconds. The first version against the one that is live now, on the same day. Of two rounds, this is the one with the smaller gain in search. The app was measured on a simulated phone, before any covers load.

**Still open.** The settings offer sound quality, but true delivery at several qualities is not built yet.

**The idea to keep.** Answer the question asked. Send the part that is needed, and remember it for the next person.

### 8. Ding

**User story.** As a member of a social network, I want my feed, my posts and my messages at once, so that it feels like talking, not like waiting.

**What.** My graduation project, graded Excellent: a social network that notices when what people share turns heavy, and adjusts their feed to help.

**Why.** A feed asks the same few questions all day. Without an index, each of them reads the whole table.

**How.**

1. Write down the questions the screens really ask.
2. Give each one an index, sorted the way the answer is shown.
3. Test it with a million rows, because ten rows hide everything.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A member | opens the feed | friends first, mixed with something new |
| Someone having a bad week | keeps posting | a check-in from Noro and a lighter feed |
| Two friends | chat | reactions and read receipts as they happen |

**Measured**

| | Before | After |
|---|---|---|
| Feed of people you follow | 136.2 ms | 5.7 ms |
| Posts on a profile | 101.5 ms | 1.57 ms |
| Notifications | 74.7 ms | 1.42 ms |
| Unread count | 74.6 ms | 0.70 ms |

**Facts**

- 67 data models
- 224 REST endpoints
- Excellent graduation project grade

**Method.** My own computer, PostgreSQL with one million invented posts and one million notifications. The usual time of a query, without indexes and with the ones the project uses.

**Still open.** This measures the database alone, not the whole trip to a phone.

**The idea to keep.** Know where to look. An index is a promise to a question. Make it for the questions people really ask.

### 9. SmartQ

**User story.** As a student who just finished a quiz, I want to see my place right away, so that I want to try again.

**What.** A quiz platform where students play and compete, and teachers run their own question bank.

**Why.** The ranking is counted from every answer ever given. That keeps it honest, and makes it expensive to count again for each visitor.

**How.**

1. Prepare an index that holds only correct answers.
2. Count the ranking in one question to the database.
3. Share the result for ten seconds, then count again.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A student | finishes a quiz | the score and a place in the ranking |
| A teacher | uploads a spreadsheet | a question bank without typing it again |
| A student who reads slowly | presses listen | the question in an Arabic voice |

**Measured**

| | Before | After |
|---|---|---|
| Rankings served a second | 11.7 | 2,447.9 |
| Usual wait in a crowd | 1,457 ms | 7 ms |
| One student alone | 101 ms | 2.6 ms |
| App weight on a phone | 491 KB | 196 KB |

**Facts**

- 6 Arabic voices that read the questions
- 48 API routes

**Method.** My own computer, 10,000 invented students with one million answers, 20 asking at the same time for ten seconds. The improved version is not published yet.

**Still open.** The shared result lives in the memory of one server. Several servers would need Redis.

**The idea to keep.** Work it out once. Decide how old an answer may be. Until then, share it.

### 10. Abjad

**User story.** As a student of Arabic calligraphy, I want to watch a letter being written, smoothly, so that my hand can learn the movement.

**What.** A desktop studio that turns Arabic text into stroke lessons, true to the outline of the typeface.

**Why.** A smooth picture has about 16 ms for each frame. Every frame repeated work whose result never changed, and needed 256 ms.

**How.**

1. Separate what changes from what stays the same.
2. Prepare the paths, the measurements and the drawing once for each word.
3. In every frame, move only the ink and the pen.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A student | slows the lesson down | each stroke, as often as needed |
| A teacher | types any word | a lesson to export as a video or a picture |
| A reviewer | corrects a stroke | one approved version, used everywhere |

**Measured**

| | Before | After |
|---|---|---|
| Time to finish one frame of مستشفى | 256.53 ms | 2.22 ms |

**Facts**

- 115× faster in that frame
- 44.5% less markup to draw
- 5 export formats

**Method.** One documented benchmark of a single word, from the project’s own log.

**Still open.** Letters in unusual joins still need a person to check them, in the separate review editor.

**The idea to keep.** Prepare, then perform. Do the heavy work before the show. During the show, move only what moves.

## Act 3: Deserve trust

Three systems. What happens when something goes wrong?

### 11. OmniPOS

**User story.** As a shop owner, I want every sale saved completely, or not at all, so that the drawer and the shelves always agree.

**What.** A checkout and stock system that runs on the shop’s own computer, without internet or a subscription.

**Why.** Small shops lose power and connection. A system that needs either one stops selling exactly when the shop is open.

**How.**

1. Keep everything in a database on the shop’s computer.
2. Tie the invoice, the stock and the payment into one unit: all of it, or nothing.
3. Print afterwards, and try again in the background if the printer fails.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A cashier | scans a barcode | the item, the price and the new total |
| A shop owner | looks at the stock | numbers that match the sales |
| A cashier with a jammed printer | keeps selling | the receipts later |

**Facts**

- 0 connections needed to sell
- 1 unit for invoice, stock and payment
- .NET 10 with SQLite, on the shop’s computer

**Method.** These describe the design. There are no speed measurements for this project yet.

**Still open.** I have not measured this one, so I give no speed numbers.

**The idea to keep.** All or nothing. Tie together what must be true together. Leave the rest outside.

### 12. Qarbla

**User story.** As a visitor in a quiz season, I want a contest where nobody can look ahead, so that my place means something.

**What.** An Arabic learning season of thirteen nights: something to read, to hear and to answer each night.

**Why.** Anyone can talk to the server without using the page. The rules have to live where the data lives.

**How.**

1. Write down who may read each column, and who may not.
2. Put that rule in the database, on every table.
3. Test it as a stranger: ask for everything, and count what comes back.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A visitor | opens tonight’s night | the text, the recording and the quiz |
| A contestant | sends answers after the time | a refusal from the server, not from the page |
| An organiser | adds a night | it published, without a developer |

**Facts**

- 17 tables, each with its own rules
- 46 access rules in the database
- 13 nights of content

**Method.** Counted by building the database from the project’s own files.

**Still open.** The owner stopped the project after about four months of work, so it is not online. What is shown here is the finished work from that time.

**The idea to keep.** Lock the data, not the page. Assume someone will knock without using your door.

### 13. BeePlayer

**User story.** As a viewer with only a remote, I want every button to do what it says, so that I can watch without thinking about the app.

**What.** Testing and code work for a streaming app: seven platforms, a backend review, a simpler video player, security fixes and a signed decision on the web release.

**Why.** A television has no mouse and no keyboard. A lost focus means the viewer is stuck, and a small hole in an API is open to everyone.

**How.**

1. Write what should happen before trying anything.
2. Try it, compare, and report only what differs.
3. Automate what must stay true, then sign with the limits written down.

**Use cases**

| Who | Does | Gets |
|---|---|---|
| A viewer | closes the on-screen keyboard | the remote working again |
| A developer | opens a bug report | the steps, what was expected and what happened |
| The product owner | reads the release note | a decision with its limits |

**Facts**

- 132 API endpoints mapped
- 3,601 requests in the load test, none failed
- 39.7 ms or less for 95 of 100 requests
- 2 security faults found, then closed

**Method.** From the test reports of the project. The load test used 20 simulated users.

**Still open.** 20 users say nothing about thousands. The release note says so too.

**The idea to keep.** Trust what you tested. Say what you checked, what you found, and what you did not check.
