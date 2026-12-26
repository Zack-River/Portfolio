/** How I think, shown through three real decisions. */
export const VOICES_INSIDE = [
  { name: 'The end first', does: 'I see the finished thing, then walk back to today.' },
  { name: 'The truth', does: 'I go quiet and dig until I know what is really happening.' },
  { name: 'The standard', does: 'If I know it is wrong, I cannot leave it.' },
  { name: 'The calm', does: 'I look for the one version every part can live with.' },
  { name: 'The focus', does: 'One problem, completely. I guard the time and the resources it needs.' },
] as const;

export const DECISIONS = [
  {
    id: 'abjad', name: 'A letter that jumps',
    thoughts: [
      'A student watches the hand and forgets there is a program. Everything that breaks that has to go.',
      'It is not the letter. Each part of the system draws from its own copy of it.',
      'I could hide the jump with another patch. It would still be wrong underneath.',
      'One shape, one path, one renderer. The studio and the export stop arguing.',
      'So the frame carries only what moves. All the rest is prepared before the pen starts.',
    ],
    decision: 'Rebuild it around one version of the truth. One frame went from 256.53 ms to 2.22 ms.',
  },
  {
    id: 'smartq', name: 'A class that all asks at once',
    thoughts: [
      'The quiz ends, everyone looks up, and the ranking is simply there.',
      'The same count runs again for every student. A thousand questions, one answer.',
      'The ranking still has to come from the real answers. No stored score that can drift away.',
      'Fresh for the student, light for the database. Ten seconds is an age both can accept.',
      'One index with only the correct answers, one query, one shared result. Nothing else.',
    ],
    decision: 'Count once and share it for ten seconds. In my test, 11.7 rankings a second became 2,447.9.',
  },
  {
    id: 'karbala', name: 'A quiz someone could cheat',
    thoughts: [
      'On the last night, the winner is someone who earned it.',
      'The page hides the answers. The page is not the only way in.',
      'A contest that can be cheated is not a small bug. It is unfair to everyone who played.',
      'Visitors read freely, organisers work freely, and neither has to think about the rules.',
      'Put the rule where the data lives. Then no page can forget it.',
    ],
    decision: 'Rules in the database itself: 46 of them, over 17 tables.',
  },
] as const;

/** For the About page: what stays the same in all my work, and where to check it. */
export const HABITS = [
  { name: 'Start from the end', text: 'I plan from the end. Before the first line of code I want to know what the system should still look like in two years.', proof: 'abjad' },
  { name: 'Firm, and quiet', text: 'I improve things because they should be right, not to win an argument. The correction is firm and the voice stays low.', proof: 'luxe-dental' },
  { name: 'Right, true, whole', text: 'Three questions I ask of everything: is it right, is it true, and does it hold together?', proof: 'beeplayer-qa' },
  { name: 'Depth, then care', text: 'I would rather go all the way into one thing than touch ten. And I do not waste what it runs on: time, memory or money.', proof: 'streamflow' },
] as const;
