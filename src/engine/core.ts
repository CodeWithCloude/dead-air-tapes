// Pure rules of play: no DOM, no storage. The player and the check script share this.
import type { Cond, EndingId, Game, Hotspot, State, Step } from './types';

export function newState(game: Game): State {
  return {
    rev: game.rev,
    scene: game.start,
    items: [],
    flags: [],
    solved: [],
    clock: game.clock.start,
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
  return 'sfx' in step;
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
 * (gameover is not judged here: it comes from a missed deadline.)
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
