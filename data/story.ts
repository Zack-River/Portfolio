/**
 * The Unfinished Page: thirteen stops, one real problem each.
 * Every number here was measured. How, and with what limits, is written in docs/story/.
 */
export interface Result {
  label: string;
  before: string;
  after: string;
  /** Length of each bar, in the same unit. */
  bars: [number, number];
}

export interface Stop {
  /** The project it belongs to. */
  id: string;
  act: 0 | 1 | 2;
  place: string;
  /** Narrator, over the first panel. */
  scene: string;
  /** What the person at this stop says. */
  says: string;
  /** The turning point. */
  turn: string;
  story: { as: string; want: string; so: string };
  what: string;
  why: string;
  how: string[];
  game: { title: string; goal: string; win: string };
  results?: Result[];
  facts?: [string, string][];
  /** How the numbers were measured. */
  method: string;
  /** Improved here, but not on the live site yet. Delete this line after publishing. */
  waiting?: boolean;
  /** The bars compare a simple rule with this app, not before with after. */
  compared?: boolean;
  open: string;
  cases: { who: string; does: string; gets: string }[];
  note: { title: string; text: string };
}

/** What a project page needs. A stop has all of it, and the old portfolio has only this. */
export type Brief = Pick<Stop, 'id' | 'what' | 'story' | 'results' | 'facts' | 'method' | 'waiting' | 'compared' | 'open' | 'cases' | 'note'>;

export const ACTS = [
  { title: 'Arrive quickly', text: 'Six websites. What does a page have to carry before someone can read it?' },
  { title: 'Answer quickly', text: 'Four systems. How much work should one question cost?' },
  { title: 'Deserve trust', text: 'Three systems. What happens when something goes wrong?' },
] as const;

const PHONE = 'Lighthouse 12 on a simulated phone, from a local server. The middle result of three runs.';

