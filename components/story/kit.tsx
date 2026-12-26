import React from 'react';
import { useLanguage } from '../../lib/i18n';
import { play } from '../../lib/sound';

export interface GameProps {
  /** The visitor asked to see the answer. */
  solved: boolean;
  win: () => void;
  /** Says what just happened. Pass a finished sentence, already translated. */
  say: (text: string) => void;
}
export type Game = React.FC<GameProps>;

export const Chip: React.FC<{ on: boolean; onClick: () => void; children: React.ReactNode; label?: string; className?: string }> = ({ on, onClick, children, label, className = '' }) => (
  <button type="button" className={`chip ${className}`} aria-pressed={on} aria-label={label} onClick={() => { play('tick'); onClick(); }}>{children}</button>
);

/** A bar that fills towards a limit. Over the limit it is hatched. */
export const Meter: React.FC<{ label: string; value: string; part: number; over: boolean; limit?: number }> = ({ label, value, part, over, limit }) => (
  <div className={`gauge ${over ? 'over' : ''}`}>
    <span>{label}</span><b>{value}</b>
    <div><i style={{ width: `${Math.min(100, part * 100)}%` }} />{limit !== undefined && <em style={{ insetInlineStart: `${limit * 100}%` }} />}</div>
  </div>
);

export const Model: React.FC<{ children: string }> = ({ children }) => {
  const { t } = useLanguage();
  return <p className="model">{t(children)}</p>;
};
