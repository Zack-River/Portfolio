export const PROFILE = {
  name: 'Zack River',
  realName: 'Abdallah Wageeh',
  title: 'Software Engineer',
  city: 'Greater Cairo, Egypt',
  email: 'zackriver.dev@gmail.com',
  phone: '+20 120 102 4880',
  whatsapp: 'https://wa.me/201201024880',
  website: 'zackriver.com',
  github: 'github.com/Zack-River',
  linkedin: 'linkedin.com/in/zackriver',
  cvFile: '/abdallah-wageeh-cv.pdf',
  cvFileAr: '/abdallah-wageeh-cv-ar.pdf',
};

export const SITE = {
  url: 'https://www.zackriver.com',
  social: [
    { name: 'LinkedIn', url: 'https://linkedin.com/in/zackriver' },
    { name: 'GitHub', url: 'https://github.com/Zack-River' },
    { name: 'Mostaql', url: 'https://mostaql.com/u/ZackRiver' },
    { name: 'Facebook', url: 'https://facebook.com/zack0river' },
  ],
};

/** The three projects right under the cover, for people in a hurry. `mine` says what kind of work it was, `fact` is one measured result. */
export const HOME_FIRST = [
  { id: 'ta3allam', mine: 'Client work, built alone, live', fact: ['1,239 to 288 ms', 'for the admin home to open, in one run on the live site'] },
  { id: 'streamflow', mine: 'Personal project with a teammate, live', fact: ['29.1 to 110.3', 'different searches a second, in a local test with 50,000 songs'] },
  { id: 'kids-clinic', mine: 'Began as client work, then rebuilt alone', fact: ['4.6 minutes', 'average error when predicting a patient’s turn, against 7.5 for the usual rule, in simulated clinics'] },
];

/** The project shown first and widest in "Also on my desk". */
export const HOME_LEAD = 'winky';

/** The other projects on the home page. `cut` is the panel edge that slants, `at` the part of the picture to keep when the sides are cropped. */
export const HOME_WORK: { id: string; cut: string; at?: string }[] = [
  { id: 'smartq', cut: 'cr', at: '0%' },
  { id: 'abjad', cut: 'cl', at: '100%' },
  { id: 'ding', cut: 'cr' },
  { id: 'beeplayer-qa', cut: 'cl' },
];

/** Word for word from https://mostaql.com/u/ZackRiver. The Arabic originals are in data/ar.ts. */
export const VOICES = [
  { name: 'Mostafa N.', image: '/clients/mostafa.webp', about: 'A site that had to look right on phones', text: 'Very professional and respectful.' },
  { name: 'Ali I.', image: '/clients/ahmed.webp', about: 'Testing a TV app', text: 'Everything asked for was finished, quickly and precisely. Thank you.' },
  { name: 'Heba A.', image: '/clients/heba.webp', about: 'Changes to a PHP project', text: 'The code is very nice, thank you very much.' },
];