export const STOPS: Stop[] = [
  {
    id: 'ahmed-hakim', act: 0,
    place: 'The law office',
    scene: 'Someone needs a lawyer tonight. The page is on its way, and it is bringing thousands of icons nobody asked for.',
    says: 'I only wanted a phone number. I could have walked to his office by now.',
    turn: 'The page showed a few icons and carried the whole set.',
    story: { as: 'a person looking for a lawyer', want: 'to see who he is and how to reach him', so: 'I can decide before I lose patience' },
    what: 'A sample site for a fictional lawyer: practice areas, his story, his case record and a way to contact him.',
    why: 'Icons came from a font file of 1.1 MB. The browser held back the page while it downloaded, so a phone stayed empty for about eight seconds.',
    how: ['List the icons the pages really use.', 'Cut every other shape out of the font file: 1.1 MB became 26 KB.', 'Let the text appear first and load the fonts beside it.'],
    game: { title: 'Pack only what the page shows', goal: 'This page uses five icons. Pack those five, and nothing else.', win: 'Five shapes packed. The rest never leave the server.' },
    results: [
      { label: 'Speed score on a phone', before: '57', after: '95', bars: [57, 95] },
      { label: 'First text on screen', before: '7.97 s', after: '1.97 s', bars: [7.97, 1.97] },
      { label: 'Page weight', before: '1,530 KB', after: '459 KB', bars: [1530, 459] },
    ],
    method: PHONE,
    open: 'The accessibility score stays at 96. The remaining warning is white text on a dark photo, which the tool cannot judge.',
    cases: [
      { who: 'A new client', does: 'opens the site on a phone', gets: 'the practice areas and a way to call' },
      { who: 'A company', does: 'checks the case record', gets: 'results grouped by kind of case' },
      { who: 'The lawyer', does: 'sends one link', gets: 'a first impression he controls' },
    ],
    note: { title: 'Carry only what you use', text: 'The fastest file is the one you do not send.' },
  },
  {
    id: 'dr-sara-ragab', act: 0,
    place: 'The classroom',
    scene: 'A student opens a guide to AI between two lessons, on school internet, with four minutes left.',
    says: 'The picture has loaded down to the forehead, and the bell is about to ring.',
    turn: 'A picture made for a wall was sent to a phone.',
    story: { as: 'a student with a few free minutes', want: 'to see what the guide gives me', so: 'I can decide before the bell' },
    what: 'A landing page for a guide to AI tools for Saudi students, from the design to its own domain.',
    why: 'One image weighed about 1 MB, more than everything else on the page together. A tracking script also asked for attention before the page was ready.',
    how: ['Save the image at the size a phone can show, in a modern format: 1 MB became 60 KB.', 'Load the tracking script after the page.', 'Fix the labels a screen reader needs.'],
    game: { title: 'Cut the picture to fit', goal: 'This phone shows 780 dots across. Send a picture that looks sharp and weighs less than 100 KB.', win: 'Sharp on the phone, and light enough for school internet.' },
    results: [
      { label: 'Page weight', before: '1,263 KB', after: '309 KB', bars: [1263, 309] },
      { label: 'First text on screen', before: '2.75 s', after: '1.97 s', bars: [2.75, 1.97] },
      { label: 'Speed score on a phone', before: '90', after: '95', bars: [90, 95] },
      { label: 'Accessibility score', before: '95', after: '100', bars: [95, 100] },
    ],
    method: PHONE + ' The tracking script was blocked in every run.', waiting: true,
    open: 'The tracking script still costs something on the real site. These numbers leave it out.',
    cases: [
      { who: 'A student', does: 'reads what the guide covers', gets: 'a clear yes or no in one visit' },
      { who: 'An interested reader', does: 'presses the WhatsApp button', gets: 'a conversation instead of a form' },
      { who: 'The author', does: 'shares her own domain', gets: 'one address that belongs to her' },
    ],
    note: { title: 'Right size, right format', text: 'Send the picture the screen can show, not the one you happen to have.' },
  },
  {
    id: 'hotel-pro', act: 0,
    place: 'The hotel lobby',
    scene: 'A hotel manager opens the page. Prices, questions and footer all push through the door at once.',
    says: 'I pressed the button. Then I pressed it harder. Nothing moved.',
    turn: 'Every section arrived first, so none of them did.',
    story: { as: 'a hotel manager comparing systems', want: 'to understand the product from the first screen', so: 'I know if it is worth a call' },
    what: 'A product page for a hotel management system: the idea, a preview, plans, questions and a call to action.',
    why: 'The phone had to read 296 KB of code before it could react to a finger, although most of it was for sections far below the first screen.',
    how: ['Split the page: the first screen travels alone.', 'Fetch each later section shortly before it scrolls into view.', 'Name every button and field, and repair the contact link, which led nowhere.'],
    game: { title: 'First trip up the stairs', goal: 'The porter carries 100 KB at a time. Choose what the first screen needs. The rest can wait for the next trip.', win: '92 KB, and the lobby is open. The rest follows as the guest walks.' },
    results: [
      { label: 'Speed score on a phone', before: '58', after: '83', bars: [58, 83] },
      { label: 'Time the page ignores a finger', before: '609 ms', after: '33 ms', bars: [609, 33] },
      { label: 'Code for the first screen', before: '296 KB', after: '92 KB', bars: [296, 92] },
      { label: 'Accessibility score', before: '76', after: '100', bars: [76, 100] },
    ],
    method: PHONE + ' Code size is after compression.', waiting: true,
    open: 'The largest text still needs 3.76 s on a slow phone. Drawing the first screen on the server would be the next step.',
    cases: [
      { who: 'A hotel manager', does: 'reads the first screen', gets: 'what the system does, before any price' },
      { who: 'A buyer', does: 'compares the plans by month or year', gets: 'the price for the size of the hotel' },
      { who: 'A visitor with a screen reader', does: 'moves through the form', gets: 'a name for every field' },
    ],
    note: { title: 'First things first', text: 'Load the first screen now. Load the rest when it is about to be seen.' },
  },
  {
    id: 'khaled-nasser', act: 0,
    place: 'The consultant’s door',
    scene: 'The headline is ready. It is standing in a queue, behind a 3D scene.',
    says: 'I came to read. I am waiting for decoration.',
    turn: 'The slowest guest was at the front of the queue.',
    story: { as: 'a business owner', want: 'to know how this consultant works', so: 'I can choose the right person' },
    what: 'A sample site for a consultant: his method, his services, example results and a choice of accent colour.',
    why: 'The browser built the whole style system by itself on every visit, then prepared a 3D scene, and only then showed the words.',
    how: ['Build the styles once, before publishing: one 40 KB file.', 'Show the words first and start the 3D scene afterwards.', 'Cut the icon font from 319 KB to 23 KB.'],
    game: { title: 'Fix the queue', goal: 'One at a time through the door. Reorder the queue so the headline can be read within half a second.', win: 'The words are in. The 3D scene can take its time.' },
    results: [
      { label: 'Speed score on a phone', before: '70', after: '92', bars: [70, 92] },
      { label: 'First text on screen', before: '4.68 s', after: '1.68 s', bars: [4.68, 1.68] },
      { label: 'Page weight', before: '702 KB', after: '273 KB', bars: [702, 273] },
    ],
    method: PHONE,
    open: 'Nothing is free: the 3D scene now runs while the page is already visible, and blocks it for 238 ms. Before, that work was hidden behind the empty screen.',
    cases: [
      { who: 'A business owner', does: 'reads the method', gets: 'the steps, before the first meeting' },
      { who: 'A returning visitor', does: 'picks an accent colour', gets: 'a page that feels like theirs' },
      { who: 'The consultant', does: 'shows his results', gets: 'a site that answers the usual questions' },
    ],
    note: { title: 'Mind the queue', text: 'Ask what the visitor is waiting for, and move everything else behind it.' },
  },
  {
    id: 'luxe-dental', act: 0,
    place: 'The clinic',
    scene: 'White words on a pale button. The designer sees calm. A patient holding a phone in the sun sees nothing.',
    says: 'Is there a word on that button, or is it just shy?',
    turn: 'It was beautiful for everyone who could already read it.',
    story: { as: 'a patient with tired eyes', want: 'to read the button that books my visit', so: 'I do not have to ask someone for help' },
    what: 'A sample clinic site in Arabic and English, light and dark, with treatments, prices and booking.',
    why: 'The main colour was too pale behind white text. Text needs a contrast of at least 4.5 to 1, so that people with weaker sight can read it.',
    how: ['Measure the contrast instead of trusting the eye.', 'Use the darker step of the same colour family for text and buttons.', 'Send a smaller first picture and less movement code to phones.'],
    game: { title: 'Find the readable green', goal: 'Darken the button until everyone can read it, but keep it the clinic’s colour. The contrast is calculated live.', win: 'Readable, and still the same clinic.' },
    results: [
      { label: 'Accessibility score', before: '95', after: '100', bars: [95, 100] },
      { label: 'Speed score on a phone', before: '69', after: '87', bars: [69, 87] },
      { label: 'Largest picture or text', before: '4.22 s', after: '3.31 s', bars: [4.22, 3.31] },
      { label: 'Time the page ignores a finger', before: '247 ms', after: '126 ms', bars: [247, 126] },
    ],
    method: PHONE,
    open: 'The first text now appears 0.37 s later than before, while the page as a whole is ready sooner. That trade can still be improved.',
    cases: [
      { who: 'A patient', does: 'filters the treatments', gets: 'the ones that fit' },
      { who: 'An Arabic reader', does: 'switches the language', gets: 'the same page, mirrored' },
      { who: 'The clinic', does: 'opens the site at night', gets: 'a dark version that stays readable' },
    ],
    note: { title: 'Measure what you see', text: 'Readable is a number. Check it, because your own eyes will forgive too much.' },
  },
  {
    id: 'mostafa-nawareg', act: 0,
    place: 'The bookshop',
    scene: 'Forty books on the shelves. A reader who cannot see walks in, and every cover says the same word: image.',
    says: 'Image. Image. Image. Which one is the book?',
    turn: 'The page looked complete, and said nothing.',
    story: { as: 'a reader who uses a screen reader', want: 'to hear what each picture shows', so: 'I can find the right book like anyone else' },
    what: 'The site of a business consultant and author of 40 books: books, packages, conferences and consultation booking.',
    why: 'Search engines and screen readers cannot see. They depend on the words behind the pictures and on labels that say what a page is about.',
    how: ['Write a description for 25 pictures that had none.', 'Repair the labels that tell a search engine about books, videos and page order.', 'Fix the broken addresses on the English pages.'],
    game: { title: 'Say what is in the picture', goal: 'Give each picture the words a person would need if they could not see it.', win: 'Now the shelf can be heard.' },
    facts: [['40', 'books by one author, on one site'], ['25', 'pictures given a description'], ['97', 'accessibility score on a phone']],
    method: 'The descriptions are counted from the project history. The score is one check of the live site: the middle result of three runs. It is the client’s own site, so I measured it and changed nothing for this story.',
    open: 'Speed on a phone is the next thing I would improve.',
    cases: [
      { who: 'A reader', does: 'opens a book', gets: 'who it is for and what it teaches' },
      { who: 'A company', does: 'chooses a package', gets: 'a direct way to book a consultation' },
      { who: 'A search engine', does: 'reads the labels', gets: 'the difference between a book, a video and a page' },
    ],
    note: { title: 'Write for those who listen', text: 'If a picture matters, its words matter too.' },
  },
  {
    id: 'streamflow', act: 1,
    place: 'The night radio',
    scene: 'A listener jumps to the last chorus. Somewhere, a server picks up all 183 MB of the file.',
    says: 'I asked for one chorus. Why is the server carrying a piano up the stairs?',
    turn: 'The question was small. The answer was the whole library.',
    story: { as: 'a listener', want: 'to jump to any moment and find any song', so: 'the music never has to wait for the system' },
    what: 'A music platform with four roles: listeners, artists, moderators and administrators share one set of rules.',
    why: 'Long files, a big catalogue and many listeners at once. If every request does all the work, everyone waits for everyone else.',
    how: ['Send only the piece of the file that is about to play.', 'Let the database keep a word index, so a search never reads the whole catalogue.', 'Keep a fresh answer for 30 seconds, so the same question is not worked out twice.'],
    game: { title: 'Send only the piece', goal: 'The song is stored in 24 pieces of ten seconds. Three times, a listener jumps somewhere. Send the piece they need.', win: 'Three jumps, three pieces. The other 21 stayed home.' },
    results: [
      { label: 'Different searches a second', before: '29.1', after: '110.3', bars: [29.1, 110.3] },
      { label: 'The same search again, a second', before: '38.6', after: '668.1', bars: [38.6, 668.1] },
      { label: 'Usual wait for the song list', before: '456 ms', after: '127 ms', bars: [456, 127] },
      { label: 'App weight on a phone', before: '1,730 KB', after: '278 KB', bars: [1730, 278] },
      { label: 'Accessibility score', before: '81', after: '100', bars: [81, 100] },
    ],
    facts: [['14 ms', 'to answer a jump inside a 183 MB file'], ['71', 'REST endpoints'], ['4', 'roles']],
    method: 'My own computer, 50,000 invented songs, 20 listeners asking at the same time for ten seconds. The first version against the one that is live now, on the same day. Of two rounds, this is the one with the smaller gain in search. The app was measured on a simulated phone, before any covers load.',
    open: 'The settings offer sound quality, but true delivery at several qualities is not built yet.',
    cases: [
      { who: 'A listener', does: 'jumps to the chorus', gets: 'the sound, without the rest of the file' },
      { who: 'An artist', does: 'uploads an album', gets: 'a clear state: waiting, approved or refused' },
      { who: 'An administrator', does: 'reviews what is waiting', gets: 'one list for songs and albums' },
    ],
    note: { title: 'Answer the question asked', text: 'Send the part that is needed, and remember it for the next person.' },
  },
  {
    id: 'ding', act: 1,
    place: 'The crowded square',
    scene: 'A million posts lie in a pile. Mona wants to see her own three.',
    says: 'They are mine. Why is it reading everybody’s?',
    turn: 'The database did not know where to look, so it looked everywhere.',
    story: { as: 'a member of a social network', want: 'my feed, my posts and my messages at once', so: 'it feels like talking, not like waiting' },
    what: 'My graduation project, graded Excellent: a social network that notices when what people share turns heavy, and adjusts their feed to help.',
    why: 'A feed asks the same few questions all day. Without an index, each of them reads the whole table.',
    how: ['Write down the questions the screens really ask.', 'Give each one an index, sorted the way the answer is shown.', 'Test it with a million rows, because ten rows hide everything.'],
    game: { title: 'Find Mona’s posts', goal: 'Mona has three posts in this pile. Turn cards over until you find them, or build an index first.', win: 'With an index, three cards instead of sixteen.' },
    results: [
      { label: 'Feed of people you follow', before: '136.2 ms', after: '5.7 ms', bars: [136.2, 5.7] },
      { label: 'Posts on a profile', before: '101.5 ms', after: '1.57 ms', bars: [101.5, 1.57] },
      { label: 'Notifications', before: '74.7 ms', after: '1.42 ms', bars: [74.7, 1.42] },
      { label: 'Unread count', before: '74.6 ms', after: '0.70 ms', bars: [74.6, 0.7] },
    ],
    facts: [['67', 'data models'], ['224', 'REST endpoints'], ['Excellent', 'graduation project grade']],
    method: 'My own computer, PostgreSQL with one million invented posts and one million notifications. The usual time of a query, without indexes and with the ones the project uses.',
    open: 'This measures the database alone, not the whole trip to a phone.',
    cases: [
      { who: 'A member', does: 'opens the feed', gets: 'friends first, mixed with something new' },
      { who: 'Someone having a bad week', does: 'keeps posting', gets: 'a check-in from Noro and a lighter feed' },
      { who: 'Two friends', does: 'chat', gets: 'reactions and read receipts as they happen' },
    ],
    note: { title: 'Know where to look', text: 'An index is a promise to a question. Make it for the questions people really ask.' },
  },
  {
    id: 'smartq', act: 1,
    place: 'The exam hall',
    scene: 'The quiz ends. A whole class asks the same thing in the same second: am I first?',
    says: 'Did I win? Did I win? Did I win?',
    turn: 'A thousand people asked one question, and it was worked out a thousand times.',
    story: { as: 'a student who just finished a quiz', want: 'to see my place right away', so: 'I want to try again' },
    what: 'A quiz platform where students play and compete, and teachers run their own question bank.',
    why: 'The ranking is counted from every answer ever given. That keeps it honest, and makes it expensive to count again for each visitor.',
    how: ['Prepare an index that holds only correct answers.', 'Count the ranking in one question to the database.', 'Share the result for ten seconds, then count again.'],
    game: { title: 'How long is an answer true?', goal: '20 students ask every second. Choose how long to share one result: fewer than 10 counts a minute, and never older than 15 seconds.', win: 'Everyone sees a fresh ranking, and the database can breathe.' },
    results: [
      { label: 'Rankings served a second', before: '11.7', after: '2,447.9', bars: [11.7, 2447.9] },
      { label: 'Usual wait in a crowd', before: '1,457 ms', after: '7 ms', bars: [1457, 7] },
      { label: 'One student alone', before: '101 ms', after: '2.6 ms', bars: [101, 2.6] },
      { label: 'App weight on a phone', before: '491 KB', after: '196 KB', bars: [491, 196] },
    ],
    facts: [['6', 'Arabic voices that read the questions'], ['48', 'API routes']],
    method: 'The first version, before the rebuild. My own computer, 10,000 invented students with one million answers, 20 asking at the same time for ten seconds.', waiting: true,
    open: 'The shared result lives in the memory of one server. Several servers would need Redis.',
    cases: [
      { who: 'A student', does: 'finishes a quiz', gets: 'the score and a place in the ranking' },
      { who: 'A teacher', does: 'uploads a spreadsheet', gets: 'a question bank without typing it again' },
      { who: 'A student who reads slowly', does: 'presses listen', gets: 'the question in an Arabic voice' },
    ],
    note: { title: 'Work it out once', text: 'Decide how old an answer may be. Until then, share it.' },
  },
  {
    id: 'abjad', act: 1,
    place: 'The calligrapher’s desk',
    scene: 'A pen writes the word مستشفى. Between two movements it stops, takes the whole desk apart and builds it again.',
    says: 'The letter jumps as if it saw a cat. I cannot follow the hand.',
    turn: 'The work was right. It was done at the wrong moment.',
    story: { as: 'a student of Arabic calligraphy', want: 'to watch a letter being written, smoothly', so: 'my hand can learn the movement' },
    what: 'A desktop studio that turns Arabic text into stroke lessons, true to the outline of the typeface.',
    why: 'A smooth picture has about 16 ms for each frame. Every frame repeated work whose result never changed, and needed 256 ms.',
    how: ['Separate what changes from what stays the same.', 'Prepare the paths, the measurements and the drawing once for each word.', 'In every frame, move only the ink and the pen.'],
    game: { title: 'Once, or every frame?', goal: 'A frame has 16 ms. Decide which jobs are done once, before the pen starts, and which belong in every frame.', win: 'About 2 ms a frame. The hand moves, and the desk stays still.' },
    results: [
      { label: 'Time to finish one frame of مستشفى', before: '256.53 ms', after: '2.22 ms', bars: [256.53, 2.22] },
    ],
    facts: [['115×', 'faster in that frame'], ['44.5%', 'less markup to draw'], ['5', 'export formats']],
    method: 'One documented benchmark of a single word, from the project’s own log.',
    open: 'Letters in unusual joins still need a person to check them, in the separate review editor.',
    cases: [
      { who: 'A student', does: 'slows the lesson down', gets: 'each stroke, as often as needed' },
      { who: 'A teacher', does: 'types any word', gets: 'a lesson to export as a video or a picture' },
      { who: 'A reviewer', does: 'corrects a stroke', gets: 'one approved version, used everywhere' },
    ],
    note: { title: 'Prepare, then perform', text: 'Do the heavy work before the show. During the show, move only what moves.' },
  },
  {
    id: 'omnipos', act: 2,
    place: 'The corner shop',
    scene: 'The money is on the counter. The lights go out.',
    says: 'Did I sell the milk, or only say goodbye to it?',
    turn: 'Half a sale is worse than none.',
    story: { as: 'a shop owner', want: 'every sale saved completely, or not at all', so: 'the drawer and the shelves always agree' },
    what: 'A checkout and stock system that runs on the shop’s own computer, without internet or a subscription.',
    why: 'Small shops lose power and connection. A system that needs either one stops selling exactly when the shop is open.',
    how: ['Keep everything in a database on the shop’s computer.', 'Tie the invoice, the stock and the payment into one unit: all of it, or nothing.', 'Print afterwards, and try again in the background if the printer fails.'],
    game: { title: 'The power cut', goal: 'Tie together the steps that must happen as one. Then cut the power and see what is left.', win: 'All of it, or nothing. And the printer can fail without losing a sale.' },
    facts: [['0', 'connections needed to sell'], ['1', 'unit for invoice, stock and payment'], ['.NET 10', 'with SQLite, on the shop’s computer']],
    method: 'These describe the design. There are no speed measurements for this project yet.',
    open: 'I have not measured this one, so I give no speed numbers.',
    cases: [
      { who: 'A cashier', does: 'scans a barcode', gets: 'the item, the price and the new total' },
      { who: 'A shop owner', does: 'looks at the stock', gets: 'numbers that match the sales' },
      { who: 'A cashier with a jammed printer', does: 'keeps selling', gets: 'the receipts later' },
    ],
    note: { title: 'All or nothing', text: 'Tie together what must be true together. Leave the rest outside.' },
  },
  {
    id: 'karbala', act: 2,
    place: 'The thirteenth night',
    scene: 'Behind the quiz is a door with every answer. Hiding the handle does not lock it.',
    says: 'The page will not show me the answers. Fine. I will ask the database.',
    turn: 'A rule on the screen is a request. A rule in the database is a lock.',
    story: { as: 'a visitor in a quiz season', want: 'a contest where nobody can look ahead', so: 'my place means something' },
    what: 'An Arabic learning season of thirteen nights: something to read, to hear and to answer each night.',
    why: 'Anyone can talk to the server without using the page. The rules have to live where the data lives.',
    how: ['Write down who may read each column, and who may not.', 'Put that rule in the database, on every table.', 'Test it as a stranger: ask for everything, and count what comes back.'],
    game: { title: 'Guard the thirteenth night', goal: 'Decide what a visitor may read. The quiz has to work, and nobody may look ahead. Then send a curious visitor.', win: 'The quiz works, and the curious visitor leaves with nothing.' },
    facts: [['17', 'tables, each with its own rules'], ['46', 'access rules in the database'], ['13', 'nights of content']],
    method: 'Counted by building the database from the project’s own files.',
    open: 'The owner stopped the project after about four months of work, so it is not online. What is shown here is the finished work from that time.',
    cases: [
      { who: 'A visitor', does: 'opens tonight’s night', gets: 'the text, the recording and the quiz' },
      { who: 'A contestant', does: 'sends answers after the time', gets: 'a refusal from the server, not from the page' },
      { who: 'An organiser', does: 'adds a night', gets: 'it published, without a developer' },
    ],
    note: { title: 'Lock the data, not the page', text: 'Assume someone will knock without using your door.' },
  },
  {
    id: 'beeplayer-qa', act: 2,
    place: 'The living room',
    scene: 'Release night. Everyone says it works. I have a remote control and a list.',
    says: 'It works on my television. Case closed.',
    turn: '“It works” is a feeling. A test is a fact with a date.',
    story: { as: 'a viewer with only a remote', want: 'every button to do what it says', so: 'I can watch without thinking about the app' },
    what: 'Testing and code work for a streaming app: seven platforms, a backend review, a simpler video player, security fixes and a signed decision on the web release.',
    why: 'A television has no mouse and no keyboard. A lost focus means the viewer is stuck, and a small hole in an API is open to everyone.',
    how: ['Write what should happen before trying anything.', 'Try it, compare, and report only what differs.', 'Automate what must stay true, then sign with the limits written down.'],
    game: { title: 'Three bugs before release', goal: 'Use the remote. When something does not do what the note says, press Report. There are three bugs.', win: 'Three found. The release can be signed, with its limits written down.' },
    facts: [['132', 'API endpoints mapped'], ['3,601', 'requests in the load test, none failed'], ['39.7 ms', 'or less for 95 of 100 requests'], ['2', 'security faults found, then closed']],
    method: 'From the test reports of the project. The load test used 20 simulated users.',
    open: '20 users say nothing about thousands. The release note says so too.',
    cases: [
      { who: 'A viewer', does: 'closes the on-screen keyboard', gets: 'the remote working again' },
      { who: 'A developer', does: 'opens a bug report', gets: 'the steps, what was expected and what happened' },
      { who: 'The product owner', does: 'reads the release note', gets: 'a decision with its limits' },
    ],
    note: { title: 'Trust what you tested', text: 'Say what you checked, what you found, and what you did not check.' },
  },
];

