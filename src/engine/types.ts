// Data model for one tape (game). A game folder exports plain data in this shape;
// it never touches the DOM, so scripts/check.ts can walk it without a browser.

export type Lang = 'en' | 'th';
export type Row = { en: string; th: string };
export type TextTable = Record<string, Row>;

/** "item:<id>" | "flag:<id>" | "solved:<puzzleId>" | "night:<n>" | "level:<n>" (at least n) | "route:<id>", or a combination. */
export type Cond = string | { not: Cond } | { all: Cond[] } | { any: Cond[] };

export type Sfx = 'clap' | 'step' | 'click' | 'pick' | 'lock' | 'wrong' | 'static' | 'sting' | 'knock' | 'chime' | 'ring' | 'door' | 'bell' | 'sign' | 'modem' | 'alert' | 'key' | 'boot' | 'power' | 'drip';

/** What the computer does by itself: it hangs, the picture dies, it starts up again; `wait` leaves the page up for a moment without words. */
export type Crash = 'freeze' | 'off' | 'boot' | 'wait';

/** One beat of script. Steps are plain JSON so a save can hold the unread remainder. */
export type Step =
  | { say: string; who?: string }
  | { give: string }
  | { set: string }
  /** Takes a flag away again. */
  | { unset: string }
  | { go: string }
  | { puzzle: string }
  /** Counts a `talk` puzzle as solved: it sits in the answer that passes. Nothing on screen says so. */
  | { solve: string }
  /**
   * An option with `if` is only offered while its condition holds. Leave at least one without.
   * `within` (seconds) makes it a timed choice: a bar runs down, and when it is empty `late` plays instead (tape 06: standing there staring).
   */
  | { choice: Option[]; within?: number; late?: Step[] }
  | { sfx: Sfx }
  /** Event picture (CG) over the scene until the script goes quiet; null takes it away early. `clear` also sends away the speaker's sprite. `drawn`: whoever talks is already in the picture, so no sprite stands over it while it is up. `frames` are more stills shown one after another, `every` ms apart (default 700), holding on the last, or going round for as long as the picture is up with `loop`: a still with one small movement in it (tape 06: the eyes of the one from his head, rolling). */
  | { cg: string | null; clear?: true; drawn?: true; frames?: string[]; every?: number; loop?: true }
  /** Raises or lowers the tape's one hidden count (how suspicious somebody is). Never goes below 0. */
  | { level: number }
  /** Runs one script or the other, judged at the moment it comes up. */
  | { when: Cond; then: Step[]; else?: Step[] }
  /** Picks this run's route (see `Game.routes`); does nothing once one is picked. */
  | { route: true }
  /** A search: raises the chance that the tape's stalker turns up (see `Game.stalker`). */
  | { search: true }
  /** A quick-time event with the stalker, as its random visits end in; a script can stage one too. `true` draws the kind and shows that kind's picture and lines first. */
  | { qte: true | QteKind }
  /** Puts the computer screen up at a page of `Game.desk` (`'desktop'`: no window open), or takes it away (tape 10). */
  | { desk: string | null }
  /** One line in the chat window of the computer; kept for the whole run, so a page can show the conversation again. */
  | { chat: string; who: string }
  /** Opens or closes the chat window; `new` opens it empty, for another conversation. */
  | { chatbox: boolean | 'new' }
  | { crash: Crash }
  /** Ends the night: the next one starts, or game over on the last night. */
  | { sleep: true }
  /** Remembers this moment; a later `{ end: 'gameover' }` offers to play on from here. */
  | { mark: true }
  /** `true` asks for the verdict; 'gameover' is a wrong move that ends the tape on the spot. */
  /** `over` names the way it went wrong (see `Game.overs`): the game over card then shows that picture and says what happened. */
  | { end: true | 'gameover'; over?: string };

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
  /** Sets `art` into the light of the room (tape 12): how bright it is (1 = as painted), which side the lamp is on, and a shadow under the feet. */
  light?: { level: number; from: 'left' | 'right' | 'top' };
  /** The first rule whose condition holds runs. Keep a rule without `if` last. */
  rules: Rule[];
}

