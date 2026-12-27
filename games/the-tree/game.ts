// Tape 13: The Tree. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// One night in five parts (`nights` without a clock). The blessing is one recording, played at ten, midnight, two and before light.
// The demon is one cut-out (`tree`) in the bedroom; its three frames are full stills (`tree-*`, `last-*`) that differ in the face alone.
import type { Cond, Game, Hotspot, Option, Pick, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const as = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: `who.${who}` }));
const pruitt = as('pruitt');
const tape = as('tape');
const ray = as('ray');
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
const bare: Step = { cg: null };
const creak: Step = { sfx: 'sting' };
const over = (id: string): Step[] => [cg(`over-${id}`), ...say(`ov.${id}`), { end: 'gameover', over: id }];
const opt = (text: string, then: Step[]): Option => ({ text, then });
const all = (...c: Cond[]): Cond => ({ all: c });
const no = (c: Cond): Cond => ({ not: c });
const [N1, N2, N3, N5] = ['night:1', 'night:2', 'night:3', 'night:5'];
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
const look = (id: string, at: Hotspot['at'], line: string, show?: Cond): Hotspot => spot(id, at, [{ do: say(line) }], show);
const way = (to: string, at: Hotspot['at'], rules: Rule[] = [{ do: [{ go: to }] }], show?: Cond): Hotspot => ({ id: `go-${to}`, name: `go.${to}`, at, rules, show });

/** Its lips moving: the first two frames going round. */
const praying = (room: 'tree' | 'last'): Step => ({ cg: `${room}-1.webp`, drawn: true, frames: [`${room}-2.webp`, `${room}-1.webp`, `${room}-2.webp`, `${room}-1.webp`, `${room}-1.webp`], every: 420, loop: true });
const AIR: Pick = ['a-1.ogg', 'a-2.ogg', 'a-3.ogg', 'a-4.ogg', 'a-5.ogg', 'a-2.ogg'];

// ---- ten o'clock ------------------------------------------------------------------------
const asked = (line: string): Step[] => [...say(line), ...pruitt('v1.3', 'v1.4', 'v1.5'), ...say('a.price'), { give: 'wood' }, { give: 'lighter' }];
const firstAmen: Step[] = [{ sfx: 'click' }, cg('cg-curtain'), ...say('a.amen'), { sleep: true }];
const bedtime: Step[] = [
  ...say('a.empty'), { sfx: 'click' }, ...tape('v2.1', 'v2.2'), ...say('a.wait'),
  { choice: [opt('opt.amen', firstAmen), opt('a.opt.quiet', [...say('a.quiet'), ...tape('v2.2'), { choice: [opt('opt.amen', firstAmen)] }])] },
];

// ---- midnight ------------------------------------------------------------------------------
const window: Step[] = [
  cg('cg-field'), ...say('b.window', 'b.turn'), creak,
  praying('tree'), ...say('b.tree', 'b.tree2'), bare, { set: 'seen' },
];
const escape: Step[] = [
  ...say('b.door'), creak, { sfx: 'click' }, ...tape('v2.2'), ...say('b.gap'),
  { mark: true },
  { choice: [
    opt('b.opt.touch', over('touch')),
    opt('opt.amen', [cg('tree-1'), ...say('b.amen', 'b.out'), bare, { sfx: 'door' }, { go: 'hall' }, { sleep: true }]),
  ] },
];

// ---- two o'clock ----------------------------------------------------------------------------
const voices: Step[] = [
  { go: 'hall' }, { set: 'voices' }, creak, ...say('c.voices'), ...tape('v2.2'),
  { choice: [opt('opt.amen', say('c.amen'))] },
];
const four: Step[] = [
  { mark: true }, ...say('c.four'),
  { choice: [opt('c.opt.stay', []), opt('c.opt.sleep', over('sleep'))] },
];

// ---- four o'clock -----------------------------------------------------------------------------
const outside: Step[] = [
  { sfx: 'door' }, ...say('d.back'),
  cg('cg-sky-1'), ...say('d.sky', 'd.sky2'), cg('cg-sky-2'), ...say('d.sky3'),
  { mark: true },
  { choice: [
    opt('d.opt.run', over('run')),
    opt('d.opt.in', [bare, { sfx: 'door' }, ...say('d.in'), cg('cg-bud'), ...say('d.bud', 'd.burn'), bare, { sleep: true }]),
  ] },
];