/** The portfolio before this one. Not a stop: nothing here is left to solve. */
export const PAST: Brief = {
  id: 'old-portfolio',
  what: 'My portfolio from February to November 2026, in three designs.',
  story: { as: 'someone who may hire me', want: 'to know how this person works', so: 'I can decide before the coffee gets cold' },
  results: [
    { label: 'Speed score on a phone', before: '80', after: '90', bars: [80, 90] },
    { label: 'First text on screen', before: '3.76 s', after: '2.08 s', bars: [3.76, 2.08] },
    { label: 'Accessibility score', before: '85', after: '100', bars: [85, 100] },
    { label: 'Search engine score', before: '82', after: '100', bars: [82, 100] },
  ],
  facts: [['136', 'commits before this version'], ['14', 'of them mention the loader']],
  method: 'The first version against the last old one, both rebuilt from their commits. ' + PHONE + ' The robot version in between scored 76.',
  open: 'The robot was never measured on a computer, only seen.',
  cases: [
    { who: 'A visitor on a computer', does: 'waits for the loader', gets: 'a robot that moves' },
    { who: 'A visitor on a phone', does: 'waits for the same loader', gets: 'the same text, without the robot' },
    { who: 'A recruiter', does: 'scrolls to the skills', gets: 'a long list, and no idea how I think' },
  ],
  note: { title: 'Ask why there is a wait', text: 'Before you make the waiting nicer, check if anyone has to wait at all.' },
};

