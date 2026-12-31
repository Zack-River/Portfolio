/** Short answers to what people ask first. Shown on the about page and in llms.txt. */
export const QUESTIONS: { ask: string; answer: string; link?: [string, string] }[] = [
  { ask: 'Who is Zack River?', answer: 'Zack River is the pen name of Abdallah Wageeh, a software engineer from Greater Cairo, Egypt.' },
  { ask: 'What does he build?', answer: 'Backend systems first: APIs, databases, permissions and background jobs, mostly with Node.js, NestJS and PostgreSQL. Then the screens on top of them, with React and Next.js.' },
  { ask: 'Is he available now?', answer: 'He is in military service, expected to finish around April 2028. Write before you plan a start date, and he will tell you what is possible.', link: ['/contact', 'Write to me'] },
  { ask: 'Which project should I read first?', answer: 'Abjad, a desktop studio for Arabic calligraphy. One frame of its animation went from 256.53 ms to 2.22 ms.', link: ['/projects/abjad', 'Read the case'] },
  { ask: 'Which languages does he work in?', answer: 'Arabic is his mother tongue and his English is fluent. This whole site is in both.' },
];
