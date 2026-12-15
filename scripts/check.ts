// npm run check
// 1. Text coverage: every row has English and Thai, every id a game uses exists.
// 2. Structure: scenes, items, puzzles and hotspot boxes are valid.
// 3. Reachability: walks every state of each game and proves that good, normal,
//    bad and game over can all be reached, and every key item can be picked up.
import { existsSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';
import { applyInstant, keyItems, newState, pickRule, sleep, test, verdict, visibleHotspots } from '../src/engine/core';
import type { Cond, Game, Row, State, Step } from '../src/engine/types';

const root = resolve(import.meta.dirname, '..');
const errors: string[] = [];
const fail = (where: string, message: string) => errors.push(`${where}: ${message}`);

function checkTable(where: string, table: Record<string, Row>) {
  for (const [key, row] of Object.entries(table)) {
    if (!row.en?.trim()) fail(where, `"${key}" has no English text`);
    if (!row.th?.trim()) fail(where, `"${key}" has no Thai text`);
    const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    if (holes(row.en) !== holes(row.th)) fail(where, `"${key}" uses different {placeholders} in en and th`);
  }
}

function stepsOf(game: Game): Step[] {
  const out: Step[] = [];
  const walk = (steps: Step[]) => {
    for (const step of steps) {
      out.push(step);
      if ('choice' in step) step.choice.forEach((c) => walk(c.then));
    }
  };
  walk(game.intro);
  if (game.nights) [game.nights.forced, ...game.nights.wake].forEach(walk);
  game.scenes.forEach((s) => s.hotspots.forEach((h) => h.rules.forEach((r) => walk(r.do))));
  game.puzzles.forEach((p) => walk(p.solved));
  return out;
}

function condsOf(game: Game): Cond[] {
  const out: Cond[] = game.deadlines.map((d) => d.unless);
  for (const scene of game.scenes)
    for (const spot of scene.hotspots) {
      if (spot.show) out.push(spot.show);
      for (const rule of spot.rules) if (rule.if) out.push(rule.if);
    }
  return out;
}

function atoms(cond: Cond): string[] {
  if (typeof cond === 'string') return [cond];
  if ('not' in cond) return atoms(cond.not);
  return ('all' in cond ? cond.all : cond.any).flatMap(atoms);
}

function checkStructure(game: Game) {
  const where = game.id;
  const steps = stepsOf(game);
  const used = new Set<string>([game.title, game.tagline, game.synopsis, game.notes]);
  const sceneIds = new Set(game.scenes.map((s) => s.id));
  const itemIds = new Set(game.items.map((i) => i.id));
  const puzzleIds = new Set(game.puzzles.map((p) => p.id));
  const flagsSet = new Set(steps.flatMap((s) => ('set' in s ? [s.set] : [])));

  const files = [game.cover, ...game.scenes.flatMap((s) => [s.art, ...s.hotspots.map((h) => h.art ?? [])].flat()), ...Object.values(game.cast ?? {}).flat(), ...(game.audio?.bed ?? []).map((b) => b[0]), ...Object.values(game.audio?.sfx ?? {}).map((b) => b[0])];
  if (game.nights && game.nights.wake.length !== game.nights.count - 1) fail(where, 'nights.wake needs one opening for each night after the first');

  if (!sceneIds.has(game.start)) fail(where, `start scene "${game.start}" does not exist`);
  if (game.clock.end <= game.clock.start) fail(where, 'clock ends before it starts');
  if (!keyItems(game).length) fail(where, 'no key items');
  if (!game.puzzles.length) fail(where, 'no puzzles');

  for (const item of game.items) used.add(item.name).add(item.desc);
  for (const puzzle of game.puzzles) {
    used.add(puzzle.name).add(puzzle.prompt);
    if (puzzle.kind === 'code' && !/^\d+$/.test(puzzle.answer)) fail(where, `puzzle "${puzzle.id}" answer must be digits`);
    if (puzzle.kind === 'order') puzzle.cards.forEach((id) => used.add(id));
    if (puzzle.kind === 'pieces') files.push(puzzle.art);
  }
  for (const d of game.deadlines) {
    used.add(d.notice);
    if (d.at <= game.clock.start || d.at > game.clock.end) fail(where, `deadline "${d.id}" is outside the clock`);
  }
  for (const e of Object.values(game.endings)) [e.title, ...e.lines].forEach((id) => used.add(id));

  for (const scene of game.scenes) {
    used.add(scene.name);
    for (const exit of scene.exits) if (!sceneIds.has(exit.to)) fail(where, `scene "${scene.id}" exits to missing "${exit.to}"`);
    for (const spot of scene.hotspots) {
      used.add(spot.name);
      const [x, y, w, h] = spot.at;
      if (x < 0 || y < 0 || w <= 0 || h <= 0 || x + w > 100 || y + h > 100) fail(where, `hotspot "${scene.id}/${spot.id}" is off the stage`);
      if (w * 4 < 8 || h * 3 < 8) fail(where, `hotspot "${scene.id}/${spot.id}" is too small to tap`);
      if (spot.rules.at(-1)?.if) fail(where, `hotspot "${scene.id}/${spot.id}" needs a last rule without "if"`);
    }
  }

  for (const step of steps) {
    if ('cg' in step && step.cg) files.push(step.cg);
    if ('say' in step) {
      used.add(step.say);
      if (step.who) used.add(step.who);
    }
    if ('choice' in step) step.choice.forEach((c) => used.add(c.text));
    if ('give' in step && !itemIds.has(step.give)) fail(where, `gives missing item "${step.give}"`);
    if ('go' in step && !sceneIds.has(step.go)) fail(where, `goes to missing scene "${step.go}"`);
    if ('puzzle' in step && !puzzleIds.has(step.puzzle)) fail(where, `opens missing puzzle "${step.puzzle}"`);
  }

  for (const atom of condsOf(game).flatMap(atoms)) {
    const [kind, id] = atom.split(':');
    const nightOk = kind === 'night' && Number(id) >= 1 && Number(id) <= (game.nights?.count ?? 0);
    const known = kind === 'item' ? itemIds.has(id) : kind === 'flag' ? flagsSet.has(id) : kind === 'solved' ? puzzleIds.has(id) : nightOk;
    if (!known) fail(where, `condition "${atom}" refers to nothing that exists`);
  }

  for (const file of new Set(files)) if (!existsSync(join(root, 'games', game.id, 'assets', file))) fail(where, `asset "${file}" is missing`);

  for (const id of used) if (!game.text[id]) fail(where, `text "${id}" is used but not in the table`);
  for (const id of Object.keys(game.text)) if (!used.has(id)) fail(where, `text "${id}" is never used`);
}

/** Plays a queue to its end on every branch. Returns resting states and any ending reached. */
function settle(game: Game, start: State): { rest: State[]; ends: Set<string> } {
  const rest: State[] = [];
  const ends = new Set<string>();
  const todo = [start];
  while (todo.length) {
    const s = todo.pop()!;
    let branched = false;
    while (s.queue.length) {
      const step = s.queue.shift()!;
      if ('say' in step || applyInstant(step, s)) continue;
      if ('end' in step) {
        ends.add(verdict(game, s));
        branched = true;
        break;
      }
      if ('sleep' in step) {
        if (sleep(game, s)) continue;
        ends.add('gameover');
        branched = true;
        break;
      }
      if ('choice' in step) {
        for (const option of step.choice) todo.push({ ...structuredClone(s), queue: [...structuredClone(option.then), ...structuredClone(s.queue)] });
        branched = true;
        break;
      }
      if ('puzzle' in step && !s.solved.includes(step.puzzle)) {
        const puzzle = game.puzzles.find((p) => p.id === step.puzzle)!;
        const win = structuredClone(s);
        win.solved.push(puzzle.id);
        win.queue.unshift(...structuredClone(puzzle.solved));
        todo.push(win); // solved; the loop carries on as "stepped away"
      }
    }
    if (!branched) rest.push(s);
  }
  return { rest, ends };
}

const keyOf = (s: State) => [s.night, s.scene, [...s.items].sort(), [...s.flags].sort(), [...s.solved].sort()].join('|');

function checkReach(game: Game) {
  const where = game.id;
  const ends = new Set<string>();
  const seen = new Map<string, State>();
  const frontier: State[] = [];
  const admit = (result: ReturnType<typeof settle>) => {
    result.ends.forEach((e) => ends.add(e));
    for (const s of result.rest) {
      const key = keyOf(s);
      if (seen.has(key)) continue;
      seen.set(key, s);
      frontier.push(s);
    }
  };

  admit(settle(game, newState(game)));
  while (frontier.length) {
    if (seen.size > 200_000) return fail(where, 'state space too large to walk');
    const s = frontier.pop()!;
    const moves: Step[][] = [
      ...visibleHotspots(game, s).map((spot) => pickRule(spot, s)),
      ...game.scenes.find((x) => x.id === s.scene)!.exits.map((exit): Step[] => [{ go: exit.to }]),
    ];
    if (game.nights) moves.push([{ sleep: true }]); // the clock running out
    for (const steps of moves) admit(settle(game, { ...structuredClone(s), queue: steps }));
  }

  // Running out the clock is an ending too: it is judged like going to bed.
  const states = [...seen.values()];
  if (!game.nights) for (const s of states) if (game.deadlines.every((d) => test(d.unless, s))) ends.add(verdict(game, s));
  if (game.nights && !ends.has('gameover')) fail(where, 'the game over ending cannot be reached');
  if (!game.nights && !game.deadlines.length) fail(where, 'no deadline and no nights, so game over cannot happen');

  for (const kind of ['good', 'normal', 'bad']) if (!ends.has(kind)) fail(where, `the ${kind} ending cannot be reached`);
  for (const d of game.deadlines) {
    if (test(d.unless, newState(game))) fail(where, `deadline "${d.id}" is already met at the start, so it can never fail`);
    if (!states.some((s) => test(d.unless, s))) fail(where, `deadline "${d.id}" can never be met`);
  }
  for (const item of game.items) if (!states.some((s) => s.items.includes(item.id))) fail(where, `item "${item.id}" can never be picked up`);
  for (const scene of game.scenes) if (!states.some((s) => s.scene === scene.id)) fail(where, `scene "${scene.id}" can never be visited`);
  return seen.size;
}

const { ui } = await import('../src/i18n');
checkTable('ui', ui);

const folders = readdirSync(join(root, 'games'), { withFileTypes: true }).filter((d) => d.isDirectory());
for (const folder of folders) {
  const mod = await import(pathToFileURL(join(root, 'games', folder.name, 'game.ts')).href);
  const game: Game = mod.default;
  if (game.id !== folder.name) fail(folder.name, `game id "${game.id}" must match its folder name`);
  checkTable(game.id, game.text);
  checkStructure(game);
  const before = errors.length;
  const states = checkReach(game);
  if (errors.length === before) console.log(`ok  ${game.id}: ${Object.keys(game.text).length} lines in 2 languages, ${states} states walked, 4 endings reachable`);
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`ok  ui: ${Object.keys(ui).length} rows in 2 languages`);