/** A project with a full page and no stop in the street, so it has no puzzle. */
export const TA3ALLAM: Brief = {
  id: 'ta3allam',
  what: 'An Arabic course platform for a trainer: courses, payments, live sessions, certificates and an admin area.',
  story: { as: 'a trainer who sells courses', want: 'one place to teach, sell and follow my students', so: 'I can spend my time on the lessons' },
  results: [
    { label: 'Admin home opens', before: '1,239 ms', after: '288 ms', bars: [1239, 288] },
    { label: 'Images on the first visit', before: '960 KB', after: '270 KB', bars: [960, 270] },
  ],
  facts: [['26', 'tables, each with row-level security'], ['56', 'payment checks in the test run'], ['34', 'steps in the history of the database']],
  method: 'One run of the same script on the live site, on 11 and 12 October 2026, so a guide and not a promise. The tables were counted from the project’s own files. The payment checks used a simulated provider.',
  open: 'Refunds, and continuing a video from the exact second, are not built yet.',
  cases: [
    { who: 'A student', does: 'pays, then closes the page too early', gets: 'the course, because the server hears it from the provider' },
    { who: 'A visitor', does: 'opens the success address without paying', gets: 'nothing' },
    { who: 'An administrator', does: 'gives a course for one month', gets: 'access that ends by itself, with the notes kept' },
  ],
  note: { title: 'Ask the source', text: 'When the answer opens a door, do not take it from the person at the door.' },
};

