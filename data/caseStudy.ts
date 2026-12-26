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
  /** The moment the question changed: drawn as a large burst. One in each story. */
  turn?: boolean;
}

export interface Study {
  project: {
    subtitle: string;
    metaDescription: string;
    /** Empty when the role is not known. */
    role: string[];
    coreStack: string[];
  };
  sections: Section[];
  gallery?: { items: string[] };
}

export type Locale = 'en' | 'ar';

const files = import.meta.glob<{ default: Study }>('./content/*/content.*.json');
export const loadStudy = (id: string, locale: Locale) =>
  files[`./content/${id}/content.${locale}.json`]().then((m) => m.default);

/** Pictures for studies whose text files do not name them. */
const A = '/projects/abjad/';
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
};
