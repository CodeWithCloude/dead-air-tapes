// npm run check
// 1. Text coverage: every row has English and Thai, every id a game uses exists.
// 2. Structure: scenes, items, puzzles and hotspot boxes are valid.
// 3. Reachability: walks every state of each game and proves that good, normal,
//    bad and game over can all be reached (on every route, with the random parts taken out),
//    and every key item can be picked up.
import { existsSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';
import { applyInstant, branch, deskLinks, endingIds, forcedSteps, keyItems, newState, openOptions, pickRule, sleep, test, verdict, visibleHotspots } from '../src/engine/core';
import type { Cond, Game, Pick, Row, State, Step } from '../src/engine/types';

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

/** `nights.forced` is one script for every night, or a list with one per night. */
function forcedOf(game: Game): Step[][] {
  const forced = game.nights?.forced ?? [];
  return Array.isArray(forced[0]) ? (forced as Step[][]) : [forced as Step[]];
}

function stepsOf(game: Game): Step[] {
  const out: Step[] = [];
  const walk = (steps: Step[]) => {
    for (const step of steps) {
      out.push(step);
      if ('choice' in step) step.choice.forEach((c) => walk(c.then));
      if ('choice' in step && step.late) walk(step.late);
      if ('when' in step) [step.then, step.else ?? []].forEach(walk);
    }
  };
  walk(game.intro);
  if (game.nights) [...forcedOf(game), ...game.nights.wake].forEach(walk);
  game.scenes.forEach((s) => s.hotspots.forEach((h) => h.rules.forEach((r) => walk(r.do))));
  for (const icon of game.desk?.icons ?? []) icon.rules.forEach((r) => walk(r.do));
  for (const page of game.desk?.pages ?? []) page.blocks.forEach((b) => b.kind === 'link' && walk(b.do));
  if (game.desk) walk(game.desk.leave.do);
  game.puzzles.forEach((p) => [p.solved, ('fail' in p && p.fail) || []].forEach(walk));
  return out;
}

/** Every file a `Pick` can come to, and the conditions it asks. */
const filesIn = (pick: Pick = []): string[] => [pick].flat().map((v) => (typeof v === 'string' ? v : v.file));
const condsIn = (pick: Pick = []): Cond[] => [pick].flat().flatMap((v) => (typeof v === 'string' || !v.if ? [] : [v.if]));

function condsOf(game: Game): Cond[] {
  const out: Cond[] = game.deadlines.map((d) => d.unless);
  for (const scene of game.scenes) {
    if (scene.still) out.push(scene.still);
    out.push(...condsIn(scene.art), ...condsIn(scene.music));
    for (const spot of scene.hotspots) {
      if (spot.show) out.push(spot.show);
      out.push(...condsIn(spot.art));
      for (const rule of spot.rules) if (rule.if) out.push(rule.if);
    }
  }
  if (game.desk) {
    const { icons, pages, leave } = game.desk;
    const asked = [...icons.flatMap((i) => [i.show, ...i.rules.map((r) => r.if)]), ...pages.flatMap((p) => p.blocks.map((b) => b.if)), leave.if];
    out.push(...asked.filter((c): c is Cond => c !== undefined));
    for (const p of pages) for (const b of p.blocks) if (b.kind === 'img') out.push(...condsIn(b.art));
  }
  for (const pick of Object.values(game.cast ?? {})) out.push(...condsIn(pick));
  for (const step of stepsOf(game)) if ('when' in step) out.push(step.when);
  for (const p of game.puzzles) if (p.kind === 'hold' && p.longer) out.push(p.longer.if);
  for (const e of Object.values(game.endings)) for (const part of e.report ?? []) if (part.if) out.push(part.if);
  for (const step of stepsOf(game)) if ('choice' in step) for (const option of step.choice) if (option.if) out.push(option.if);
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
  const used = new Set<string>([game.title, game.tagline, game.synopsis, game.notes, ...(game.retry ? [game.retry] : [])]);
  const sceneIds = new Set(game.scenes.map((s) => s.id));
  const itemIds = new Set(game.items.map((i) => i.id));
  const puzzleIds = new Set(game.puzzles.map((p) => p.id));
  const flagsSet = new Set(steps.flatMap((s) => ('set' in s ? [s.set] : [])));

  const files = [game.cover, ...game.scenes.flatMap((s) => [s.art, s.music, ...s.hotspots.map((h) => h.art)].flatMap(filesIn)), ...Object.values(game.cast ?? {}).flatMap(filesIn), ...(game.audio?.bed ?? []).map((b) => b[0]), ...Object.values(game.audio?.sfx ?? {}).map((b) => b[0])];
  if (game.nights && game.nights.wake.length !== game.nights.count - 1) fail(where, 'nights.wake needs one opening for each night after the first');

  if (game.nights && forcedOf(game).length > 1 && forcedOf(game).length !== game.nights.count) fail(where, 'nights.forced as a list needs one script per night');
  if (game.nights?.labels) {
    if (game.nights.labels.length !== game.nights.count) fail(where, 'nights.labels needs one label per night');
    game.nights.labels.forEach((id) => used.add(id));
  }

  for (const [key, [name]] of Object.entries(game.audio?.voice ?? {})) {
    files.push(`${name}-en.mp3`, `${name}-th.mp3`);
    const spoken = steps.some((s) => 'say' in s && `${s.who ?? ''}|${s.say}` === key) || Object.values(game.endings).some((e) => e.lines.some((id) => `|${id}` === key));
    if (!spoken) fail(where, `voice "${key}" belongs to no line`);
  }

  if (!sceneIds.has(game.start)) fail(where, `start scene "${game.start}" does not exist`);
  if (game.clock && game.clock.end <= game.clock.start) fail(where, 'clock ends before it starts');
  if (!game.clock && game.deadlines.length) fail(where, 'deadlines need a clock');
  const routeIds = game.routes?.ids ?? [];
  if (game.routes) {
    used.add(game.routes.label);
    if (!steps.some((s) => 'route' in s)) fail(where, 'routes are listed but no step picks one');
    for (const id of routeIds) {
      const cards = game.routes.endings[id];
      if (!cards) { fail(where, `route "${id}" has no endings`); continue; }
      for (const card of Object.values(cards)) {
        [card.title, ...card.lines, ...(card.video?.subs ?? []).map((x) => x[1]).filter(Boolean)].forEach((t) => used.add(t));
        if (card.video) files.push(card.video.file);
        if (card.art) files.push(card.art);
      }
      if (keyItems(game, id).length !== keyItems(game).length) fail(where, `route "${id}" has a different number of key items`);
    }
    for (const thing of [...game.items, ...game.puzzles]) if (thing.route && !routeIds.includes(thing.route)) fail(where, `"${thing.id}" belongs to missing route "${thing.route}"`);
  }
  if (game.stalker) {
    const k = game.stalker;
    if (!game.nights || k.from > game.nights.count) fail(where, 'the stalker never gets a night to come');
    for (const id of routeIds.length ? routeIds : ['']) {
      const lines = k.by[id];
      if (!lines) { fail(where, `the stalker has no lines for route "${id}"`); continue; }
      [lines.sign, ...lines.over].forEach((t) => used.add(t));
      if (Object.values(lines.kinds).every((k) => k.scenes)) fail(where, `the stalker on route "${id}" needs one kind of event that fits every room`);
      for (const scene of Object.values(lines.kinds)) {
        for (const room of scene.scenes ?? []) if (!sceneIds.has(room)) fail(where, `a stalker event is tied to missing scene "${room}"`);
        [...scene.meet, ...scene.won, ...scene.lost].forEach((t) => used.add(t));
        files.push(...filesIn(scene.art));
      }
    }
    for (const scene of Object.keys(k.safe ?? {})) if (!sceneIds.has(scene)) fail(where, `the stalker's safe room "${scene}" does not exist`);
  } else if (steps.some((s) => 'qte' in s || 'search' in s)) fail(where, 'a qte or search step needs a stalker');
  if (!keyItems(game).length && !game.oneEnding) fail(where, 'no key items');
  if (!game.puzzles.length) fail(where, 'no puzzles');
  if (game.difficulty === 'story') {
    // The user's rule, broken more than once: narration runs on like somebody telling it, never a stack of clipped lines (systems/prompts/story-text.md).
    const told = [...new Set(steps.flatMap((s) => ('say' in s && !s.who ? [s.say] : [])))].map((id) => game.text[id]?.th ?? '');
    const clipped = told.filter((line) => line.length < 70).length;
    if (clipped > told.length * 0.15) fail(where, `the narration is clipped: ${clipped} of ${told.length} lines are under 70 Thai letters (at most 15%)`);
  }

  for (const item of game.items) [item.name, item.desc].flat().forEach((id) => used.add(id));
  for (const puzzle of game.puzzles) {
    used.add(puzzle.name).add(puzzle.prompt);
    if (puzzle.kind === 'code' && !/^\d+$/.test(puzzle.answer)) fail(where, `puzzle "${puzzle.id}" answer must be digits`);
    if (puzzle.kind === 'code') Object.values(puzzle.near ?? {}).forEach((id) => used.add(id));
    if (puzzle.kind === 'order') puzzle.cards.forEach((id) => used.add(id));
    if ((puzzle.kind === 'order' || puzzle.kind === 'code') && puzzle.art) files.push(puzzle.art);
    if (puzzle.kind === 'pieces') files.push(puzzle.art);
    if (puzzle.kind === 'walk' || puzzle.kind === 'hold') files.push(...puzzle.art);
    if ((puzzle.kind === 'tune' || puzzle.kind === 'care') && puzzle.art) files.push(puzzle.art);
    if (puzzle.kind === 'tune' && !(puzzle.from < puzzle.at && puzzle.at < puzzle.to)) fail(where, `puzzle "${puzzle.id}" station is off the dial`);
    if (puzzle.kind === 'hold') [puzzle.button, puzzle.slip, ...(puzzle.lines ?? [])].forEach((id) => id && used.add(id));
    if (puzzle.kind === 'spot') {
      files.push(...puzzle.art);
      [...puzzle.labels, ...(puzzle.done ? [puzzle.done] : []), ...puzzle.diffs.map((d) => d.note)].forEach((id) => used.add(id));
      if (!puzzle.diffs.length) fail(where, `puzzle "${puzzle.id}" has nothing to spot`);
      for (const [x, y, w, h] of puzzle.diffs.flatMap((d) => [d.at, ...(d.also ? [d.also] : [])])) if (x < 0 || y < 0 || w <= 0 || h <= 0 || x + w > 100 || y + h > 100) fail(where, `puzzle "${puzzle.id}" has a difference off the picture`);
    }
    if (puzzle.kind === 'sweep') {
      files.push(puzzle.art, puzzle.back);
      [puzzle.lure, puzzle.seen, puzzle.stop].forEach((id) => used.add(id));
      if (puzzle.at < 25 || puzzle.at > 65) fail(where, `puzzle "${puzzle.id}" needs room on both sides of what stands there`);
    }
    if (puzzle.kind === 'scope') {
      files.push(puzzle.art, ...puzzle.finds.flatMap((f) => f.art ?? []));
      puzzle.finds.forEach((f) => used.add(f.note));
      if (!puzzle.finds.length) fail(where, `puzzle "${puzzle.id}" has nothing to find`);
      // The view stops at the edges of the picture (REACH in src/engine/scope.ts).
      for (const { at: [x, y] } of puzzle.finds) if (x < 16 || x > 84 || y < 21 || y > 79) fail(where, `puzzle "${puzzle.id}" has a find the telescope cannot reach`);
    }
    if (puzzle.kind === 'pose') {
      files.push(...puzzle.rounds.flatMap((r) => r.art));
      [puzzle.button, puzzle.good, puzzle.again, ...puzzle.rounds.map((r) => r.line)].forEach((id) => used.add(id));
    }
    if (puzzle.kind === 'care') puzzle.rounds.forEach((r) => [r.need, ...r.options].forEach((id) => used.add(id)));
    if (puzzle.kind === 'talk') {
      if (!steps.some((s) => 'solve' in s && s.solve === puzzle.id)) fail(where, `talk puzzle "${puzzle.id}" has no answer that solves it`);
      if (steps.some((s) => 'puzzle' in s && s.puzzle === puzzle.id)) fail(where, `talk puzzle "${puzzle.id}" cannot be opened as a puzzle`);
    }
  }
  if (game.desk) {
    const { name, icons, pages, chat, boot, leave } = game.desk;
    [name, chat.title, chat.me, ...boot, ...icons.map((i) => i.name)].forEach((id) => used.add(id));
    if (new Set(pages.map((p) => p.id)).size !== pages.length || pages.some((p) => p.id === 'desktop')) fail(where, 'two pages of the computer share an id, or one is called "desktop"');
    for (const i of icons) if (i.rules.at(-1)?.if) fail(where, `icon "${i.id}" needs a last rule without "if"`);
    if (!leave.do.some((s) => 'desk' in s && s.desk === null)) fail(where, 'getting up from the computer must take the screen away');
    for (const page of pages) {
      used.add(page.title);
      for (const b of page.blocks) {
        if ('text' in b) used.add(b.text);
        if (b.kind !== 'img') continue;
        used.add(b.alt);
        files.push(...filesIn(b.art));
      }
      if (!steps.some((s) => 'desk' in s && s.desk === page.id)) fail(where, `page "${page.id}" of the computer is never opened`);
    }
  }
  const pageIds = new Set(['desktop', ...(game.desk?.pages ?? []).map((p) => p.id)]);
  for (const step of steps) {
    if (!game.desk && ('desk' in step || 'chat' in step || 'crash' in step)) fail(where, 'a computer step needs `desk` on the game');
    if ('desk' in step && step.desk !== null && !pageIds.has(step.desk)) fail(where, `opens missing page "${step.desk}" on the computer`);
    if ('chat' in step) used.add(step.chat).add(step.who);
    if ('solve' in step && game.puzzles.find((p) => p.id === step.solve)?.kind !== 'talk') fail(where, `"solve" needs a talk puzzle, not "${step.solve}"`);
    if ('choice' in step && step.within !== undefined && !game.timed) fail(where, 'a timed choice needs "timed: true" on the game');
  }
  for (const d of game.deadlines) {
    used.add(d.notice);
    if (game.clock && (d.at <= game.clock.start || d.at > game.clock.end)) fail(where, `deadline "${d.id}" is outside the clock`);
  }
  for (const [kind, e] of Object.entries(game.endings)) if (!game.routes || kind === 'gameover') {
    [e.title, ...e.lines].forEach((id) => used.add(id));
    if (e.art) files.push(e.art);
    for (const part of e.report ?? []) {
      [part.text, part.label].forEach((id) => id && used.add(id));
      if (part.art) files.push(part.art);
    }
  }

  for (const [id, o] of Object.entries(game.overs ?? {})) {
    [...o.lines, ...(o.title ? [o.title] : [])].forEach((t) => used.add(t));
    files.push(o.art);
    if (!o.lines.length) fail(where, `game over "${id}" says nothing about what happened`);
    const byStalker = Object.values(game.stalker?.by ?? {}).some((r) => r.card === id);
    if (!byStalker && !steps.some((s) => 'end' in s && s.over === id)) fail(where, `game over "${id}" is never used`);
  }
  for (const step of steps) if ('end' in step && step.end === 'gameover' && game.overs && !(step.over && game.overs[step.over])) fail(where, `a game over step names no way it went wrong ("${step.over ?? ''}")`);

  // Every game over card carries a picture (rule for every tape): from `overs`, or from the one card when the tape has one way to lose.
  const engineOver = !!game.clock || (!!game.stalker && Object.values(game.stalker.by).some((r) => !r.card || !game.overs?.[r.card]));
  if ((!game.overs || engineOver) && !game.endings.gameover.art) fail(where, 'the game over card has no picture');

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
    if ('cg' in step && step.cg) files.push(step.cg, ...(step.frames ?? []));
    if ('say' in step) {
      used.add(step.say);
      if (step.who) used.add(step.who);
    }
    if ('choice' in step) {
      step.choice.forEach((c) => used.add(c.text));
      if (step.choice.every((c) => c.if)) fail(where, `choice "${step.choice[0]?.text}" needs an option without "if"`);
    }
    if ('give' in step && !itemIds.has(step.give)) fail(where, `gives missing item "${step.give}"`);
    if ('go' in step && !sceneIds.has(step.go)) fail(where, `goes to missing scene "${step.go}"`);
    if ('puzzle' in step && !puzzleIds.has(step.puzzle)) fail(where, `opens missing puzzle "${step.puzzle}"`);
  }

  for (const atom of condsOf(game).flatMap(atoms)) {
    const [kind, id] = atom.split(':');
    const nightOk = kind === 'night' && Number(id) >= 1 && Number(id) <= (game.nights?.count ?? 0);
    const known = kind === 'route' ? routeIds.includes(id) : kind === 'item' ? itemIds.has(id) : kind === 'flag' ? flagsSet.has(id) : kind === 'solved' ? puzzleIds.has(id) : kind === 'level' ? steps.some((s) => 'level' in s) && Number(id) > 0 : nightOk;
    if (!known) fail(where, `condition "${atom}" refers to nothing that exists`);
  }

  for (const file of new Set(files.flatMap((f) => (f.includes('{lang}') ? [f.replace('{lang}', 'en'), f.replace('{lang}', 'th')] : [f])))) if (!existsSync(join(root, 'games', game.id, 'assets', file))) fail(where, `asset "${file}" is missing`);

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
      if ('when' in step) {
        s.queue.unshift(...branch(step, s));
        continue;
      }
      if ('end' in step) {
        ends.add(step.end === 'gameover' ? 'gameover' : (s.route ? `${s.route}:` : '') + verdict(game, s));
        branched = true;
        break;
      }
      if ('route' in step) {
        // The draw is taken out: the walk goes down every route.
        if (!game.routes || s.route) continue;
        for (const id of game.routes.ids) todo.push({ ...structuredClone(s), route: id });
        branched = true;
        break;
      }
      if ('qte' in step) {
        ends.add('gameover'); // missed often enough, it ends there; the walk carries on as if it was won
        continue;
      }
      if ('sleep' in step) {
        if (sleep(game, s)) continue;
        ends.add('gameover');
        branched = true;
        break;
      }
      if ('choice' in step) {
        for (const then of [...openOptions(step.choice, s).map((o) => o.then), ...(step.late ? [step.late] : [])]) todo.push({ ...structuredClone(s), queue: [...structuredClone(then), ...structuredClone(s.queue)] });
        branched = true;
        break;
      }
      if ('puzzle' in step && !s.solved.includes(step.puzzle)) {
        const puzzle = game.puzzles.find((p) => p.id === step.puzzle)!;
        const win = structuredClone(s);
        win.solved.push(puzzle.id);
        win.queue.unshift(...structuredClone(puzzle.solved));
        todo.push(win); // solved; the loop carries on as "stepped away"
        if ('fail' in puzzle && puzzle.fail) todo.push({ ...structuredClone(s), queue: [...structuredClone(puzzle.fail), ...structuredClone(s.queue)] });
      }
    }
    if (!branched) rest.push(s);
  }
  return { rest, ends };
}

