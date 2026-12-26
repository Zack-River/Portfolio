import React from 'react';
import { useLanguage } from '../lib/i18n';
import { finish, useDone } from '../lib/progress';
import { play } from '../lib/sound';

export const KEYS = 'day-keys';

/** The keys lost at 11:00. They were on the desk all day. */
const Keys: React.FC = () => {
  const { t } = useLanguage();
  const found = useDone().includes(KEYS);
  return (
    <div className="keys">
      <button type="button" disabled={found} aria-label={t('Pick up the keys')} onClick={() => { play('done'); finish(KEYS); }}>
        <svg viewBox="0 0 120 70" aria-hidden="true">
          <path className="ring" d="M30 8a22 22 0 1 0 .1 0Z" />
          <path d="M44 26L104 18l3 9-7 2 1 9-9 1-1-8-8 1 1 8-9 1-1-8-28 5Z" />
          <path d="M38 48L78 62l-3 7-31-9Z" />
        </svg>
      </button>
      <p role="status">{found && t('My keys. They were on my desk. Of course they were.')}</p>
    </div>
  );
};
export default Keys;