// ---- morning ------------------------------------------------------------------------------------
const answered: Step[] = [cg('last-3'), ...say('e.4'), ...ray('v3.1'), cg('last-1'), ...say('e.5'), { sleep: true }];
const morning: Step[] = [
  { mark: true }, cg('bedroom'), ...say('z.1'),
  cg('cg-row'), ...say('z.2'),
  cg('cg-house'), ...say('z.3'), ...pruitt('v1.1'),
  cg('cg-hand'), ...say('z.4'),
  { cg: 'tree-1.webp', drawn: true, frames: ['tree-2.webp', 'tree-1.webp', 'tree-2.webp', 'tree-1.webp', 'tree-1.webp', 'tree-3.webp'], every: 900 }, ...tape('v2.2'),
  { end: true },
];

const game: Game = {
  id: 'the-tree',
  rev: 1,
  tapeNo: 13,
  extra: 1,
  minutes: 35,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  difficulty: 'story',
  oneEnding: true,
  cover: 'cover.webp',
  start: 'entry',
  cuts: true,
  intro: [
    { mark: true },
    cg('cg-house'), ...say('a.1', 'a.2'), { sfx: 'door' }, bare,
    ...pruitt('v1.1'), ...say('a.3', 'a.4'), ...pruitt('v1.2'),
    { choice: [opt('a.opt.no', asked('a.no')), opt('a.opt.yes', asked('a.yes'))] },
  ],
  nights: {
    count: 6,
    forced: [],
    labels: ['time.1', 'time.2', 'time.3', 'time.4', 'time.5', 'time.6'],
    wake: [
      [{ mark: true }, { go: 'room' }, cg('cg-curtain'), ...say('b.1', 'b.2'), bare],
      [{ mark: true }, { go: 'entry' }, ...say('c.1')],
      [{ mark: true }, { sfx: 'lock' }, { go: 'kitchen' }, ...say('d.1', 'd.2', 'd.3'), { sfx: 'click' }, ...pruitt('v1.1', 'v1.2'), ...say('d.4')],
      [{ mark: true }, cg('cg-stairs'), ...say('e.1'), { go: 'room' }, bare, ...say('e.2')],
      morning,
    ],
  },
  audio: {
    bed: [],
    music: 0.5,
    sfx: { sting: ['s-creak.ogg', 0.8], door: ['s-door.ogg', 0.7] },
    voice: {
      'who.pruitt|v1.1': ['v1-1', 1], 'who.pruitt|v1.2': ['v1-2', 1], 'who.pruitt|v1.3': ['v1-3', 1],
      'who.pruitt|v1.4': ['v1-4', 1], 'who.pruitt|v1.5': ['v1-5', 1],
      'who.tape|v2.1': ['v2-1', 1], 'who.tape|v2.2': ['v2-2', 1], 'who.ray|v3.1': ['v3-1', 1],
    },
  },
  theme: { box: 'rgba(18, 13, 9, 0.9)', edge: '#8a6a3c', plate: '#cdb489', ink: '#1a120b', text: '#ede4d3' },
  items: [
    { id: 'wood', name: 'it.wood', desc: ['it.wood.d', 'it.wood.d', 'it.wood.d', 'it.wood.d2', 'it.wood.d3', 'it.wood.d3'], icon: 'M5 19L16 8l3 1-1 3L8 21z M9 16l5-5 M16 8l1-4' },
    { id: 'lighter', name: 'it.lighter', desc: 'it.lighter.d', icon: 'M7 10h9v11H7z M7 10V6h6v4 M17 6c2 1 2 3 0 4-2-1-2-3 0-4z' },
    { id: 'key', name: 'it.key', desc: 'it.key.d', icon: 'M7 8a3 3 0 1 0 0.1 0z M10 11h11 M17 11v4 M20 11v3' },
    { id: 'letter', name: 'it.letter', desc: 'it.letter.d', icon: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h4' },
    { id: 'kitchen', name: 'it.kitchen', desc: 'it.kitchen.d', icon: 'M12 3a4 4 0 1 0 0.1 0z M12 11v10 M12 16h5 M12 20h5' },
  ],

  scenes: [
    {
      id: 'entry', name: 'scene.entry', art: 'entry.webp', music: AIR, exits: [],
      hotspots: [
        spot('front', [35, 34, 12.5, 31], [{ if: N1, do: say('l.front') }, { do: say('l.front2') }]),
        { ...spot('key', [45.6, 36, 12.4, 16.5], [{ do: [{ give: 'key' }, { sfx: 'pick' }, ...say('it.key.d')] }], all(N1, no('item:key'))), name: 'it.key' },
        look('heater', [26, 58, 12.5, 16.5], 'l.heater'),
        look('coat', [28, 39, 12.5, 18], 'l.coat'),
        spot('kitchen', [58, 27, 12.5, 49], [
          { if: N1, do: say('l.kitchen') },
          { if: 'item:kitchen', do: [{ sleep: true }] },
          { do: say('c.kitchen') },
        ]),
        way('living', [14, 82.5, 22, 16.5]),
        way('hall', [66, 82.5, 22, 16.5], [
          { if: all(N1, no('item:key')), do: say('a.need.key') },
          { if: all(N1, no('flag:signed')), do: say('a.need.book') },
          { if: all(N3, no('flag:ridges')), do: [{ go: 'hall' }, { set: 'ridges' }, creak, ...say('c.hall')] },
          { do: [{ go: 'hall' }] },
        ]),
      ],
    },
    {
      id: 'living', name: 'scene.living', art: 'living.webp', music: AIR, exits: [],
      hotspots: [
        spot('book', [23, 47, 12.5, 16.5], [
          { if: all(N1, no('flag:signed')), do: [cg('cg-book'), ...say('a.book'), bare, { set: 'signed' }, { sfx: 'pick' }] },
          { if: N1, do: say('a.book') },
          { if: no('solved:sky'), do: [...say('c.fell'), { puzzle: 'sky' }] },
          { do: [cg('cg-book'), ...say('c.book', 'c.holt'), bare, { set: 'holt' }] },
        ]),
        spot('chart', [10, 24, 12.5, 20], [{ do: say('c.chart') }], N1),
        look('photos', [78, 22, 12.5, 19], 'l.photos'),
        look('sofa', [14, 64, 19, 22], 'l.sofa'),
        look('tv', [69, 53, 18, 31], 'l.tv'),
        way('entry', [40, 82.5, 22, 16.5]),
      ],
    },
    {
      id: 'hall', name: 'scene.hall', art: [{ if: 'flag:voices', file: 'hall-b.webp' }, { file: 'hall.webp' }], music: AIR, exits: [],
      hotspots: [
        look('doors', [15, 18, 12.5, 40], 'l.doors'),
        look('runner', [42, 64, 16, 18], 'l.runner'),
        way('room', [43.5, 36, 13, 25], [
          { if: N1, do: [{ sfx: 'lock' }, { go: 'room' }, ...say('a.room')] },
          { if: 'flag:voices', do: say('c.closed') },
          { do: four },
        ]),
        way('bags', [74, 8, 13, 72], [
          { if: N1, do: say('l.doors') },
          { if: no('flag:bags'), do: [{ sfx: 'door' }, { go: 'bags' }, { set: 'bags' }, ...say('c.bags')] },
          { do: [{ go: 'bags' }] },
        ]),
        way('entry', [4, 70, 24, 24]),
      ],
    },
    {
      id: 'room', name: 'scene.room', art: ['bedroom.webp', 'bedroom-dark.webp', 'bedroom-dark.webp', 'bedroom-dark.webp', 'room-b.webp', 'bedroom.webp'], music: AIR, exits: [],
      hotspots: [
        { ...spot('tree', [22.97, 5, 48.07, 90], [
          { if: N5, do: [praying('last'), ...say('l.tree'), bare] },
          { do: [praying('tree'), ...say('l.tree'), bare] },
        ], { any: ['flag:seen', N5] }), art: 'tree.webp', light: { from: 'right', level: 0.85 } },
        spot('window', [42, 31, 13, 33], [{ do: window }], all(N2, no('flag:seen'))),
        spot('player', [54, 50, 12.5, 16.5], [
          { if: N1, do: bedtime },
          { do: say('l.player') },
        ], no(N5)),
        look('wardrobe', [16, 33, 15, 45], 'l.wardrobe', no(N5)),
        look('slippers', [56, 67, 12.5, 16.5], 'l.slippers', N2),
        look('branch', [16, 4, 16, 16.5], 'l.branch', N5),
        spot('bed', [70, 56, 18, 28], [
          { if: N5, do: [...say('e.3'), { sfx: 'click' }, { mark: true }, ...tape('v2.2'), { puzzle: 'hold' }] },
          { do: say('l.bed') },
        ]),
        way('hall', [0, 34, 12.5, 50], [
          { if: N1, do: [{ go: 'hall' }] },
          { if: no('flag:seen'), do: say('b.look') },
          { do: escape },
        ], no(N5)),
      ],
    },
    {
      id: 'bags', name: 'scene.bags', art: 'bags.webp', music: AIR, exits: [],
      hotspots: [
        spot('bags', [13, 62, 48, 21], [{ if: no('solved:bags'), do: [{ puzzle: 'bags' }] }, { do: say('c.sorted') }]),
        spot('lock', [61.5, 60, 13, 16.5], [
          { if: 'solved:lock', do: say('it.letter.d') },
          { if: no('flag:holt'), do: say('c.lock') },
          { do: [{ puzzle: 'lock' }] },
        ], 'solved:bags'),
        way('hall', [38, 82.5, 24, 16.5], [
          { if: all('item:kitchen', no('flag:voices')), do: voices },
          { do: [{ go: 'hall' }] },
        ]),
      ],
    },
    {
      id: 'kitchen', name: 'scene.kitchen', art: 'kitchen-b.webp', music: AIR, exits: [],
      hotspots: [
        spot('pruitt', [36, 48, 18, 34], [{ do: [...say('d.3'), { sfx: 'click' }, ...pruitt('v1.3')] }]),
        look('stove', [1, 56, 24, 38], 'l.stove'),
        spot('back', [47, 30, 13, 17.5], [{ do: outside }]),
      ],
    },
  ],

  puzzles: [
    { id: 'sky', name: 'pz.sky', prompt: 'pz.sky.p', kind: 'spot', art: ['spot-chart.webp', 'spot-sky.webp'], labels: ['pz.sky.a', 'pz.sky.b'], done: 'pz.sky.done',
      diffs: [
        { at: [47, 58.7, 10, 14], note: 'pz.sky.2' },
        { at: [74, 76.5, 13, 14.5], note: 'pz.sky.1' },
      ],
      solved: say('c.chart2') },
    { id: 'bags', name: 'pz.bags', prompt: 'pz.bags.p', kind: 'order', cards: ['pz.bags.1', 'pz.bags.2', 'pz.bags.3', 'pz.bags.4', 'pz.bags.5'], solved: say('c.sorted') },
    { id: 'lock', name: 'pz.lock', prompt: 'pz.lock.p', kind: 'code', answer: '1122', near: { '1121': 'pz.lock.near' },
      solved: [{ sfx: 'lock' }, cg('cg-case'), ...say('c.open'), { give: 'letter' }, { give: 'kitchen' }, { sfx: 'pick' }, bare] },
    { id: 'hold', name: 'pz.hold', prompt: 'pz.hold.p', kind: 'hold', ms: 14000, art: ['near-1.webp', 'near-2.webp', 'near-3.webp'], sound: 'sting',
      button: 'pz.hold.b', slip: 'pz.hold.slip', lines: ['e.hold.1', 'e.hold.2', 'e.hold.3'],
      solved: answered, fail: over('answer') },
  ],

  deadlines: [],

  overs: {
    touch: { art: 'over-touch.webp', lines: ['ov.touch.c'] },
    sleep: { art: 'over-sleep.webp', lines: ['ov.sleep.c'] },
    run: { art: 'over-run.webp', lines: ['ov.run.c'] },
    answer: { art: 'over-answer.webp', lines: ['ov.answer.c'] },
  },

  endings: {
    good: { title: 'end.title', lines: ['end.1'], art: 'cg-book.webp' },
    gameover: { title: 'over.title', lines: ['ov.sleep.c'] },
  },
  text,
};

export default game;