/**
 * Flags that can change what is possible, not only which lines are read. Two states that differ
 * in any other flag are the same for the walk, which keeps a talkative game small enough to walk.
 */
function flagsThatMatter(game: Game): Set<string> {
  const matter = new Set<string>();
  const flagsIn = (conds: (Cond | undefined)[]) => conds.flatMap((c) => (c === undefined ? [] : atoms(c))).filter((a) => a.startsWith('flag:')).map((a) => a.slice(5));
  for (let before = -1; before !== matter.size; ) {
    before = matter.size;
    /** What a script does, with lines, pictures, sounds and idle flags left out. */
    const effect = (steps: Step[]): string =>
      JSON.stringify(
        steps.flatMap((step): unknown[] => {
          if ('say' in step || 'sfx' in step || 'cg' in step || 'mark' in step || 'chat' in step || 'chatbox' in step || 'crash' in step) return [];
          if ('set' in step) return matter.has(step.set) ? [step] : [];
          if ('when' in step) {
            const ways = [effect(step.then), effect(step.else ?? [])];
            if (ways[0] === ways[1]) return ways[0] === '[]' ? [] : [ways[0]];
            flagsIn([step.when]).forEach((f) => matter.add(f));
            return [ways];
          }
          if (!('choice' in step)) return [step];
          const effects = new Set([...step.choice.map((o) => o.then), ...(step.late ? [step.late] : [])].map(effect));
          if (effects.size === 1) return [...effects][0] === '[]' ? [] : [[...effects]];
          flagsIn(step.choice.map((o) => o.if)).forEach((f) => matter.add(f));
          return [[...effects]];
        }),
      );
    for (const scene of game.scenes)
      for (const spot of scene.hotspots) {
        const effects = new Set(spot.rules.map((r) => effect(r.do)));
        if (effects.size > 1) flagsIn(spot.rules.map((r) => r.if)).forEach((f) => matter.add(f));
        if (effects.size > 1 || !effects.has('[]')) flagsIn([spot.show]).forEach((f) => matter.add(f));
      }
    if (game.desk) {
      const { icons, pages, leave } = game.desk;
      for (const i of icons) if (new Set(i.rules.map((r) => effect(r.do))).size > 1) flagsIn([i.show, ...i.rules.map((r) => r.if)]).forEach((f) => matter.add(f));
      for (const b of pages.flatMap((p) => p.blocks)) if (b.kind === 'link' && effect(b.do) !== '[]') flagsIn([b.if]).forEach((f) => matter.add(f));
      flagsIn([leave.if]).forEach((f) => matter.add(f));
      effect(leave.do);
    }
    [game.intro, ...forcedOf(game), ...(game.nights?.wake ?? []), ...game.puzzles.flatMap((p) => [p.solved, ('fail' in p && p.fail) || []])].forEach(effect);
    flagsIn(game.deadlines.map((d) => d.unless)).forEach((f) => matter.add(f));
  }
  return matter;
}

