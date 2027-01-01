import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

/** Names in the CV's points that open something: a project here, or a full address. The words are as written in each language. */
const NAMES: Record<string, string> = {
  Qarbla: 'karbala',
  Ta3allam: 'ta3allam',
  'Kids Clinic': 'kids-clinic',
  SmartQ: 'smartq',
  Abjad: 'abjad',
  BeePlayer: 'https://beeplayer1.com/',
  OmniPOS: 'omnipos',
  'Dr. Sara Ragab': 'dr-sara-ragab',
  'للدكتورة سارة رجب': 'dr-sara-ragab',
  'WordPress site': 'mostafa-nawareg',
  'موقع WordPress': 'mostafa-nawareg',
};

/** The live app or site when there is one, else the case study, which holds the pictures, films and code. */
export const cvUrl = (id: string, lang: string) =>
  PROJECTS.find((p) => p.id === id)!.live ?? `https://www.${PROFILE.website}${lang === 'ar' ? '/ar' : ''}/projects/${id}`;

/** Cuts a sentence into plain words and linked names. The word GitHub opens the code of the project named before it. */
export const linkNames = (text: string, lang: string): { text: string; url?: string }[] => {
  let id = '';
  return text.split(new RegExp(`(${[...Object.keys(NAMES), 'GitHub'].map((n) => n.replace(/\./g, '\\.')).join('|')})`))
    .filter(Boolean)
    .map((part) => {
      if (part === 'GitHub') return { text: part, url: PROJECTS.find((p) => p.id === id)?.repo };
      if (!NAMES[part]) return { text: part };
      id = NAMES[part];
      return { text: part, url: id.startsWith('https:') ? id : cvUrl(id, lang) };
    });
};
