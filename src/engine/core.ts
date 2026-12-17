// Pure rules of play: no DOM, no storage. The player and the check script share this.
import type { Cond, EndingId, Game, Hotspot, Option, Pick, Scene, State, Step } from './types';

export function newState(game: Game): State {
  return {
    rev: game.rev,
    night: 1,
    scene: game.start,
    items: [],
    flags: [],
    solved: [],
    clock: game.clock?.start ?? 0,
    queue: structuredClone(game.intro),
    warned: [],
    log: [],
  };
}

export function test(cond: Cond | undefined, s: State): boolean {
  if (cond === undefined) return true;
  if (typeof cond === 'string') {
    const cut = cond.indexOf(':');
    const kind = cond.slice(0, cut);
    const id = cond.slice(cut + 1);
    if (kind === 'item') return s.items.includes(id);
    if (kind === 'flag') return s.flags.includes(id);
    if (kind === 'solved') return s.solved.includes(id);
    if (kind === 'night') return s.night === Number(id);
    if (kind === 'level') return (s.level ?? 0) >= Number(id);
    throw new Error(`Unknown condition "${cond}"`);
  }
  if ('not' in cond) return !test(cond.not, s);
  if ('all' in cond) return cond.all.every((c) => test(c, s));
  return cond.any.some((c) => test(c, s));
}

export function visibleHotspots(game: Game, s: State): Hotspot[] {
  const scene = game.scenes.find((x) => x.id === s.scene);
  return scene ? scene.hotspots.filter((h) => test(h.show, s)) : [];
}

export function pickRule(h: Hotspot, s: State): Step[] {
  const rule = h.rules.find((r) => test(r.if, s));
  return rule ? structuredClone(rule.do) : [];
}

/** The options of a choice that are on offer right now. */
export const openOptions = (options: Option[], s: State) => options.filter((o) => test(o.if, s));

/** True in a room where the clock stands still for now. */
export function clockStands(game: Game, s: State): boolean {
  const still = game.scenes.find((x) => x.id === s.scene)?.still;
  return still !== undefined && test(still, s);
}

/** The script that plays when a night's clock runs out. */
export function forcedSteps(game: Game, s: State): Step[] {
  const forced = game.nights?.forced ?? [];
  const perNight = Array.isArray(forced[0]);
  return structuredClone((perNight ? (forced as Step[][])[s.night - 1] : (forced as Step[])) ?? []);
}

/** Applies a step that needs no input. Returns false for steps the caller must stage. */
export function applyInstant(step: Step, s: State): boolean {
  if ('give' in step) {
    if (!s.items.includes(step.give)) s.items.push(step.give);
    return true;
  }
  if ('set' in step) {
    if (!s.flags.includes(step.set)) s.flags.push(step.set);
    return true;
  }
  if ('go' in step) {
    s.scene = step.go;
    return true;
  }
  if ('cg' in step) {
    s.cg = step.cg;
    return true;
  }
  if ('level' in step) {
    s.level = Math.max(0, (s.level ?? 0) + step.level);
    return true;
  }
  if ('mark' in step) {
    const { retry: _old, log: _log, ...now } = s;
    s.retry = structuredClone({ ...now, queue: s.queue.slice(1) });
    return true;
  }
  return 'sfx' in step;
}

/** The script a `when` step turns into. */
export const branch = (step: Extract<Step, { when: Cond }>, s: State): Step[] => structuredClone((test(step.when, s) ? step.then : step.else) ?? []);

/** Back to the last `{ mark: true }`. False when the tape has set none. */
export function rewind(s: State): boolean {
  if (!s.retry) return false;
  Object.assign(s, structuredClone(s.retry));
  return true;
}

/** Moves to the next night. False when there is none left (the caller ends the game). */
export function sleep(game: Game, s: State): boolean {
  const n = game.nights;
  if (!n || s.night >= n.count) return false;
  s.night += 1;
  s.clock = game.clock?.start ?? 0;
  s.scene = game.start;
  s.warned = [];
  s.cg = null;
  s.queue = structuredClone(n.wake[s.night - 2] ?? []);
  return true;
}

export function sceneArt(scene: Scene, s: State): string {
  return byNight(scene.art, s);
}

/** Picks the file (or text) that holds now: see `Pick`. */
export function byNight(pick: Pick, s: State): string {
  if (typeof pick === 'string') return pick;
  if (typeof pick[0] === 'string') return (pick as string[])[Math.min(s.night + (s.level ?? 0), pick.length) - 1];
  const list = pick as Exclude<Pick, string | string[]>;
  return (list.find((v) => test(v.if, s)) ?? list[list.length - 1]).file;
}

/** A fixed shuffle of 0..n-1 that is never already in order. */
export function shuffled(n: number, seed: number): number[] {
  const out = Array.from({ length: n }, (_, i) => i);
  let x = seed * 2654435761 + 12345;
  for (let i = n - 1; i > 0; i--) {
    x = (x * 1103515245 + 12345) & 0x7fffffff;
    const j = x % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.every((v, i) => v === i)) out.push(out.shift()!);
  return out;
}

export const keyItems = (game: Game) => game.items.filter((i) => i.key);

export function tally(game: Game, s: State) {
  const keys = keyItems(game);
  const found = keys.filter((i) => s.items.includes(i.id)).length;
  const solved = game.puzzles.filter((p) => s.solved.includes(p.id)).length;
  return { found, items: keys.length, solved, puzzles: game.puzzles.length };
}

/**
 * good   = every puzzle solved and every key item found
 * normal = one of the two
 * bad    = neither
 * (gameover is not judged here: it comes from a missed deadline, the last night running out or an `{ end: 'gameover' }` step.)
 */
export function verdict(game: Game, s: State): Exclude<EndingId, 'gameover'> {
  const t = tally(game, s);
  const allItems = t.found === t.items;
  const allPuzzles = t.solved === t.puzzles;
  if (allItems && allPuzzles) return 'good';
  return allItems || allPuzzles ? 'normal' : 'bad';
}

/** The deadline that has just been missed, if any. */
export function missedDeadline(game: Game, s: State) {
  return game.deadlines.find((d) => s.clock >= d.at && !test(d.unless, s));
}

export function formatClock(seconds: number): string {
  const t = Math.floor(seconds) % 86400;
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(Math.floor(t / 3600))}:${p(Math.floor((t % 3600) / 60))}:${p(t % 60)}`;
}
