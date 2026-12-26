import React from 'react';
import AR from '../../data/ar';
import STORY_AR from '../../data/story.ar';
import { LanguageContext, makeLanguage } from '../../lib/i18n';
import { translator } from '../../lib/translate';

const words = makeLanguage('ar', translator({ ...AR, ...STORY_AR }));

/** The Arabic of the story. Only loaded by pages that tell it. */
const ArabicWords: React.FC<{ children: React.ReactNode }> = ({ children }) => <LanguageContext.Provider value={words}>{children}</LanguageContext.Provider>;
export default ArabicWords;