/** Also without a stop. Its results compare two methods, not two dates. */
export const KIDS_CLINIC: Brief = {
  id: 'kids-clinic',
  what: 'A clinic and hospital system in Arabic and English: turns, beds, surgeries, emergency, prescriptions and bills.',
  story: { as: 'a parent in a waiting room', want: 'to know when our turn will come', so: 'my child can wait at home or outside' },
  compared: true,
  results: [
    { label: 'Average error in predicting a turn', before: '7.5 min', after: '4.6 min', bars: [7.5, 4.6] },
    { label: 'Steady weeks with a false illness warning', before: '51.4%', after: '2.5%', bars: [51.4, 2.5] },
  ],
  facts: [['586', 'automated tests, all passing'], ['69', 'tables, filled with 120,000 invented patients'], ['12', 'screen sizes checked in both languages']],
  method: 'Every clinic and patient is invented, so the numbers show that the methods work, not how exact they are in a real clinic. The simple rule is what a person would do without the app.',
  open: 'No real clinic uses it. A doctor must enter and approve the doses, vaccine dates and warning scores first.',
  cases: [
    { who: 'A family', does: 'opens a private link on the phone', gets: 'a time to come, and no patient names' },
    { who: 'A doctor', does: 'prescribes two medicines that harm each other', gets: 'a warning, even if another doctor here wrote the first one' },
    { who: 'A nurse', does: 'moves a patient into a bed that may carry a disease', gets: 'a question that needs a clear yes' },
  ],
  note: { title: 'Beat the simple rule', text: 'Before you trust a clever method, compare it with what a person would do anyway.' },
};

