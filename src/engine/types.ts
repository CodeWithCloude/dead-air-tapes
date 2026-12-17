// Data model for one tape (game). A game folder exports plain data in this shape;
// it never touches the DOM, so scripts/check.ts can walk it without a browser.

export type Lang = 'en' | 'th';
export type Row = { en: string; th: string };
export type TextTable = Record<string, Row>;

/** "item:<id>" | "flag:<id>" | "solved:<puzzleId>" | "night:<n>" | "level:<n>" (at least n), or a combination. */
export type Cond = string | { not: Cond } | { all: Cond[] } | { any: Cond[] };

export type Sfx = 'click' | 'pick' | 'lock' | 'wrong' | 'static' | 'sting' | 'knock' | 'chime' | 'ring' | 'door' | 'bell';

/** One beat of script. Steps are plain JSON so a save can hold the unread remainder. */
export type Step =
  | { say: string; who?: string }
  | { give: string }
  | { set: string }
  | { go: string }
  | { puzzle: string }
  /** An option with `if` is only offered while its condition holds. Leave at least one without. */
  | { choice: Option[] }
  | { sfx: Sfx }
  /** Event picture (CG) over the scene until the script goes quiet; null takes it away early. `clear` also sends away the speaker's sprite. */
  | { cg: string | null; clear?: true }
  /** Raises or lowers the tape's one hidden count (how suspicious somebody is). Never goes below 0. */
  | { level: number }
  /** Runs one script or the other, judged at the moment it comes up. */
  | { when: Cond; then: Step[]; else?: Step[] }
  /** Ends the night: the next one starts, or game over on the last night. */
  | { sleep: true }
  /** Remembers this moment; a later `{ end: 'gameover' }` offers to play on from here. */
  | { mark: true }
  /** `true` asks for the verdict; 'gameover' is a wrong move that ends the tape on the spot. */
  | { end: true | 'gameover' };

/** One file; a list with one per night (or per `level`, from 0); or a list whose first file with a holding `if` is used. */
export type Pick = string | string[] | { if?: Cond; file: string }[];

export interface Option {
  text: string;
  if?: Cond;
  then: Step[];
}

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
  /** Picture drawn inside the box, e.g. a character standing in the scene; a list gives one per night. */
  art?: Pick;
  /** The first rule whose condition holds runs. Keep a rule without `if` last. */
  rules: Rule[];
}

export interface Scene {
  id: string;
  name: string;
  /** File name inside the game's assets folder; a list gives one picture per night. */
  art: Pick;
  /** Looping music of this room; a list gives one per night. Rooms fade into each other. */
  music?: Pick;
  /** How much of `audio.bed` is heard in here, 0 to 1 (default 1), e.g. 0 in a soundproof room. */
  bed?: number;
  /** While this holds, the clock stands still in here (a safe room). */
  still?: Cond;
  hotspots: Hotspot[];
  exits: { to: string; side: 'left' | 'right' }[];
}

export interface Item {
  id: string;
  name: string;
  /** Shown when the item is picked in the tray; a list gives one per night. */
  desc: string | string[];
  /** SVG path data on a 24x24 grid, drawn as a stroke. */
  icon: string;
  /** Counts towards "found everything". */
  key?: boolean;
}

interface PuzzleBase {
  id: string;
  name: string;
  prompt: string;
  solved: Step[];
}

export type Puzzle = PuzzleBase &
  (
    /** `near`: wrong answers that deserve a remark of their own (text ids). */
    | { kind: 'code'; answer: string; near?: Record<string, string> }
    /** A picture cut into cols x rows tiles; swap tiles until it is whole. */
    | { kind: 'pieces'; art: string; cols: number; rows: number }
    /** Text cards listed here in the right order; shown shuffled. */
    | { kind: 'order'; cards: string[] }
  );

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
  /** Text id for the button that goes back to the last `mark` (left out: "Before that door"). */
  retry?: string;
  cover: string;
  start: string;
  intro: Step[];
  /** Seconds of the day; `scale` in-game seconds pass per real second while exploring. Leave it out for a tape without time. */
  clock?: { start: number; end: number; scale: number };
  /**
   * Several nights on one clock. When the clock ends (or on a `sleep` step) the `forced`
   * lines play and the next night starts with `wake[night - 2]`. The last night ending
   * that way is game over. `forced` may be a list of scripts, one per night. `labels` (text ids,
   * one per night) replace "Night {n}" on screen.
   */
  nights?: { count: number; forced: Step[] | Step[][]; wake: Step[][]; labels?: string[] };
  /** Recorded sound. `bed` files loop under the whole tape (left out: the synth room tone; `[]`: silence); `sfx` replaces the synth cue of that name. `[file, volume]`. */
  audio?: {
    bed?: [string, number][];
    /** Volume of the rooms' `music` (default 0.5). */
    music?: number;
    sfx?: Partial<Record<Sfx, [string, number]>>;
    /**
     * Spoken lines: "who|textId" (or "|textId" for narration and endings) to `[name, volume]`.
     * The files are `<name>-en.mp3` and `<name>-th.mp3`.
     */
    voice?: Record<string, [string, number]>;
  };
  /** Text box colours of this tape (any CSS colour); leave out for the default ones. */
  theme?: { box: string; edge: string; plate: string; ink: string; text: string };
  /** Speaker id (`who`) to the sprite shown while they talk; a list gives one per night. */
  cast?: Record<string, Pick>;
  /** Item that works as a light source; without it scenes stay dim. A game that names none is fully lit. */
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
  /** 1-based. */
  night: number;
  scene: string;
  items: string[];
  flags: string[];
  solved: string[];
  /** The hidden count moved by `{ level }` steps; missing in older saves. */
  level?: number;
  clock: number;
  /** Event picture on screen, if any. */
  cg?: string | null;
  /** What `{ mark: true }` remembered. */
  retry?: Omit<State, 'retry' | 'log'>;
  /** Unread script. queue[0] is the line on screen, so a load resumes on it. */
  queue: Step[];
  warned: string[];
  /** Backlog entries as "who|textId" so they follow the language switch. */
  log: string[];
}
