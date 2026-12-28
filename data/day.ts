/** The home page is one working day: five small jobs, then a payslip. Numbers come from data/story.ts. */
export interface Job {
  /** Anchor on the page, and the key that remembers it is finished. */
  id: string;
  hour: string;
  title: string;
  /** The project it is taken from. */
  project: string;
  they?: string;
  me: string;
  /** Said once the job is done. */
  after?: string;
  /** The way into the next hour. */
  next: string;
  /** The line on the payslip. */
  paid: string;
}

/** Places on the street in the story. The other projects have no stop there, and counting them here would load the whole story on the home page. */
export const PLACES = 13;

export const JOBS: Job[] = [
  {
    id: 'ahmed-hakim', project: 'ahmed-hakim', hour: '09:00', title: 'The page that packed everything',
    they: 'I only wanted the lawyer’s phone number. I could have walked to his office by now.',
    me: 'The page needs five icons. It brought the whole shop, just in case.',
    after: 'On the live sample site, the first text now arrives six seconds sooner. In six seconds, people find another lawyer.',
    next: 'a million posts, and Mona is not happy', paid: 'Packed five icons, left the shop at home',
  },
  {
    id: 'ding', project: 'ding', hour: '11:00', title: 'Mona cannot find her posts',
    they: 'I wrote three posts. Why is it reading everybody’s?',
    me: 'It does not know where to look, so it looks everywhere. I do the same with my keys.',
    after: 'The real pile had a million posts. Nobody turned those over by hand.',
    next: 'lunch, with homework', paid: 'Found Mona’s posts, but not Zack’s keys',
  },
  {
    id: 'day-letter', project: 'abjad', hour: '13:00', title: 'Lunch. We draw a letter.',
    me: 'Other people nap. I taught a computer to write Arabic by hand. Your turn: start at the dot, and do not worry about shaking.',
    after: 'You moved like a human, and it came out like a typeface. That is the whole trick behind Abjad.',
    next: 'nothing will go wrong', paid: 'Drew one letter during lunch',
  },
  {
    id: 'omnipos', project: 'omnipos', hour: '15:00', title: 'Something went wrong',
    they: 'The money is on the counter and the lights are off. Did I sell the milk or not?',
    me: 'Half of it. That is the worst possible answer, so let us make it impossible.',
    after: 'Now a sale happens completely or not at all. The printer may sulk. The money is safe.',
    next: 'the only meeting of the day', paid: 'Survived a power cut',
  },
  {
    id: 'day-mind', project: 'abjad', hour: '16:00', title: 'The only meeting of the day',
    me: 'I said no meetings. This one is inside my head, so it starts on time.',
    next: 'you get paid', paid: 'Sat through a meeting that ended with a decision',
  },
];