export interface Scene {
  id: string;
  name: string;
  /** File name inside the game's assets folder; a list gives one picture per night. */
  art: Pick;
  /** Looping music of this room; a list gives one per night. Rooms fade into each other. `{lang}` in a file name becomes the reader's language (tape 07: a song with words). */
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
  /** Belongs to one route only; left out, it belongs to every run. */
  route?: string;
}

interface PuzzleBase {
  id: string;
  name: string;
  prompt: string;
  solved: Step[];
  /** Belongs to one route only; left out, it belongs to every run. */
  route?: string;
}

export type Puzzle = PuzzleBase &
  (
    /** `near`: wrong answers that deserve a remark of their own (text ids). `art`: a picture to read the code from, shown beside the keypad (tape 07: the stones of the stream). */
    | { kind: 'code'; answer: string; near?: Record<string, string>; art?: string }
    /** A picture cut into cols x rows tiles; swap tiles until it is whole. */
    | { kind: 'pieces'; art: string; cols: number; rows: number }
    /** Text cards listed here in the right order; shown shuffled. `art` is a picture to read the order from (tape 06: a map of the alleys), shown beside the cards. */
    | { kind: 'order'; cards: string[]; art?: string }
    /** A question answered once, in a `choice`; never opened as a puzzle. A `{ solve }` step in the right answer counts it. */
    | { kind: 'talk' }
    /**
     * Clap back a rhythm (tape 07): each round is played, then tapped back. `rounds` are the pauses between claps in ms,
     * `sound` the clap. A third miss runs `fail`.
     */
    | { kind: 'clap'; rounds: number[][]; sound: Sfx; fail: Step[] }
    /**
     * Walk beside somebody without getting ahead (tape 07): they step every `every` ms, the player steps with a button.
     * One step ahead of them is warned once; the next time runs `fail`. `art` is shown as the walk goes, first to last.
     */
    | { kind: 'walk'; steps: number; every: number; art: string[]; sound: Sfx; fail: Step[] }
    /**
     * Turn a radio dial to a station (tape 09). The dial runs `from` to `to` (kHz); the station sits at `at`, and static
     * thins out near it. "Listen" on the station solves it; elsewhere it says higher or lower. `art` sits above the dial.
     */
    | { kind: 'tune'; from: number; to: number; at: number; art?: string }
    /**
     * Keep still and quiet (tape 09): hold the button for `ms` in all while `art` changes, first to last, and the `sound`
     * cue comes now and then. Letting go early is warned once; the next time runs `fail`.
     */
    | { kind: 'hold'; ms: number; art: string[]; sound: Sfx; fail: Step[]; /** Text ids: the button, what is said when it slips once, and lines that come one after another while it is held. */ button?: string; slip?: string; lines?: string[]; /** Fills the whole stage, and cannot be stepped away from (tape 14: it is in the room). */ full?: true; /** Holds this long instead while `if` holds. */ longer?: { if: Cond; ms: number } }
    /**
     * Hold a look for exactly as long as told (tape 11): each round shows `art` first at rest, then held, with its `line`; the
     * button is kept down for `ms` and let go. The seconds are counted on screen unless the round is `blind`. `good` is said after
     * a right one, `again` after a miss. With `fail` the third miss loses; without it a miss only makes the next try easier.
     * A round with `after` is led by somebody else: that many ms in, the picture turns to the second by itself for `ms`, and the
     * button is to go down and up with it. A round with `open` has no right length: it ends at `ms`, or whenever the player lets go.
     */
    | { kind: 'pose'; button: string; rounds: { line: string; ms: number; blind?: true; after?: number; open?: true; art: [string, string] }[]; good: string; again: string; fail?: Step[] }
    /**
     * Look after somebody in time (tape 09): each round shows what is wrong (`need`) and the options (the first is right,
     * shown shuffled), with `within` seconds to pick. A wrong pick or running out is a miss; the third runs `fail`.
     */
    | { kind: 'care'; rounds: { need: string; options: string[] }[]; within: number; art?: string; fail: Step[] }
    /**
     * What is not the same in two pictures of one room (tape 10): `art` first and second with their `labels`; each
     * difference is a box in percent (`also`: a second place, for a thing that has moved) and what is said once it is found. It cannot be lost.
     */
    | { kind: 'spot'; art: [string, string]; labels: [string, string]; /** Text id of the last button, instead of "Lower the camera". */ done?: string; diffs: { at: [number, number, number, number]; also?: [number, number, number, number]; note: string }[] }
    /**
     * A telescope over one picture (tape 14): each find is a point in percent of the picture, kept in the middle of the view for a
     * moment; `note` is said then, and `art` replaces the picture (somebody on the wall has turned round). It cannot be lost.
     */
    | { kind: 'scope'; art: string; finds: { at: [number, number]; note: string; art?: string }[] }
    /**
     * Turn a searchlight from left to right and never back (tape 14). `at` is where, in percent across, something stands once the light
     * has gone past it: `lure` is said then, `seen` when the light is turned back on it (picture `back`), `stop` when the player turns
     * back before that. The second time it is seen runs `fail`.
     */
    | { kind: 'sweep'; art: string; back: string; at: number; lure: string; seen: string; stop: string; fail: Step[] }
  );

