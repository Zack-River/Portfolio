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

/** Projects on the home page. `cut` is the panel edge that slants. */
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
    { role: 'Military service', period: '2026 – Present', note: 'Expected to finish in April 2028.' },
    {
      role: 'Freelance Software Engineer',
      place: 'Independent, Qalyubia',
      period: '2025 – 2026',
      points: [
        'Qarbla, an Arabic learning platform: owned the backend on Supabase, with 17 PostgreSQL tables, 46 row-level security policies and a timed quiz engine graded on the server.',
        'Streamflow, a music platform: designed 74 REST endpoints in Express and MongoDB, with byte-range audio streaming that answers a jump inside a 183 MB file in 14 ms, and four access roles.',
        'BeePlayer, a streaming app: mapped 132 API endpoints, automated tests with Playwright and k6, and tested the web and TV apps through to release sign-off.',
        'Designed and launched websites for consultants, a clinic and a law practice.',
      ],
    },
  ],
  projects: [
    { id: 'ding', points: ['Architected the backend: 224 REST endpoints and 67 PostgreSQL models. Indexes cut the feed query from 136 ms to 6 ms on a million test posts.', 'Built the feed on a Neo4j social graph with Redis caching, and real-time chat over WebSockets.', 'Added sentiment analysis, mood profiles and an AI companion on a locally hosted language model.'] },
    { id: 'abjad', points: ['Unified text shaping, stroke data and rendering in one pipeline shared by the studio and every export format.', 'Cut frame generation from 256.53 ms to 2.22 ms in a documented benchmark by moving work out of the frame loop.'] },
    { id: 'omnipos', points: ['Built an offline-first point of sale with atomic transactions and thermal printing that retries in the background.'] },
  ],
  training: [
    { role: 'Full Stack Trainee, MEAN Stack', place: 'National Telecommunication Institute (NTI)', period: 'Jun 2025 – Sep 2025', note: 'Built a full-stack Instagram clone and the backend of a Spotify clone.', certificate: 'https://drive.google.com/file/d/1jctAU3yMyxMliebGVIpWO-4S_IOPUSBF/view?usp=sharing' },
    { role: 'Full Stack Developer, ASP.NET Core and Angular', place: 'Digital Egypt Pioneers Initiative (DEPI)', period: 'Apr 2024 – May 2025', note: 'Built an e-commerce platform with .NET Core, Angular, Stripe and Redis.', certificate: 'https://drive.google.com/file/d/1oJ6ODnjqUaUBpa0eDuUPOJVJDa0yJN7z/view?usp=sharing' },
  ],
  education: {
    role: 'Bachelor of Computer Science',
    place: 'SHA Academy Higher Institute, College of Computer Science',
    period: 'Oct 2022 – Jun 2026',
    note: 'Grade: Very Good. Graduation project, Ding: Excellent.',
    certificate: 'https://drive.google.com/file/d/1-BtKyydcWBVWHrPoVE5LGvUwUq_VO1G8/view?usp=drive_link',
  },
  skills: [
    ['Programming', 'JavaScript, TypeScript, C#, PHP, SQL, HTML, CSS'],
    ['Backend', 'Node.js, NestJS, Express.js, Laravel, ASP.NET Core, Prisma, Mongoose, REST APIs, WebSockets, JWT, OAuth2'],
    ['Frontend', 'React, Next.js, Angular, Redux, Zustand, Three.js'],
    ['Databases', 'PostgreSQL, MySQL, MongoDB, Neo4j, Redis'],
    ['Infrastructure', 'Docker, Linux, Nginx, CI/CD, Git, Kubernetes, Terraform, RabbitMQ, BullMQ, AWS'],
    ['Integrations', 'Stripe, Paymob, Salla, Cloudinary, Ollama'],
    ['Practice', 'System design, SOLID, database design, query optimisation, Playwright, k6, SRS documentation, Agile'],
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
  { when: 'Apr 2024', title: 'DEPI', text: 'A year of ASP.NET Core and Angular. Built an e-commerce platform with Stripe and Redis.' },
  { when: 'Jun 2025', title: 'NTI', text: 'The MEAN stack. Built an Instagram clone and the backend of a Spotify clone.' },
  { when: '2025', title: 'Freelance', text: 'Client work begins: Streamflow and Qarbla, then BeePlayer and a run of websites.' },
  { when: 'Jun 2026', title: 'Graduated', text: 'Finished with Very Good. Ding, the graduation project, was graded Excellent.' },
  { when: 'Late 2026', title: 'Military service', text: 'Serving now, expected to finish around April 2028.' },
];

export const SKILLS: [string, string][] = [
  ['Backend', 'NestJS, Express.js, Laravel, ASP.NET Core, REST APIs, authentication, authorization, JWT, OAuth2, Google sign-in, Bcrypt'],
  ['Frontend and design', 'React, Next.js, Angular, Redux, Zustand, Three.js, Figma, wireframes, prototypes, design systems'],
  ['Databases', 'PostgreSQL, MySQL, MongoDB, Neo4j, Redis'],
  ['Infrastructure', 'Docker, Kubernetes, Terraform, Nginx, PM2, RabbitMQ, BullMQ, AWS'],
  ['Architecture', 'Multi-tenant SaaS, clean architecture, performance, security, production deployment'],
  ['Real time', 'WebSockets, Socket.IO, WebRTC'],
  ['Integrations', 'Stripe, Paymob, Salla, Cloudinary, delivery APIs'],
  ['Documentation', 'IEEE documents, SRS, use cases, ERD, database design, agile planning and backlogs'],
  ['Built before', 'Marketplaces, booking platforms, CMS, admin dashboards, internal business systems, AI applications, data analytics, real-time platforms'],
  ['Languages', 'Arabic (native), English (fluent)'],
];
