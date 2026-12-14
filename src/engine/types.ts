// Data model for one tape (game). A game folder exports plain data in this shape;
// it never touches the DOM, so scripts/check.ts can walk it without a browser.

export type Lang = 'en' | 'th';
export type Row = { en: string; th: string };
export type TextTable = Record<string, Row>;

/** "item:<id>" | "flag:<id>" | "solved:<puzzleId>", or a combination. */
export type Cond = string | { not: Cond } | { all: Cond[] } | { any: Cond[] };

export type Sfx = 'click' | 'pick' | 'lock' | 'wrong' | 'static' | 'sting';

/** One beat of script. Steps are plain JSON so a save can hold the unread remainder. */
export type Step =
  | { say: string; who?: string }
  | { give: string }
  | { set: string }
  | { go: string }
  | { puzzle: string }
  | { choice: { text: string; then: Step[] }[] }
  | { sfx: Sfx }
  | { end: true };

export interface Rule {
  if?: Cond;
  do: Step[];
}

export interface Hotspot {
  id: string;
  name: string;
  /** x, y, width, height in percent of the stage. */
  at: [number, number, number, number];
  show?: Cond;
  /** The first rule whose condition holds runs. Keep a rule without `if` last. */
  rules: Rule[];
}

export interface Scene {
  id: string;
  name: string;
  /** File name inside the game's assets folder. */
  art: string;
  hotspots: Hotspot[];
  exits: { to: string; side: 'left' | 'right' }[];
}

export interface Item {
  id: string;
  name: string;
  desc: string;
  /** SVG path data on a 24x24 grid, drawn as a stroke. */
  icon: string;
  /** Counts towards "found everything". */
  key?: boolean;
}

export interface Puzzle {
  id: string;
  name: string;
  prompt: string;
  kind: 'code';
  answer: string;
  /** In-game seconds lost on a wrong try. */
  penalty: number;
  solved: Step[];
}

export interface Deadline {
  id: string;
  /** Second of the day the condition is checked at. */
  at: number;
  unless: Cond;
  /** On-screen warning, shown `warn` in-game seconds before `at`. */
  notice: string;
  warn: number;
}

export type EndingId = 'good' | 'normal' | 'bad' | 'gameover';

export interface Game {
  id: string;
  /** Bump when scenes, items or script ids change; older saves are dropped. */
  rev: number;
  tapeNo: number;
  minutes: number;
  title: string;
  tagline: string;
  synopsis: string;
  notes: string;
  cover: string;
  start: string;
  intro: Step[];
  /** Seconds of the day; `scale` in-game seconds pass per real second while exploring. */
  clock: { start: number; end: number; scale: number };
  /** Item that works as a light source; without it scenes stay dim. */
  light?: string;
  items: Item[];
  scenes: Scene[];
  puzzles: Puzzle[];
  deadlines: Deadline[];
  endings: Record<EndingId, { title: string; lines: string[] }>;
  text: TextTable;
}

export interface State {
  rev: number;
  scene: string;
  items: string[];
  flags: string[];
  solved: string[];
  clock: number;
  /** Unread script. queue[0] is the line on screen, so a load resumes on it. */
  queue: Step[];
  warned: string[];
  /** Backlog entries as "who|textId" so they follow the language switch. */
  log: string[];
}