/** Also without a stop. */
export const WINKY: Brief = {
  id: 'winky',
  what: 'A messenger where a username replaces the phone number, and the server carries messages it cannot read.',
  story: { as: 'someone who sells, studies or meets people online', want: 'to chat without giving out my number', so: 'nobody keeps my number afterwards' },
  results: [
    { label: 'Reloads that lost a message', before: '7/36', after: '0/36', bars: [7, 0] },
  ],
  facts: [['282', 'automated tests, run by GitHub on every push'], ['7', 'pictures to compare when a new device is let in'], ['16', 'people at most in one call'], ['280 px', 'the narrowest phone checked, in both languages']],
  method: 'I reloaded the receiver’s page 0 to 0.3 seconds after a key was sent, 36 times before the fix and 36 times after it, on my own computer with invented people.',
  open: 'It is not live yet. Notifications were tested with a stand-in for the browsers\' push services, and calls on one computer, not between real phones. Nobody independent has reviewed its security.',
  cases: [
    { who: 'A stranger', does: 'finds my username', gets: 'one request, until I say yes' },
    { who: 'A person on a train', does: 'writes with no signal', gets: 'messages that leave by themselves later, once and in order' },
    { who: 'Someone taken out of a group', does: 'keeps the app open', gets: 'nothing that is written next' },
  ],
  note: { title: 'Cut the power on purpose', text: 'A step that is safe before and after can still break in the middle. Stop it there and look.' },
};

