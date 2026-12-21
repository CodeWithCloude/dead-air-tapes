// Pure rules of play: no DOM, no storage. The player and the check script share this.
import type { Cond, DeskPage, Ending, EndingId, Game, Hotspot, Option, Pick, Rule, Scene, State, Step } from './types';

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
    if (kind === 'route') return s.route === id;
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

export function pickRule(h: { rules: Rule[] }, s: State): Step[] {
  const rule = h.rules.find((r) => test(r.if, s));
  return rule ? structuredClone(rule.do) : [];
}

/** The window open on the computer, if any. */
export const deskPage = (game: Game, s: State): DeskPage | undefined => game.desk?.pages.find((p) => p.id === s.desk);

/** Every script the computer screen offers right now: the links of its page, or the icons; closing a window; getting up. */
export function deskLinks(game: Game, s: State): Step[][] {
  const desk = game.desk;
  if (!desk || !s.desk) return [];
  const page = deskPage(game, s);
  return [
    ...(page
      ? [...page.blocks.flatMap((b) => (b.kind === 'link' && test(b.if, s) ? [structuredClone(b.do)] : [])), [{ desk: 'desktop' }]]
      : desk.icons.filter((i) => test(i.show, s)).map((i) => pickRule(i, s))),
    ...(test(desk.leave.if, s) ? [structuredClone(desk.leave.do)] : []),
  ];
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
  if ('solve' in step) {
    if (!s.solved.includes(step.solve)) s.solved.push(step.solve);
    return true;
  }
  if ('unset' in step) {
    s.flags = s.flags.filter((f) => f !== step.unset);
    return true;
  }
  if ('go' in step) {
    s.scene = step.go;
    return true;
  }
  if ('cg' in step) {
    s.cg = step.cg;
    s.cgFrames = step.cg ? step.frames : undefined;
    s.cgEvery = step.cg ? step.every : undefined;
    s.cgLoop = step.cg ? step.loop : undefined;
    return true;
  }
  if ('desk' in step) {
    s.desk = step.desk;
    if (!step.desk) s.chatOpen = false;
    return true;
  }
  if ('chat' in step) {
    (s.chat ??= []).push(`${step.who}|${step.chat}`);
    return true;
  }
  if ('chatbox' in step) {
    if (step.chatbox === 'new') s.chat = [];
    s.chatOpen = !!step.chatbox;
    return true;
  }
  if ('search' in step) {
    s.heat = (s.heat ?? 0) + 1;
    return true;
  }
  if ('level' in step) {
    s.level = Math.max(0, (s.level ?? 0) + step.level);
    return true;
  }
  if ('mark' in step) {
    const { retry: _old, log: _log, ...now } = s;
    // Written even when empty, or going back would leave the later count, screen and chat in place.
    s.retry = structuredClone({ ...now, level: now.level ?? 0, desk: now.desk ?? null, chat: now.chat ?? [], chatOpen: !!now.chatOpen, queue: s.queue.slice(1) });
    return true;
  }
  return 'sfx' in step || 'crash' in step;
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
  s.cgFrames = undefined;
  s.desk = null;
  s.chatOpen = false;
  s.heat = 0;
  s.queue = structuredClone(n.wake[s.night - 2] ?? []);
  if (game.stalker) {
    // A run that ends in front of the thing starts this morning again.
    const { retry: _old, log: _log, ...now } = s;
    s.retry = structuredClone(now);
  }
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

/** True for a thing that belongs to the run on `route` (or to every run). Before a route is picked, only shared things count. */
const onRoute = (thing: { route?: string }, route: string | undefined) => !thing.route || thing.route === route;

/** The key items of one run. Without `route`, a game with routes counts the first one, as every route has as many. */
export const keyItems = (game: Game, route = game.routes?.ids[0]) => game.items.filter((i) => i.key && onRoute(i, route));
export const runPuzzles = (game: Game, route = game.routes?.ids[0]) => game.puzzles.filter((p) => onRoute(p, route));

export function tally(game: Game, s: State) {
  const keys = keyItems(game, s.route ?? game.routes?.ids[0]);
  const puzzles = runPuzzles(game, s.route ?? game.routes?.ids[0]);
  const found = keys.filter((i) => s.items.includes(i.id)).length;
  const solved = puzzles.filter((p) => s.solved.includes(p.id)).length;
  return { found, items: keys.length, solved, puzzles: puzzles.length };
}

/** Every ending a tape can show, as stored in the progress: "good", or "a:good" on a tape with routes. */
export function endingIds(game: Game): string[] {
  const three = ['good', 'normal', 'bad'];
  if (game.oneEnding) return ['good', 'gameover'];
  return [...(game.routes ? game.routes.ids.flatMap((r) => three.map((k) => `${r}:${k}`)) : three), 'gameover'];
}

/** The stored id and the card of the ending `kind` for this run. */
export function endingOf(game: Game, s: State, kind: EndingId): { id: string; card: Ending } {
  if (kind === 'gameover' || !game.routes) return { id: kind, card: game.endings[kind]! };
  const route = s.route ?? game.routes.ids[0];
  return { id: `${route}:${kind}`, card: game.routes.endings[route][kind] };
}

/** The card behind a stored ending id. */
export function endingCard(game: Game, id: string): Ending {
  const [route, kind] = id.includes(':') ? id.split(':') : ['', id];
  return route ? game.routes!.endings[route][kind as 'good'] : game.endings[kind as EndingId]!;
}

/**
 * The route of a new run. After a good ending it is one not yet finished that way (if any is left);
 * otherwise `roll` (0 to 1) picks among all of them.
 */
export function nextRoute(ids: string[], cleared: string[], lastGood: boolean, roll: number): string {
  const open = ids.filter((id) => !cleared.includes(id));
  const pool = lastGood && open.length ? open : ids;
  return pool[Math.min(pool.length - 1, Math.floor(roll * pool.length))];
}

/** How likely the stalker is to come right now, 0 to 1. */
export function stalkChance(game: Game, s: State): number {
  const k = game.stalker;
  if (!k || s.night < k.from) return 0;
  const safeUntil = k.safe && s.scene in k.safe ? (k.safe[s.scene] ?? Infinity) : 0;
  if (s.night < safeUntil) return 0;
  const base = k.base[Math.min(s.night - k.from, k.base.length - 1)];
  return Math.min(k.max, base + (s.heat ?? 0) * k.perSearch);
}

/**
 * good   = every puzzle solved and every key item found
 * normal = one of the two
 * bad    = neither
 * (gameover is not judged here: it comes from a missed deadline, the last night running out or an `{ end: 'gameover' }` step.)
 */
export function verdict(game: Game, s: State): Exclude<EndingId, 'gameover'> {
  if (game.oneEnding) return 'good';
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