export const CV = {
  title: 'Software Engineer, Backend and Full-Stack',
  summary:
    'Backend-focused full-stack software engineer. I build REST APIs and real-time apps with Node.js, NestJS, React and PostgreSQL, improve database performance, and test what I ship.',
  experience: [
    { role: 'Military service', period: 'Dec 2026 – Present', note: 'Expected to finish in April 2028.' },
    {
      role: 'Freelance Software Engineer',
      place: 'Independent, Greater Cairo',
      period: 'Sep 2025 – Present',
      points: [
        'Built the Supabase backend of Qarbla (GitHub), an Arabic learning platform, in a team of four: 46 security policies.',
        'Built Ta3allam, a course platform, alone with Next.js and Supabase: payments, live sessions and an admin dashboard.',
        'Built Kids Clinic (GitHub) as freelance work in Laravel, then rebuilt it alone in NestJS: 243 endpoints and 586 tests. The rebuild plans beds and surgeries. Turns were off by 4.6 minutes in simulated clinics, against 7.5 for the usual rule.',
        'Built SmartQ (GitHub), a quiz app and my first freelance job, then rebuilt it alone in TypeScript as an online game.',
        'Built and sold Abjad, an Arabic calligraphy studio in Electron: one frame fell from 256.53 to 2.22 ms in a benchmark.',
        'Tested BeePlayer, a streaming app, on 7 platforms, reviewed its backend, split up its player and wrote security fixes.',
        'Built OmniPOS, an offline point of sale, for a customer with .NET and SQLite: each sale is saved whole or not at all.',
        "Built sites for consultants, a landing page for Dr. Sara Ragab's AI guide, and about 47 fixes for a WordPress site.",
      ],
    },
  ] as { role: string; place?: string; period: string; note?: string; points?: string[] }[],
  projects: [
    { id: 'ding', points: ['Led a team of eight, designed the backend and built it with a teammate: 224 REST endpoints and 67 PostgreSQL models.', 'Indexes cut the feed query from 136 to 6 ms on a million test posts. Neo4j feed, real-time chat, a local AI companion.'] },
    { id: 'winky', points: ['Built a personal project: end-to-end encrypted chats, groups and calls with no phone numbers, and 282 automated tests.', 'Works offline and on several devices. Found and fixed a fault that lost a message in 7 of 36 reloads, now 0 of 36.'] },
    { id: 'streamflow', points: ['Built a personal project with a frontend teammate: 71 REST endpoints, four roles, and a jump in a 183 MB file in 14 ms.', 'Made search about 4 times faster on 50,000 songs in a local test. Added 221 API tests that run on every push to main.'] },
  ],
  training: [
    { role: 'MEAN Stack Trainee', place: 'National Telecommunication Institute (NTI)', period: 'Jun 2025 – Sep 2025', note: 'Built an Instagram clone, a music streaming backend and, with a team, a food-delivery platform.', certificate: 'https://drive.google.com/file/d/1jctAU3yMyxMliebGVIpWO-4S_IOPUSBF/view?usp=sharing' },
    { role: '.NET Web Developer Trainee', place: 'Digital Egypt Pioneers Initiative (DEPI)', period: 'Apr 2024 – Oct 2024', note: 'Built a full web application with ASP.NET MVC, Entity Framework and SQL Server.', certificate: 'https://drive.google.com/file/d/1oJ6ODnjqUaUBpa0eDuUPOJVJDa0yJN7z/view?usp=sharing' },
  ],
  education: {
    role: 'Bachelor of Computer Science',
    place: 'Higher Institute of Computers and Information Technology, El Shorouk Academy',
    period: 'Oct 2022 – Jun 2026',
    note: 'Grade: Very Good. Graduation project, Ding: Excellent.',
  },
  skills: [
    ['Programming languages', 'JavaScript, TypeScript, SQL'],
    ['Backend', 'Node.js, NestJS, Express.js, Fastify, REST APIs, WebSockets, Socket.IO, BullMQ'],
    ['Frontend', 'React, Next.js, Tailwind CSS, HTML, CSS'],
    ['Databases', 'PostgreSQL, Supabase, MySQL, MongoDB, Neo4j, Redis, Prisma, database design, query optimization'],
    ['Security', 'Authentication, role-based access control (RBAC), JWT, OAuth2, row-level security'],
    ['Testing', 'Playwright, Vitest, Jest, unit testing, integration testing, end-to-end testing, API testing'],
    ['DevOps', 'Docker, GitHub Actions, CI/CD, Nginx, Linux, Git'],
    ['Languages', 'Arabic (native), English (fluent)'],
  ],
};

/** Recordings are in public/audio. */
export const VOICE_NOTES = [
  { name: 'Dr. Mostafa Nawareg', src: '/audio/MostafaNawareg.mp3' },
  { name: 'Ahmed Sobhy', src: '/audio/ahmed-sobhy.mp3' },
];

export const ROAD = [
  { when: 'Oct 2022', title: 'Computer science', text: 'Started my degree, focused on software engineering and backend architecture.' },
  { when: 'Apr 2024', title: 'DEPI', text: 'Six months of C#, ASP.NET and SQL Server. Built a full web application with ASP.NET MVC.' },
  { when: 'Jun 2025', title: 'NTI', text: 'The MEAN stack. Built an Instagram clone, a music streaming backend and, with a team, a food-delivery platform.' },
  { when: 'Sep 2025', title: 'Freelance', text: 'Client work begins: Qarbla, then BeePlayer, OmniPOS, Ta3allam and a run of websites. In my own time, Streamflow grows from a training project into a full-stack platform.' },
  { when: 'Jun 2026', title: 'Graduated', text: 'Finished with Very Good. Ding, the graduation project, was graded Excellent.' },
  { when: 'Dec 2026', title: 'Military service', text: 'Serving now, expected to finish around April 2028.' },
];

export const SKILLS: [string, string][] = [
  ['Programming languages', 'JavaScript, TypeScript, SQL'],
  ['Backend', 'Node.js, NestJS, Express.js, Fastify, REST APIs, authentication, authorization, JWT, OAuth2, Google sign-in, Bcrypt'],
  ['Frontend and design', 'React, Next.js, Tailwind CSS, HTML, CSS, Figma, wireframes, prototypes, design systems'],
  ['Databases', 'PostgreSQL, Supabase, MySQL, MongoDB, Neo4j, Redis, Prisma'],
  ['Infrastructure', 'Docker, Nginx, BullMQ, GitHub Actions, CI/CD, Linux, Git'],
  ['Architecture', 'Multi-tenant SaaS, clean architecture, performance, security, production deployment'],
  ['Real time', 'WebSockets, Socket.IO, WebRTC'],
  ['Integrations', 'Cloudinary, LiveKit'],
  ['Documentation', 'IEEE documents, SRS, use cases, ERD, database design, agile planning and backlogs'],
  ['Built before', 'Marketplaces, booking platforms, CMS, admin dashboards, internal business systems, AI applications, data analytics, real-time platforms'],
  ['Languages', 'Arabic (native), English (fluent)'],
];