const keyOf = (s: State, matter: Set<string>) => [s.night, s.level ?? 0, s.route ?? '', s.scene, s.desk ?? '', [...s.items].sort(), s.flags.filter((f) => matter.has(f)).sort(), [...s.solved].sort()].join('|');

function checkReach(game: Game) {
  const where = game.id;
  const ends = new Set<string>();
  const matter = flagsThatMatter(game);
  const seen = new Map<string, State>();
  const frontier: State[] = [];
  const admit = (result: ReturnType<typeof settle>) => {
    result.ends.forEach((e) => ends.add(e));
    for (const s of result.rest) {
      const key = keyOf(s, matter);
      if (seen.has(key)) continue;
      seen.set(key, s);
      frontier.push(s);
    }
  };

  admit(settle(game, newState(game)));
  while (frontier.length) {
    if (seen.size > 200_000) return fail(where, 'state space too large to walk');
    const s = frontier.pop()!;
    const moves: Step[][] = s.desk ? deskLinks(game, s) : [
      ...visibleHotspots(game, s).map((spot) => pickRule(spot, s)),
      ...game.scenes.find((x) => x.id === s.scene)!.exits.map((exit): Step[] => [{ go: exit.to }]),
    ];
    if (game.nights && game.clock) moves.push([...forcedSteps(game, s), { sleep: true }]); // the clock running out
    for (const steps of moves) admit(settle(game, { ...structuredClone(s), queue: steps }));
  }

  // Running out the clock is an ending too: it is judged like going to bed.
  const states = [...seen.values()];
  if (game.clock && !game.nights) for (const s of states) if (game.deadlines.every((d) => test(d.unless, s))) ends.add(verdict(game, s));
  if (game.stalker && states.some((s) => s.night >= game.stalker!.from)) ends.add('gameover'); // its visits can be missed
  if (game.nights && !ends.has('gameover')) fail(where, 'the game over ending cannot be reached');
  if (!game.nights && !game.deadlines.length && !ends.has('gameover')) fail(where, 'no deadline, no nights and no wrong move, so game over cannot happen');

  for (const kind of endingIds(game)) if (kind !== 'gameover' && !ends.has(kind)) fail(where, `the ${kind} ending cannot be reached`);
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

// A folder without game.ts is a tape still being planned (CLAUDE.md only).
const folders = readdirSync(join(root, 'games'), { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(root, 'games', d.name, 'game.ts')));
for (const folder of folders) {
  const mod = await import(pathToFileURL(join(root, 'games', folder.name, 'game.ts')).href);
  const game: Game = mod.default;
  if (game.id !== folder.name) fail(folder.name, `game id "${game.id}" must match its folder name`);
  checkTable(game.id, game.text);
  checkStructure(game);
  const before = errors.length;
  const states = checkReach(game);
  if (errors.length === before) console.log(`ok  ${game.id}: ${Object.keys(game.text).length} lines in 2 languages, ${states} states walked, ${endingIds(game).length} endings reachable`);
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`ok  ui: ${Object.keys(ui).length} rows in 2 languages`);
