import { useSyncExternalStore } from 'react';

/** Which stops of the story are finished. Kept in this browser only. */
const KEY = 'story-done';
const listeners = new Set<() => void>();
const none: readonly string[] = [];
let done = none;
try {
  const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
  if (Array.isArray(saved)) done = saved.filter((x): x is string => typeof x === 'string');
} catch { /* storage blocked: the story still works, it is just not remembered */ }

function save(next: readonly string[]) {
  done = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* not remembered */ }
  listeners.forEach((l) => l());
}

export const finish = (id: string) => { if (!done.includes(id)) save([...done, id]); };
export const startOver = () => save(none);
export const useDone = () => useSyncExternalStore(
  (l) => { listeners.add(l); return () => listeners.delete(l); },
  () => done,
  () => none,
);
