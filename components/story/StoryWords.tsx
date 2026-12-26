import React, { Suspense, lazy } from 'react';
import { useLanguage } from '../../lib/i18n';

const ArabicWords = lazy(() => import('./ArabicWords'));

/** Put this around anything that shows text from data/story.ts. */
const StoryWords: React.FC<{ children: React.ReactNode; tall?: boolean }> = ({ children, tall }) => {
  const { lang } = useLanguage();
  return lang === 'ar' ? <Suspense fallback={<div className={tall ? 'wait' : ''} />}><ArabicWords>{children}</ArabicWords></Suspense> : <>{children}</>;
};
export default StoryWords;