/** One block of a page on the computer. Real text in both languages; `log` is the chat so far. */
export type DeskBlock = { if?: Cond } & (
  | { kind: 'h' | 'p' | 'small' | 'big'; text: string }
  | { kind: 'link'; text: string; do: Step[] }
  | { kind: 'img'; art: Pick; alt: string }
  | { kind: 'rule' }
  | { kind: 'log' }
);

export interface DeskPage {
  id: string;
  title: string;
  /** Address line of a web page; without it the window is a plain one with no Back button. */
  url?: string;
  look: 'cult' | 'plain' | 'log';
  blocks: DeskBlock[];
}

/** The computer of a tape (tape 10). `{ desk }` steps put it up; every click on it runs a script, like a hotspot. */
export interface Desk {
  /** Name on the task bar while no window is open. */
  name: string;
  icons: { id: string; name: string; icon: string; show?: Cond; rules: Rule[] }[];
  pages: DeskPage[];
  /** `me` is the speaker id of the player. */
  chat: { title: string; me: string };
  /** Lines of the start-up screen. */
  boot: string[];
  /** Getting up from the chair; offered while `if` holds. */
  leave: Rule;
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

/**
 * One block of an ending's document (tape 06: a newspaper cutting, then the police file). `if` is judged on the
 * state the run ended in, so the file changes with what was taken and what was answered.
 * clip = newspaper cutting, head = section heading, p = paragraph, item = an exhibit (label, text, photo),
 * photo = a picture with its caption, stamp = the closing line.
 */
export interface ReportPart {
  kind: 'clip' | 'head' | 'p' | 'item' | 'photo' | 'stamp';
  if?: Cond;
  text?: string;
  /** Small heading of a cutting or an exhibit. */
  label?: string;
  art?: string;
}

export interface Ending {
  title: string;
  lines: string[];
  /** A picture at the head of the card (tape 05: who has the tape now). */
  art?: string;
  /** A recording played before the lines: the file, and captions as `[second, text id]`. */
  video?: { file: string; subs: [number, string][] };
  /** A document to scroll through, shown before the card's own lines. */
  report?: ReportPart[];
}

export type QteKind = 'tap' | 'hold' | 'mash';

/**
 * Something that turns up while the player explores. From night `from` on, every room entered and
 * every `{ search }` step may bring it: the chance is `base[night]` plus `perSearch` for each search
 * made that night. First comes a sign (a line on screen and the `sign` cue) for `warn` seconds;
 * leaving the room in that time avoids it. Otherwise a quick-time event of a random kind follows.
 * A miss costs one of `misses`; the last one is game over, back to that morning with one miss left.
 */
export interface Stalker {
  from: number;
  /** Chance per night, from night `from` on; the last entry holds for later nights. */
  base: number[];
  perSearch: number;
  max: number;
  warn: number;
  misses: number;
  /** Rooms it stays out of: scene id to the first night it comes in there after all (leave the night out for never). */
  safe?: Record<string, number | null>;
  /** Per route (or "" for a game without routes): the sign line, the lines of the last miss, and for each kind of event its own picture (its own camera angle) and lines. `scenes` keeps a kind to the rooms that have what its picture shows (a table, a door); one kind must be free of it. */
  by: Record<string, { sign: string; over: string[]; /** The game over card of this route's last miss (an id in `Game.overs`). */ card?: string; kinds: Record<QteKind, { art: Pick; meet: string[]; won: string[]; lost: string[]; scenes?: string[] }> }>;
}

export interface Game {
  id: string;
  /** Bump when scenes, items or script ids change; older saves are dropped. */
  rev: number;
  tapeNo: number;
  /** Stands on the Mirror World shelf, in this place: tapes set in one world, in the order they happen. */
  extra?: number;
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
  /** Scene cuts: a room fades up from black when it changes, and a new night opens on a black card with its label. */
  cuts?: true;
  /** Left out: 'easy'. Shown on the shelf and the back of the box. */
  difficulty?: 'easy' | 'normal' | 'story';
  /** The tape has timed choices: the pause menu offers the slower pace for them. */
  timed?: true;
  /**
   * Stories that share the tape: one is picked by a `{ route: true }` step. After a good ending the
   * next run gets a route not yet finished that way; otherwise it is random. `label` names the counter
   * on the box ("{n}/{total}"), which counts routes finished with the good ending.
   */
  routes?: { ids: string[]; label: string; endings: Record<string, Record<Exclude<EndingId, 'gameover'>, Ending>> };
  stalker?: Stalker;
  desk?: Desk;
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
  /** With `routes`, good, normal and bad come from there and only `gameover` is read from here. */
  endings: Record<'good' | 'gameover', Ending> & Partial<Record<'normal' | 'bad', Ending>>;
  /**
   * The ways a run can go wrong, by the id a `{ end: 'gameover', over }` step names: the picture at the head of the
   * game over card and the lines saying what happened to the player (in place of `endings.gameover.lines`).
   * A tape that lists them must name one on every game over step.
   */
  overs?: Record<string, { art: string; lines: string[]; title?: string }>;
  /** The story has one way to finish: every `{ end: true }` is it (`endings.good`), and there is no tally (tape 07). */
  oneEnding?: true;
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
  /** The route this run is on, once picked. */
  route?: string;
  /** Searches made this night, and quick-time events missed in the whole run. */
  heat?: number;
  misses?: number;
  clock: number;
  /** Event picture on screen, if any. */
  cg?: string | null;
  /** The stills that follow `cg`, and the pause between them. */
  cgFrames?: string[];
  cgEvery?: number;
  cgLoop?: boolean;
  /** The page on the computer screen (`'desktop'`: no window), the chat so far as "who|textId", and whether its window is open. */
  desk?: string | null;
  chat?: string[];
  chatOpen?: boolean;
  /** What `{ mark: true }` remembered. */
  retry?: Omit<State, 'retry' | 'log'>;
  /** Unread script. queue[0] is the line on screen, so a load resumes on it. */
  queue: Step[];
  warned: string[];
  /** Backlog entries as "who|textId" so they follow the language switch. */
  log: string[];
}
