import React from 'react';
import AR from '../data/ar';
import { LanguageContext, makeLanguage } from '../lib/i18n';
import { missing, translator } from '../lib/translate';
import Layout from './Layout';

const arabic = makeLanguage('ar', translator(AR));
if (import.meta.env.DEV) Object.assign(window, { untranslated: missing });

/** Loaded only by visitors who read Arabic. */
const ArabicLayout: React.FC = () => <LanguageContext.Provider value={arabic}><Layout /></LanguageContext.Provider>;

export default ArabicLayout;
