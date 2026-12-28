import React from 'react';

const line = { pathLength: 1 } as const;

export interface Service { title: string; text: string; includes: string[]; box: string; art: React.ReactNode }

/** The first four are on the home page. All six are on /services and in the contact form. */
export const SERVICES: Service[] = [
  {
    title: 'Backends and APIs',
    text: 'REST APIs, authentication, access levels, caching and background jobs.',
    includes: ['REST API design', 'Sign-in and permissions', 'Rate limits and caching', 'Database tuning'],
    box: '27 0 156 160',
    art: <><path {...line} d="M30 24h100v32H30zM30 104h100v32H30z" /><path {...line} d="M30 64h100v32H30z" className="solid" /><path {...line} d="M44 40h34M44 80h34M44 120h34" /><path {...line} d="M112 40h.1M112 80h.1M112 120h.1" className="dot" /><path {...line} d="M130 40h28v80h-28M158 80h22" /></>,
  },
  {
    title: 'Full-stack products',
    text: 'Web apps from first sketch to launch, with the admin side included.',
    includes: ['React and Next.js', 'Node.js and NestJS', 'Automated builds and releases', 'Performance work'],
    box: '13 0 166 160',
    art: <><path {...line} d="M16 26h132v90H16zM16 46h132" /><path {...line} d="M28 36h.1M38 36h.1M48 36h.1" className="dot" /><path {...line} d="M30 62h52M30 76h40M30 98h26" /><path {...line} d="M126 62h50v80h-50z" className="solid" /><path {...line} d="M144 132h14M136 76h30M136 90h20" /></>,
  },
  {
    title: 'Data design',
    text: 'Schemas, indexes and queries that still make sense next year.',
    includes: ['Data modelling', 'PostgreSQL and MongoDB', 'Caching with Redis', 'Slow query fixes'],
    box: '19 0 160 160',
    art: <><path {...line} d="M22 36c0-18 72-18 72 0s-72 18-72 0v78c0 18 72 18 72 0V36M22 62c0 18 72 18 72 0M22 88c0 18 72 18 72 0" /><path {...line} d="M94 56h34M94 102h20v24h14" /><path {...line} d="M128 38h48v36h-48zM128 108h48v36h-48z" /></>,
  },
  {
    title: 'Interface design',
    text: 'Layouts, prototypes and design systems, in Arabic and in English.',
    includes: ['Wireframes and prototypes', 'User research and testing', 'Design systems', 'Figma files you can keep'],
    box: '15 0 174 160',
    art: <><path {...line} d="M18 24h110v116H18zM18 52h110M54 52v88" /><path {...line} d="M112 132l8-34 46-62 24 18-46 62zM120 98l24 18M112 132l18-20" className="solid" /></>,
  },
  {
    title: 'Security and deployment',
    text: 'Closing the gaps in an API, and getting it onto a server the same way every time.',
    includes: ['JWT and OAuth2', 'Docker containers', 'Environments and secrets', 'Encryption and password hashing'],
    box: '35 0 130 160',
    art: <><path {...line} d="M100 14l62 22v44c0 34-26 54-62 68-36-14-62-34-62-68V36z" /><path {...line} d="M76 74h48v38H76z" className="solid" /><path {...line} d="M86 74V62c0-20 28-20 28 0v12M100 88v12" /></>,
  },
  {
    title: 'Frontend engineering',
    text: 'Fast, responsive screens with motion that helps, for phones first.',
    includes: ['React and Next.js', 'Arabic and right-to-left layouts', 'Motion and interaction', 'Loading speed'],
    box: '13 0 174 160',
    art: <><path {...line} d="M16 24h150v104H16zM16 46h150" /><path {...line} d="M28 35h.1M38 35h.1M48 35h.1" className="dot" /><path {...line} d="M58 70l-18 18 18 18M88 66l-14 44M104 70l18 18-18 18" /><path {...line} d="M140 92l44 18-18 8-8 20z" className="solid" /></>,
  },
];
