import React from 'react';
import { STOPS } from '../../data/story';
import { PROJECTS } from '../../data/projects';
import { Link, useLanguage } from '../../lib/i18n';
import Headline from './Headline';

/** Which stops show each service at work. */
const PROOF: Record<string, string[]> = {
  'Backends and APIs': ['smartq', 'streamflow'],
  'Full-stack products': ['abjad', 'omnipos'],
  'Data design': ['ding'],
  'Interface design': ['luxe-dental', 'mostafa-nawareg'],
  'Security and deployment': ['karbala', 'beeplayer-qa'],
  'Frontend engineering': ['ahmed-hakim', 'khaled-nasser'],
};

const ProvedBy: React.FC<{ service: string }> = ({ service }) => {
  const { t } = useLanguage();
  return (
    <div className="proved">
      <p><b>{t('Seen at work')}</b></p>
      {(PROOF[service] ?? []).map((id) => (
        <Link key={id} to={`/story/${id}`}><span>{t(PROJECTS.find((p) => p.id === id)!.title)}</span><Headline stop={STOPS.find((s) => s.id === id)!} /></Link>
      ))}
    </div>
  );
};
export default ProvedBy;
