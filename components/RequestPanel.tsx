import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { play } from '../lib/sound';
import { Sfx } from './art';

const ROLES = ['Visitor', 'Listener', 'Artist', 'Moderator', 'Admin'] as const;

const ACTIONS = [
  { label: 'Search the catalogue', level: 0, store: 'A text index in PostgreSQL finds the match.', reply: '200. Tracks, playlists, artists and albums in one answer.' },
  { label: 'Save a playlist', level: 1, store: 'PostgreSQL keeps the playlist.', reply: '200. Saved to the library.' },
  { label: 'Upload a track', level: 2, store: 'Cloudinary takes the audio, PostgreSQL the details.', reply: '201. Uploaded, waiting for review.' },
  { label: 'Review pending tracks', level: 3, store: 'PostgreSQL returns the moderation queue.', reply: '200. The queue is open.' },
  { label: 'Change a user role', level: 4, store: 'PostgreSQL updates the account.', reply: '200. The new role applies.' },
] as const;

/** Index of the step that refuses the request, or -1 when it goes through. */
const refusedAt = (role: number, level: number) => {
  if (role >= level) return -1;
  return role === 0 ? 1 : 2;
};

const RequestPanel: React.FC = () => {
  const { t } = useLanguage();
  const [role, setRole] = useState(2);
  const [action, setAction] = useState(2);
  const [step, setStep] = useState(4);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const act = ACTIONS[action];
  const stop = refusedAt(role, act.level);
  const last = stop === -1 ? 4 : stop;

  const send = (nextRole: number, nextAction: number) => {
    window.clearTimeout(timer.current);
    setRole(nextRole);
    setAction(nextAction);
    const refused = refusedAt(nextRole, ACTIONS[nextAction].level);
    const end = refused === -1 ? 4 : refused;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(end);
      play(refused === -1 ? 'done' : 'stop');
      return;
    }
    const advance = (n: number) => {
      setStep(n);
      if (n === end) play(refused === -1 ? 'done' : 'stop');
      else {
        play('tick');
        timer.current = window.setTimeout(() => advance(n + 1), 420);
      }
    };
    advance(0);
  };

  const who = t(ROLES[role]);
  const steps = [
    { name: 'Client', text: t('{who} asks: {what}.', { who, what: t(act.label).toLowerCase() }) },
    { name: 'Session', text: t(stop === 1 ? '401. Sign in first.' : act.level === 0 ? 'Public route. Walk in.' : 'Cookie checked, token valid.') },
    { name: 'Role', text: stop === 2 ? t('403. Not with {who} access.', { who: who.toLowerCase() }) : act.level === 0 ? t('No role needed.') : t('{who} access is enough.', { who }) },
    { name: 'Data', text: t(act.store) },
    { name: 'Reply', text: t(act.reply) },
  ];

  return (
    <div className="req">
      <div className="req-pick">
        <fieldset>
          <legend>{t('Who is asking?')}</legend>
          {ROLES.map((r, i) => (
            <button type="button" key={r} className="btn" aria-pressed={i === role} onClick={() => send(i, action)}>{t(r)}</button>
          ))}
        </fieldset>
        <fieldset>
          <legend>{t('What do they want?')}</legend>
          {ACTIONS.map((a, i) => (
            <button type="button" key={a.label} className="btn" aria-pressed={i === action} onClick={() => send(role, i)}>{t(a.label)}</button>
          ))}
        </fieldset>
      </div>
      <ol className="req-row">
        {steps.map((s, i) => {
          const refused = i === stop && step >= i;
          const state = refused ? 'no' : i <= step ? 'on' : 'off';
          return (
            <li key={s.name} className={state}>
              <h3>{t(s.name)}</h3>
              <p>{state === 'off' ? (step >= last ? t('Never reached.') : '…') : s.text}</p>
              {refused && <Sfx>قف!</Sfx>}
              {i === 4 && state === 'on' && <Sfx>وصل!</Sfx>}
            </li>
          );
        })}
      </ol>
      <p className="sr-only" role="status">{step >= last ? `${t(steps[last].name)}: ${steps[last].text}` : ''}</p>
    </div>
  );
};

export default RequestPanel;
