// Tape 05: My Dog. Pure data; see systems/new-game.md for the format and CLAUDE.md for the brief.
// Seven days without a clock: a day ends in bed, and the bed only takes him once that day's repair
// is done. The route (which of the two things came back) is drawn on the night of day 3.
import type { Cond, Ending, Game, Hotspot, Pick, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const man = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.neighbor' }));
const both = (...all: Cond[]): Cond => ({ all });
const any = (...list: Cond[]): Cond => ({ any: list });
const no = (cond: Cond): Cond => ({ not: cond });
const look = (id: string): Rule[] => [{ do: say(id) }];
const cg = (name: string): Step => ({ cg: `${name}.webp` });
const bare: Step = { cg: null };
const search: Step = { search: true };
const day = (n: number): Cond => `night:${n}`;
const from = (n: number): Cond => any(...[1, 2, 3, 4, 5, 6, 7].filter((d) => d >= n).map(day));
const upTo = (n: number): Cond => any(...[1, 2, 3, 4, 5, 6, 7].filter((d) => d <= n).map(day));
const A: Cond = 'route:a';
const B: Cond = 'route:b';

/** A room in daylight (days 1 to 3), dark (4 and 5) and darker (6 and 7). */
const room = (id: string, withIt: { if: Cond; file: string }[] = []): Pick => [
  ...withIt.map((v) => ({ if: v.if, file: `${v.file}.webp` })),
  { if: upTo(3), file: `${id}-d.webp` },
  { if: upTo(5), file: `${id}-n.webp` },
  { file: `${id}-n2.webp` },
];
/** One kind of quick-time event on one route: its own picture (early on days 4 and 5, late after) and its own lines. */
const DOORS = ['living', 'kitchen', 'bedroom'];
/** Where each kind can happen: its picture shows a kitchen table (A, hold) or an inside door. A timed press fits anywhere. */
const WHERE: Record<string, string[] | undefined> = { 'a-hold': ['kitchen'], 'a-mash': DOORS, 'b-hold': DOORS, 'b-mash': DOORS };
const visit = (route: string, kind: string) => ({
  scenes: WHERE[`${route}-${kind}`],
  art: [{ if: upTo(5), file: `qte-${route}-${kind}-1.webp` }, { file: `qte-${route}-${kind}-2.webp` }] as Pick,
  meet: [`meet.${route}.${kind}`],
  won: [`won.${route}.${kind}`],
  lost: [`lost.${route}.${kind}`],
});
const visits = (route: string) => ({ sign: `sign.${route}`, over: ['over.1', 'over.2'], card: route, kinds: { tap: visit(route, 'tap'), hold: visit(route, 'hold'), mash: visit(route, 'mash') } });

// ---- the day's repair --------------------------------------------------------
/** What counts as "done for today", per day. */
const done: Record<number, Cond> = {
  1: 'flag:lit',
  2: any('solved:fuse', 'flag:rough'),
  3: any('solved:fence', 'flag:rough'),
  4: 'flag:latched',
  5: any('solved:screen', 'solved:phone', 'flag:rough'),
  6: any('solved:kennel', 'solved:knob', 'flag:rough'),
  7: any('solved:latch', 'solved:hatch', 'flag:rough'),
};

/**
 * Fix it properly (the puzzle), patch it roughly (no puzzle, counts as unsolved) or leave it for now.
 * `rough` is one flag for whichever repair is today's; going to bed takes it away again.
 */
const repair = (puzzle: string, key: string): Step[] => [
  ...say(`${key}.see`),
  {
    choice: [
      { text: 'fix.proper', then: [{ puzzle }] },
      { text: `${key}.rough`, if: no('flag:rough'), then: [...say(`${key}.rough.1`), { set: 'rough' }] },
      { text: 'fix.later', then: say('fix.later.1') },
    ],
  },
];
/** The rules of a thing that is today's repair on day `n` (and on `route`, if given). */
const job = (n: number, puzzle: string, key: string, route?: Cond): Rule[] => [
  { if: both(day(n), ...(route ? [route] : []), no(`solved:${puzzle}`), no('flag:rough')), do: repair(puzzle, key) },
  { if: `solved:${puzzle}`, do: say(`${key}.good`) },
  { if: both(day(n), ...(route ? [route] : []), 'flag:rough'), do: say(`${key}.patched`) },
];

// ---- going to bed --------------------------------------------------------------
const lastNight = (route: string): Step[] => [cg(`it-${route}7`), ...say(`last.${route}.1`, `last.${route}.2`), bare, ...say(`last.${route}.3`, 'last.4'), { end: true }];
const bedtime = (n: number): Step[] =>
  n === 7
    ? [{ when: A, then: lastNight('a'), else: lastNight('b') }]
    : [{ unset: 'rough' }, ...say(`sleep.${n}`), ...(n === 3 ? [{ route: true } as Step] : []), { sleep: true }];
const bed: Rule[] = [
  ...[1, 2, 3, 4, 5, 6, 7].map(
    (n): Rule => ({
      if: both(day(n), done[n]),
      do: [{ choice: [{ text: n === 7 ? 'bed.last' : 'bed.sleep', then: bedtime(n) }, { text: 'bed.stay', then: say('bed.stay.1') }] }],
    }),
  ),
  { do: say('bed.notyet') },
];

// ---- waking up -------------------------------------------------------------------
const split = (a: Step[], b: Step[]): Step => ({ when: A, then: a, else: b });
/** A room's own picture as an event picture, so a line about another room is read over that room. */
const at = (file: string): Step => cg(file);
const wake: Step[][] = [
  [at('kitchen-duke'), ...say('d2.1'), cg('cg-man2'), ...say('d2.2'), ...man('d2.n1'), ...say('d2.3'), ...man('d2.n2'), cg('cg-duke'), ...say('d2.4')],
  [at('kitchen-d'), ...say('d3.1'), cg('cg-gone'), ...say('d3.2', 'd3.3')],
  [split([cg('cg-back-a')], [cg('cg-back-b')]), ...say('d4.1', 'd4.2', 'd4.3'), at('living-it4'), ...say('d4.4', 'd4.5')],
  [
    split([at('living-it4'), ...say('a5.1'), cg('porch-a5'), ...say('a5.2'), at('kitchen-torn'), ...say('a5.3')], [at('kitchen-b5'), ...say('b5.1', 'b5.2'), at('living-n'), ...say('b5.3')]),
    cg('cg-man5'),
    ...man('d5.n1'),
    ...say('d5.2'),
  ],
  [split([cg('yard-a6'), ...say('a6.1', 'a6.2', 'a6.3')], [cg('bedroom-b6'), ...say('b6.1', 'b6.2'), at('porch-n2'), ...say('b6.3')])],
  [split([cg('kitchen-a7'), ...say('a7.1', 'a7.2'), at('yard-n2'), ...say('a7.3')], [at('living-n2'), ...say('b7.1'), cg('kitchen-b7'), ...say('b7.2'), at('porch-n2'), ...say('b7.3')])],
];

// ---- endings: the recording first, then who played it ---------------------------------
const tape = (route: string, kind: string, video?: Ending['video']): Ending => ({
  title: `end.${route}.${kind}`,
  lines: [1, 2, 3].map((n) => `end.${route}.${kind}.${n}`),
  art: `end-${route}-${kind}.webp`,
  video,
});
const endingsOf = (route: string, video?: Ending['video']) => ({ good: tape(route, 'good', video), normal: tape(route, 'normal', video), bad: tape(route, 'bad', video) });

const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
/** Duke, or the thing, where the room's picture has it standing that day. */
const pet = (id: string, at: Hotspot['at'], line: string, show: Cond): Hotspot => ({ id, name: id === 'duke' ? 'hs.duke' : 'hs.it', at, rules: look(line), show });

const game: Game = {
  id: 'my-dog',
  rev: 2,
  tapeNo: 5,
  minutes: 40,
  difficulty: 'normal',
  cuts: true,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  cover: 'cover.webp',
  start: 'bedroom',
  intro: [{ go: 'porch' }, { give: 'camcorder' }, cg('cg-duke'), ...say('in.1', 'in.2', 'in.3'), bare, ...say('in.4', 'in.5')],
  nights: { count: 7, forced: [], wake, labels: [1, 2, 3, 4, 5, 6, 7].map((n) => `day.${n}`) },
  routes: {
    ids: ['a', 'b'],
    label: 'routes',
    endings: {
      // Caption times come from art-sources/my-dog/cut_tape.py, which prints them.
      a: endingsOf('a', { file: 'tape-a.mp4', subs: [[0.7, 'sub.d1'], [6.8, ''], [7.5, 'sub.a4'], [13.6, ''], [14.3, 'sub.a5'], [20.4, ''], [21.1, 'sub.a6'], [27.2, ''], [27.9, 'sub.a7'], [35.5, '']] }),
      b: endingsOf('b', { file: 'tape-b.mp4', subs: [[0.7, 'sub.d1'], [6.8, ''], [7.5, 'sub.b4'], [13.6, ''], [14.3, 'sub.b5'], [20.4, ''], [21.1, 'sub.b6'], [27.2, ''], [27.9, 'sub.b7'], [35.5, '']] }),
    },
  },
  stalker: {
    from: 4,
    base: [0.05, 0.09, 0.13, 0.17],
    perSearch: 0.07,
    max: 0.6,
    warn: 7,
    misses: 3,
    safe: { bedroom: 6 },
    by: {
      a: visits('a'),
      b: visits('b'),
    },
  },
  theme: { box: 'rgba(12, 12, 10, 0.9)', edge: '#7d7a66', plate: '#d9d2b0', ink: '#17150c', text: '#eee9d6' },

  items: [
    { id: 'camcorder', name: 'item.camcorder', desc: 'item.camcorder.d', icon: 'M3 8h12v9H3z M15 11l6-3v9l-6-3 M6 8V6h5v2' },
    { id: 'bulb', name: 'item.bulb', desc: 'item.bulb.d', icon: 'M9 14a5 5 0 1 1 6 0v3H9z M10 20h4' },
    { id: 'screws', name: 'item.screws', desc: 'item.screws.d', icon: 'M7 4h4 M9 4v15l-1 2 M14 8h4 M16 8v11l-1 2' },
    { id: 'fur', name: 'item.fur', desc: 'item.fur.d', key: true, icon: 'M4 9h13v5H4z M17 11h4 M6 14v4 M9 14v5 M12 14v4 M15 14v5' },
    { id: 'leash', name: 'item.leash', desc: 'item.leash.d', key: true, icon: 'M5 4a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M7 9c4 3 3 8 8 9 M15 16h4v4h-4z' },
    { id: 'fur2', name: 'item.fur2', desc: 'item.fur2.d', key: true, icon: 'M5 20V8 M9 20V5 M13 20V7 M17 20V4 M3 20h17' },
    { id: 'claw', name: 'item.claw', desc: 'item.claw.d', key: true, route: 'a', icon: 'M7 4c8 2 11 8 10 16c-2-6-6-9-11-10z M9 8c4 1 6 4 7 8' },
    { id: 'board', name: 'item.board', desc: 'item.board.d', key: true, route: 'a', icon: 'M3 8h18v8H3z M8 8v2 M11 8v2 M14 8v2 M8 16v-2 M11 16v-2 M14 16v-2' },
    { id: 'bowl', name: 'item.bowl', desc: 'item.bowl.d', key: true, route: 'a', icon: 'M3 10h18l-3 8H6z M8 10l1 3 M14 10l2 4' },
    { id: 'spoon', name: 'item.spoon', desc: 'item.spoon.d', key: true, route: 'b', icon: 'M8 3a3 4 0 1 0 0 8a3 4 0 1 0 0-8 M9 11c1 3 4 3 5 6l2 4' },
    { id: 'shirt', name: 'item.shirt', desc: 'item.shirt.d', key: true, route: 'b', icon: 'M8 4l4 2 4-2 6 5-3 3-2-2v10H7V10l-2 2-3-3z' },
    { id: 'tape', name: 'item.tape', desc: 'item.tape.d', key: true, route: 'b', icon: 'M3 6h18v12H3z M8 12a1.5 1.5 0 1 0 0 .1 M16 12a1.5 1.5 0 1 0 0 .1 M8 15h8' },
  ],

  scenes: [
    {
      id: 'porch',
      name: 'scene.porch',
      art: room('porch', [{ if: upTo(2), file: 'porch-duke' }, { if: both(A, day(5)), file: 'porch-a5' }]),
      exits: [{ to: 'living', side: 'left' }],
      hotspots: [
        spot('chair', [58, 32, 23, 39], [{ if: upTo(3), do: say('chair.day') }, { do: say('chair.night') }]),
        spot('lamp', [47, 3.5, 8, 10], [
          { if: both(day(1), no('flag:lit'), 'item:bulb'), do: [...say('lamp.fix'), { set: 'lit' }] },
          { if: both(day(1), no('flag:lit')), do: say('lamp.dead') },
          { do: say('lamp.ok') },
        ]),
        spot('field', [74, 38, 26, 32], [{ if: upTo(2), do: say('field.day') }, { if: day(3), do: say('field.3') }, { do: say('field.night') }]),
        spot('hatch', [1.5, 57, 14, 19], [
          ...job(7, 'hatch', 'hatch', B),
          { if: upTo(2), do: say('hatch.duke') },
          { do: [...say('hatch.open'), { go: 'under' }] },
        ]),
        pet('duke', [43, 58, 24, 18], 'duke.porch', upTo(2)),
        pet('it', [33, 37, 24, 56], 'it.a5', both(A, day(5))),
      ],
    },
    {
      id: 'living',
      name: 'scene.living',
      art: room('living', [{ if: upTo(2), file: 'living-duke' }, { if: day(4), file: 'living-it4' }]),
      exits: [
        { to: 'kitchen', side: 'left' },
        { to: 'porch', side: 'right' },
      ],
      hotspots: [
        spot('boxes', [0, 51, 32, 45], [
          { if: both(day(1), no('item:bulb')), do: [...say('box.bulb'), { give: 'bulb' }] },
          { if: no('item:fur'), do: [search, ...say('box.brush'), { give: 'fur' }] },
          { if: day(3), do: say('box.deed') },
          { do: [search, ...say('box.none')] },
        ]),
        spot('phone', [64, 52, 15, 9], [
          { if: both(B, day(7), no('item:tape')), do: [search, ...say('phone.tape'), { give: 'tape' }] },
          ...job(5, 'phone', 'phone', B),
          { if: upTo(4), do: say('phone.ok') },
          { do: say('phone.late') },
        ]),
        spot('dogbed', [45.5, 72, 27, 17.5], [
          { if: both(from(4), no('item:fur2')), do: [search, ...say('dogbed.fur2'), { give: 'fur2' }] },
          { if: upTo(2), do: say('dogbed.duke') },
          { if: day(3), do: say('dogbed.empty') },
          { do: say('dogbed.late') },
        ]),
        spot('tv', [39.5, 43.5, 15, 18.5], look('tv')),
        spot('door', [85.5, 12.5, 14.5, 65], [{ do: [{ go: 'bedroom' }] }]),
        pet('it', [52, 52, 13, 22], 'it.4', day(4)),
      ],
    },
    {
      id: 'kitchen',
      name: 'scene.kitchen',
      art: room('kitchen', [{ if: upTo(2), file: 'kitchen-duke' }, { if: both(A, day(7)), file: 'kitchen-a7' }, { if: both(B, day(5)), file: 'kitchen-b5' }, { if: both(B, day(7)), file: 'kitchen-b7' }, { if: both(A, day(5), no('solved:screen'), no('flag:rough')), file: 'kitchen-torn' }]),
      exits: [
        { to: 'yard', side: 'left' },
        { to: 'living', side: 'right' },
      ],
      hotspots: [
        spot('fusebox', [81, 11.5, 11, 20], [...job(2, 'fuse', 'fuse'), { do: say('fuse.before') }]),
        spot('drawer', [45, 47, 15, 7.5], [
          { if: both(day(4), no('item:screws')), do: [search, ...say('drawer.screws'), { give: 'screws' }] },
          { do: [search, ...say('drawer.none')] },
        ]),
        spot('table', [16, 55, 36, 44], [
          { if: both(B, from(5), no('item:spoon')), do: [search, ...say('table.spoon'), { give: 'spoon' }] },
          { do: say('table.look') },
        ]),
        spot('bowl', [75, 81, 11.5, 10], [
          { if: both(A, day(7), no('item:bowl')), do: [search, ...say('bowl.take'), { give: 'bowl' }] },
          { if: upTo(2), do: say('bowl.duke') },
          { if: day(3), do: say('bowl.full') },
          { do: say('bowl.late') },
        ]),
        spot('backdoor', [5, 9, 17, 42], [
          { if: both(day(4), no('flag:latched'), 'item:screws'), do: [...say('back.fix'), { set: 'latched' }] },
          { if: both(day(4), no('flag:latched')), do: say('back.broken') },
          ...job(5, 'screen', 'screen', A),
          { do: say('back.ok') },
        ]),
        spot('mesh', [7, 52, 14.5, 17], [{ do: [search, ...say('mesh.claw'), { give: 'claw' }] }], both(A, from(5), no('item:claw'))),
        spot('frame', [22.5, 8, 4, 46], [{ if: day(5), do: say('frame.5') }, { if: day(6), do: say('frame.6') }, { do: say('frame.7') }], both(B, from(5))),
        spot('bin', [88.5, 65.5, 11.5, 28.5], [{ if: both(A, day(7)), do: [search, ...say('bin.receipt')] }, { do: [search, ...say('bin.none')] }]),
        pet('duke', [55, 58, 20, 22], 'duke.kitchen', upTo(2)),
        pet('it', [52, 64, 22, 17], 'it.a7', both(A, day(7))),
        pet('it5', [22, 34, 22, 21], 'it.b5', both(B, day(5))),
        pet('it7', [40, 66, 16, 16], 'it.b7', both(B, day(7))),
      ],
    },
    {
      id: 'bedroom',
      name: 'scene.bedroom',
      art: room('bedroom', [{ if: upTo(2), file: 'bedroom-duke' }, { if: both(B, day(6)), file: 'bedroom-b6' }]),
      exits: [{ to: 'living', side: 'left' }],
      hotspots: [
        spot('bed', [16, 44, 48, 48], bed),
        spot('wardrobe', [71, 17, 25, 61], [{ if: both(B, from(6)), do: [search, ...say('ward.b')] }, { do: [search, ...say('ward.none')] }]),
        spot('knob', [9, 64, 10, 14], [...job(6, 'knob', 'knob', B), { do: say('knob.ok') }]),
        spot('shirt', [26, 54, 20, 26], [{ do: [search, ...say('shirt.take'), { give: 'shirt' }] }], both(B, from(6), no('item:shirt'))),
        pet('duke', [64, 71, 18, 17], 'duke.bedroom', upTo(2)),
        pet('it', [61, 60, 10, 24], 'it.b6', both(B, day(6))),
      ],
    },
    {
      id: 'yard',
      name: 'scene.yard',
      art: room('yard', [{ if: both(A, day(6)), file: 'yard-a6' }, { if: both(day(3), no('item:leash')), file: 'cg-gone' }]),
      exits: [{ to: 'kitchen', side: 'right' }],
      hotspots: [
        spot('fence', [0, 40, 25, 34], [...job(3, 'fence', 'fence'), { do: say('fence.before') }]),
        spot('post', [28.5, 40, 6, 38], look('post')),
        spot('kennel', [43, 47, 20, 21], [
          ...job(6, 'kennel', 'kennel', A),
          { if: upTo(2), do: say('kennel.duke') },
          { if: day(3), do: say('kennel.empty') },
          { do: say('kennel.late') },
        ]),
        spot('splinters', [43, 69, 20, 10], [{ do: [search, ...say('board.take'), { give: 'board' }] }], both(A, from(6), no('item:board'))),
        spot('leash', [66, 78, 16, 10], [{ do: [...say('leash.take'), { give: 'leash' }] }], both(day(3), no('item:leash'))),
        spot('barndoor', [54, 16, 36, 31], [
          ...job(7, 'latch', 'latch', A).slice(0, 1),
          { if: both(day(7), A, 'flag:rough'), do: say('latch.patched') },
          { if: 'solved:latch', do: say('latch.good') },
          { if: 'solved:fence', do: [...say('barn.in'), { go: 'barn' }] },
          { do: say('barn.locked') },
        ]),
        pet('it', [63, 50, 24, 28], 'it.a6', both(A, day(6))),
      ],
    },
    {
      id: 'barn',
      name: 'scene.barn',
      art: room('barn'),
      exits: [{ to: 'yard', side: 'left' }],
      hotspots: [
        spot('hay', [32, 63, 34, 23], [{ if: both(A, from(6)), do: [search, ...say('hay.nest.1', 'hay.nest.2')] }, { do: [search, ...say('hay.none')] }]),
        spot('tools', [72, 16, 27, 29], look('tools')),
      ],
    },
    {
      id: 'under',
      name: 'scene.under',
      art: room('under'),
      exits: [{ to: 'porch', side: 'right' }],
      hotspots: [spot('dirt', [26, 55, 40, 26], [{ if: both(B, from(6)), do: [search, ...say('dirt.nest.1', 'dirt.nest.2')] }, { do: [search, ...say('dirt.none')] }])],
    },
  ],

  puzzles: [
    { id: 'fuse', kind: 'order', name: 'fuse.name', prompt: 'fuse.prompt', cards: ['fuse.c1', 'fuse.c2', 'fuse.c3', 'fuse.c4', 'fuse.c5'], solved: [{ sfx: 'lock' }, ...say('fuse.done')] },
    { id: 'fence', kind: 'code', name: 'fence.name', prompt: 'fence.prompt', answer: '4172', solved: [{ sfx: 'lock' }, ...say('fence.done.1', 'fence.done.2')] },
    { id: 'screen', kind: 'pieces', name: 'screen.name', prompt: 'screen.prompt', art: 'screen.webp', cols: 3, rows: 3, route: 'a', solved: say('screen.done') },
    { id: 'kennel', kind: 'order', name: 'kennel.name', prompt: 'kennel.prompt', cards: ['kennel.c1', 'kennel.c2', 'kennel.c3', 'kennel.c4', 'kennel.c5'], route: 'a', solved: say('kennel.done') },
    { id: 'latch', kind: 'code', name: 'latch.name', prompt: 'latch.prompt', answer: '0915', route: 'a', solved: [{ sfx: 'lock' }, ...say('latch.done')] },
    { id: 'phone', kind: 'order', name: 'phone.name', prompt: 'phone.prompt', cards: ['phone.c1', 'phone.c2', 'phone.c3', 'phone.c4'], route: 'b', solved: say('phone.done') },
    { id: 'knob', kind: 'pieces', name: 'knob.name', prompt: 'knob.prompt', art: 'knob.webp', cols: 3, rows: 2, route: 'b', solved: [{ sfx: 'lock' }, ...say('knob.done')] },
    { id: 'hatch', kind: 'code', name: 'hatch.name', prompt: 'hatch.prompt', answer: '3147', route: 'b', solved: [{ sfx: 'lock' }, ...say('hatch.done')] },
  ],
  deadlines: [],

  // The last miss, per route: what came for him, and what happened.
  overs: {
    a: { art: 'qte-a-tap-2.webp', lines: ['over.card', 'end.over.1', 'end.over.2'] },
    b: { art: 'qte-b-hold-2.webp', lines: ['over.card', 'end.over.1', 'end.over.2'] },
  },
  endings: {
    ...endingsOf('a'),
    gameover: { title: 'end.over', lines: ['end.over.1', 'end.over.2'] },
  },
  text,
};

export default game;
