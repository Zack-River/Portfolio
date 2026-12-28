export const PROFILE = {
  name: 'Zack River',
  realName: 'Abdallah Wageeh',
  title: 'Software Engineer',
  city: 'Qalyubia, Egypt',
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

/** The project shown first and widest on the home page. */
export const HOME_LEAD = 'ta3allam';

/** The other projects on the home page. `cut` is the panel edge that slants. */
export const HOME_WORK = [
  { id: 'streamflow', cut: 'cr' },
  { id: 'smartq', cut: 'cl' },
  { id: 'karbala', cut: 'cr' },
  { id: 'beeplayer-qa', cut: 'cl' },
];

/** Word for word from https://mostaql.com/u/ZackRiver. The Arabic originals are in data/ar.ts. */
export const VOICES = [
  { name: 'Mostafa N.', image: '/clients/mostafa.webp', about: 'A site that had to look right on phones', text: 'Very professional and respectful.' },
  { name: 'Ali I.', image: '/clients/ahmed.webp', about: 'Testing a TV app', text: 'Everything asked for was finished, quickly and precisely. Thank you.' },
  { name: 'Heba A.', image: '/clients/heba.webp', about: 'Changes to a PHP project', text: 'The code is very nice, thank you very much.' },
];

export const CV = {
  summary:
    'Software engineer focused on backend development with Node.js, NestJS and Express, PostgreSQL, MongoDB and Redis. Builds real-time applications, recommendation feeds and REST APIs that stay maintainable.',
  experience: [
    { role: 'Military service', period: '2026 – Present, expected to finish in April 2028' },
    {
      role: 'Freelance Software Engineer',
      place: 'Independent, Qalyubia',
      period: '2025 – Present',
      points: [
        'Qarbla, an Arabic learning platform: Supabase backend in a team of four, 46 security policies, timed quizzes.',
        'Ta3allam, a course platform built alone with Next.js and Supabase: payments, live sessions and an admin dashboard.',
        'BeePlayer, a streaming app: tested 7 platforms, reviewed the backend, split up the player, wrote security fixes.',
        'OmniPOS, an offline point of sale built for a customer with .NET: a sale is never half saved.',
        'Websites for consultants, including new pages and about 47 fixes on a WordPress site.',
      ],
    },
    {
      role: 'Junior Software Engineer',
      place: 'Pointer Advertising, Remote',
      period: 'Sep 2025 – Apr 2026',
      points: ['Full-stack work with React, NestJS, Express.js, PostgreSQL, MySQL and MongoDB.'],
    },
  ] as { role: string; place?: string; period: string; note?: string; points?: string[] }[],
  projects: [
    { id: 'ding', points: ['Led a team of eight, designed the backend and built it with a teammate: 224 REST endpoints and 67 PostgreSQL models. Indexes cut the feed query from 136 ms to 6 ms on a million test posts.', 'Built a feed on a Neo4j social graph with Redis caching, real-time chat, sentiment analysis and a local AI companion.'] },
    { id: 'streamflow', points: ['Personal project: grew from Ghanily, my training backend, into a full-stack app with a frontend teammate.', 'Designed 71 REST endpoints and four roles. Audio streaming answers a jump inside a 183 MB file in 14 ms.', 'Made search about 4 times faster on 50,000 songs in a local test. Added 200 API tests that run on every push to main.'] },
    { id: 'abjad', points: ['Unified text shaping, stroke data and rendering in one pipeline shared by the studio and every export format.', 'Cut frame generation from 256.53 ms to 2.22 ms in a documented benchmark by moving work out of the frame loop.'] },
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
    ['Programming', 'JavaScript, TypeScript, C#, PHP, SQL, HTML, CSS'],
    ['Backend', 'Node.js, NestJS, Express.js, Laravel, ASP.NET Core, Prisma, Mongoose, REST APIs, WebSockets, JWT, OAuth2'],
    ['Frontend', 'React, Next.js, Angular, Redux, Tailwind CSS'],
    ['Databases', 'PostgreSQL, Supabase, MySQL, MongoDB, Neo4j, Redis'],
    ['Tools', 'Docker, Linux, Nginx, CI/CD, Git, Kubernetes, Terraform, RabbitMQ, BullMQ, AWS, Stripe, Paymob, Salla, Cloudinary'],
    ['Practice', 'System design, SOLID, database design, query optimisation, API testing, Playwright, SRS documentation, Agile'],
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
  { when: '2025', title: 'Freelance', text: 'Client work begins: Qarbla, then BeePlayer, OmniPOS, Ta3allam and a run of websites. In my own time, Streamflow grows from a training project into a full-stack platform. From September, a remote role at Pointer Advertising too.' },
  { when: 'Jun 2026', title: 'Graduated', text: 'Finished with Very Good. Ding, the graduation project, was graded Excellent.' },
  { when: 'Late 2026', title: 'Military service', text: 'Serving now, expected to finish around April 2028.' },
];

export const SKILLS: [string, string][] = [
  ['Backend', 'NestJS, Express.js, Laravel, ASP.NET Core, REST APIs, authentication, authorization, JWT, OAuth2, Google sign-in, Bcrypt'],
  ['Frontend and design', 'React, Next.js, Angular, Redux, Tailwind CSS, Figma, wireframes, prototypes, design systems'],
  ['Databases', 'PostgreSQL, Supabase, MySQL, MongoDB, Neo4j, Redis'],
  ['Infrastructure', 'Docker, Kubernetes, Terraform, Nginx, PM2, RabbitMQ, BullMQ, AWS'],
  ['Architecture', 'Multi-tenant SaaS, clean architecture, performance, security, production deployment'],
  ['Real time', 'WebSockets, Socket.IO, WebRTC'],
  ['Integrations', 'Stripe, Paymob, Salla, Cloudinary, delivery APIs'],
  ['Documentation', 'IEEE documents, SRS, use cases, ERD, database design, agile planning and backlogs'],
  ['Built before', 'Marketplaces, booking platforms, CMS, admin dashboards, internal business systems, AI applications, data analytics, real-time platforms'],
  ['Languages', 'Arabic (native), English (fluent)'],
];
