export interface Experiment {
  title?: string;
  problem: string;
  idea: string;
  whyItSeemedReasonable: string;
  whatFailed: string;
  whatWeLearned: string;
}

export interface Section {
  id: string;
  title?: string;
  titleLines?: string[];
  paragraphs?: string[];
  intro?: string;
  flow?: string | string[];
  evidence?: string | string[];
  chips?: string[];
  experiments?: Experiment[];
  primaryImage?: string;
  imageAlt?: string;
  imageSubtitle?: string;
}

export interface Study {
  project: {
    title: string;
    subtitle: string;
    language: 'en' | 'ar';
    direction: 'ltr' | 'rtl';
    heroImage: string;
    heroImageAlt: string;
    metaDescription: string;
    role: string[];
    coreStack: string[];
  };
  sections: Section[];
  gallery: { title: string; items: (string | { src: string; alt: string; caption?: string })[] };
}

export type Locale = 'en' | 'ar';

const files = import.meta.glob<{ default: Study }>('./content/*/content.*.json');
export const loadStudy = (id: string, locale: Locale) =>
  files[`./content/${id}/content.${locale}.json`]().then((m) => m.default);

/** Pictures for studies whose text files do not name them. */
const A = '/projects/abjad/';
const S = '/projects/streamflow/';
export const VISUALS: Record<string, { sections: Record<string, string>; gallery: string[]; turn?: string }> = {
  abjad: {
    sections: {
      hook: `${A}abjad_hero.webp`,
      goal: `${A}learner_journey.webp`,
      'reality-check': `${A}contextual_arabic_forms.webp`,
      'original-plan': `${A}path_vs_outline.webp`,
      breaking: `${A}broken_join.webp`,
      'failed-experiments': `${A}whole_word_masking.webp`,
      'turning-point': `${A}fragmented_system.webp`,
      'source-of-truth': `${A}architecture_before_after.webp`,
      performance: `${A}performance_benchmark.webp`,
      export: `${A}deterministic_export.webp`,
      product: `${A}final_studio.webp`,
      result: `${A}completed_word.webp`,
    },
    gallery: ['final_studio', 'broken_join', 'path_vs_outline', 'abjad_hero', 'performance_benchmark', 'deterministic_export'].map((n) => `${A}${n}.webp`),
    turn: 'turning-point',
  },
  streamflow: {
    sections: {
      '01': `${S}01-Home-Logged-In-Hero.webp`,
      '02': `${S}02-Home-Landing.webp`,
      '03': `${S}streamflow-current-home.webp`,
      '04': `${S}04-Artist-Uploads.webp`,
      '05': `${S}streamflow-current-playlist.webp`,
      '06': `${S}streamflow-current-admin.webp`,
      '07': `${S}streamflow-architecture-before.webp`,
      '08': `${S}streamflow-architecture-before-after.webp`,
      '09': `${S}09-Search.webp`,
      '10': `${S}11-Admin-Dashboard.webp`,
      '11': `${S}16-Mobile-Dark.webp`,
    },
    gallery: [],
    turn: '07',
  },
};
