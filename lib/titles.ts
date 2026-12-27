import type { Translate } from './translate';

/** The title of a project page: what it is called, what it is, and whose work it is. */
export const projectTitle = (t: Translate, p: { title: string; kind: string }) => `${t(p.title)}${t(': ')}${t(p.kind)} | Zack River`;