/** The rebuilt app. The puzzle in the street is about the ranking of the first version, and keeps its own numbers. */
export const SMARTQ: Brief = {
  id: 'smartq',
  what: 'A learning game where students play, practise and compete, and teachers see which topics need another lesson.',
  story: { as: 'a student who finds quizzes boring', want: 'questions that fit me and never come back', so: 'I want one more' },
  compared: true,
  results: [
    { label: 'Questions for an equally exact exam', before: '30', after: '18', bars: [30, 18] },
  ],
  facts: [['4,049', 'confirmed answers, and none lost when one of three servers stopped'], ['90%', 'of planted wrong keys found after 100 answers, with one false alarm in 4,000 good questions'], ['265', 'automated tests']],
  method: 'The load test ran 856 simulated users on one laptop. The exam and the wrong keys were measured in simulated classes: 30 fixed questions against 18 chosen for each student.',
  open: 'It is online on a small free server, and no real school uses it. The Android app has run only on a simulated phone.',
  cases: [
    { who: 'A student', does: 'fails a level', gets: 'another try, with new questions' },
    { who: 'A teacher', does: 'marks the wrong answer as right', gets: 'a warning, once the strong students disagree' },
    { who: 'A student in an exam', does: 'loses the connection', gets: 'the same question, with every answer still there' },
  ],
  note: { title: 'Save it, then say so', text: 'Tell people their work is safe only after it is.' },
};

/** Only these projects can be played. */
export const hasStop = (id: string) => STOPS.some((s) => s.id === id);

/** The user story, use cases and numbers of any project. */
export const briefOf = (id: string): Brief => [SMARTQ, ...STOPS, TA3ALLAM, KIDS_CLINIC, WINKY].find((s) => s.id === id) ?? PAST;

/** The last panel: six faults, and the notes that answer them. The first option is the right one. */
export const FINALE: { says: string; notes: [string, string, string] }[] = [
  { says: 'The first screen waits for the footer.', notes: ['hotel-pro', 'ding', 'omnipos'] },
  { says: 'The new icons weigh more than the whole page.', notes: ['ahmed-hakim', 'karbala', 'smartq'] },
  { says: 'One profile takes as long as reading every profile.', notes: ['ding', 'dr-sara-ragab', 'beeplayer-qa'] },
  { says: 'The money was taken, and the order was never saved.', notes: ['omnipos', 'abjad', 'hotel-pro'] },
  { says: 'A stranger asked the server directly and got the private list.', notes: ['karbala', 'streamflow', 'khaled-nasser'] },
  { says: '“It should be fine.” Can we release?', notes: ['beeplayer-qa', 'smartq', 'luxe-dental'] },
];
