// Everything kept in localStorage: player preferences, per-tape progress shared by
// all runs (endings found, lines already read), and the one resume save per tape.
import type { Lang, State } from './engine/types';

export type TextSpeed = 'slow' | 'fast' | 'instant';
export interface Prefs {
  lang: Lang;
  textSpeed: TextSpeed;
  sound: boolean;
  /** Quick-time events at their own pace or with longer windows. */
  qte: 'normal' | 'slow';
}
export interface Progress {
  /** Ending ids as `endingIds()` lists them: "good", or "a:good" on a tape with routes. */
  endings: string[];
  seen: string[];
  /** Routes finished with the good ending, and whether the last run ended that way. */
  cleared: string[];
  lastGood: boolean;
}

const KEY = 'dat.';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(KEY + key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(KEY + key, JSON.stringify(value));
  } catch {
    // Private mode or a full quota: the game still plays, it just forgets.
  }
}

export const prefs: Prefs = read<Prefs>('prefs', { lang: 'en', textSpeed: 'fast', sound: true, qte: 'normal' });

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
  prefs[key] = value;
  write('prefs', prefs);
}

export const loadProgress = (gameId: string) =>
  read<Progress>(`progress.${gameId}`, { endings: [], seen: [], cleared: [], lastGood: false });

export const saveProgress = (gameId: string, p: Progress) => write(`progress.${gameId}`, p);

export function loadSave(gameId: string, rev: number): State | null {
  try {
    const raw = localStorage.getItem(`${KEY}save.${gameId}`);
    if (!raw) return null;
    const s = JSON.parse(raw) as State;
    return s.rev === rev ? s : null;
  } catch {
    return null;
  }
}

export const writeSave = (gameId: string, s: State) => write(`save.${gameId}`, s);

export function clearSave(gameId: string) {
  try {
    localStorage.removeItem(`${KEY}save.${gameId}`);
  } catch {
    /* nothing to clear */
  }
}
