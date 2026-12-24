// Tape 12: Stand Here. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// One night in three rounds (`nights` without a clock): side A by the markers, side B off the markers, and after the tape.
// Mr. Lane is one cut-out (`stand`) in front of empty rooms, at one size with one face; the event pictures have him painted in.
// Round 2 speaks as soon as a room is entered. The two dangerous asks (sky, water) and the last marker are plain choices.
import type { Cond, Game, Hotspot, Option, Pick, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const as = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: `who.${who}` }));
const lane = as('lane');
const tape = as('tape');
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
const bare: Step = { cg: null };
const over = (id: string): Step[] => [cg(`over-${id}`), { end: 'gameover', over: id }];
const opt = (text: string, then: Step[]): Option => ({ text, then });
const all = (...c: Cond[]): Cond => ({ all: c });
const no = (c: Cond): Cond => ({ not: c });
const [A, B, C] = ['night:1', 'night:2', 'night:3'];
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
/** Mr. Lane: one cut-out, one size and one height in every room. `x` is the middle of him, 0 to 1. */
const stand = (x: number, from: 'left' | 'right' | 'top', level: number, rules: Rule[], show?: Cond): Hotspot => ({
  ...spot('lane', [x * 100 - 8.06, 19.17, 16.12, 65], rules, show), art: 'lane.webp', light: { from, level },
});
/** One line on side A, another on side B. */
const two = (a: string, b: string): Rule[] => [{ if: A, do: say(a) }, { do: say(b) }];
const talk = (a: string, b: string): Rule[] => [{ if: A, do: lane(a) }, { do: lane(b) }];

/** Rain and a clock on side A, rain alone on side B, only a turning reel after that. */
const AIR: Pick = ['a-rain-clock.ogg', 'a-rain.ogg', 'a-reel.ogg'];

// ---- side B speaks when a room is entered for the first time -------------------------
const sky: Step[] = [
  ...tape('b.cup.tape.1'),
  ...say('b.cup.1'),
  ...lane('b.cup.lane.1'),
  { mark: true },
  ...tape('b.cup.tape.2'),
  { choice: [opt('b.cup.opt.up', [cg('cg-sky'), ...say('ov.sky'), ...over('sky')]), opt('b.cup.opt.down', [...say('b.cup.down'), { set: 'bcup' }, { go: 'nursery' }])] },
];
const well: Step[] = [
  ...tape('b.cis.tape.1'),
  cg('cg-water-2'),
  ...say('b.cis.1', 'b.cis.2'),
  { mark: true },
  ...tape('b.cis.tape.2'),
  { choice: [opt('b.cis.opt.near', [...say('ov.well'), ...over('well')]), opt('b.cis.opt.off', [cg('cg-dark'), ...say('b.cis.off'), bare, { set: 'bcis' }, { go: 'hall' }])] },
];
const enterB: Record<string, Step[]> = {
  hall: [],
  parlour: [...tape('b.par.tape'), ...say('b.par.1'), ...lane('b.par.lane.1')],
  dining: [...tape('b.din.tape')],
  chart: [...tape('b.cha.tape'), ...say('b.cha.1')],
  nursery: [...tape('b.nur.tape'), ...say('b.nur.1')],
  cupola: sky,
  cistern: well,
};
const go = (to: string): Rule[] => [
  { if: all(A, no('item:player')), do: say('a.first') },
  { if: all(B, no(`flag:in-${to}`)), do: [{ go: to }, { set: `in-${to}` }, ...(enterB[to] ?? [])] },
  { do: [{ go: to }] },
];
const way = (to: string, at: Hotspot['at'], rules: Rule[] = go(to), show?: Cond): Hotspot => ({ id: `go-${to}`, name: `go.${to}`, at, rules, show });

/** The marker of stop `n`: side A in the order of the tape, then the tape's words of side B again. */
const marker = (n: number, at: Hotspot['at'], a: Step[], again: string): Hotspot =>
  spot('mark', at, [
    ...(n > 1 ? [{ if: all(A, no(`flag:a${n - 1}`)), do: say('a.order') }] : [{ if: all(A, no('item:player')), do: say('a.first') }]),
    { if: all(A, no(`flag:a${n}`)), do: [{ sfx: 'click' }, ...a, { set: `a${n}` }] },
    { if: A, do: say('a.heard') },
    { do: tape(again) },
  ], no(C));

const doneB: Cond = all('solved:guest', 'flag:bpar', 'solved:spot', 'flag:bcha', 'item:plan', 'flag:bcup', 'flag:bcis');

// ---- the kitchen ends round 1 and round 2 ---------------------------------------------
const kitchen: Rule[] = [
  { if: all(A, no('flag:a7')), do: say('a.kit.closed') },
  { if: A, do: [...say('a.kit.1'), ...lane('a.kit.lane.1'), { sfx: 'door' }, { go: 'kitchen' }, ...say('a.kit.2', 'a.kit.3'), { sfx: 'click' }, { sleep: true }] },
  { if: all(B, no(doneB)), do: say('b.kit.early') },
  {
    if: B,
    do: [
      { sfx: 'door' }, { go: 'kitchen' }, ...say('b.kit.1'), { give: 'letter' }, { sfx: 'pick' },
      cg('cg-letter'), ...say('b.letter.1', 'b.letter.2'), bare, ...say('b.kit.2'), ...tape('b.kit.tape'), { sleep: true },
    ],
  },
  { do: [{ go: 'kitchen' }] },
];

// ---- round 3 -----------------------------------------------------------------------------
const ending: Step[] = [
  ...say('c.eyes.done'), { sfx: 'door' },
  cg('cg-dawn'), ...say('e.1'),
  cg('cg-road'), ...say('e.2'),
  cg('cg-home'), ...say('e.3', 'e.4'),
  ...tape('e.tape.1'),
  cg('end-nora'), ...tape('e.tape.2'),
  { end: true },
];
const lastHall: Step[] = [
  ...say('c.hall.1'), ...tape('c.hall.tape'), ...lane('c.hall.lane'),
  { mark: true },
  {
    choice: [
      opt('c.hall.opt.front', [...say('ov.door'), ...over('door')]),
      opt('c.hall.opt.back', [cg('hold-1'), ...say('c.hall.back'), { puzzle: 'eyes' }]),
    ],
  },
];
/** After the tape a room says its lines once. */
const enterC = (to: string, steps: Step[], rest: Rule[]): Rule[] => [
  { if: all(C, no(`flag:c-${to}`)), do: [{ go: to }, { set: `c-${to}` }, ...steps] },
  ...rest,
];
const toDining = enterC('dining', [...say('c.din.1'), ...tape('c.din.tape')], go('dining'));
const toParlour = enterC('parlour', [...say('c.par.1'), ...lane('c.par.lane'), ...tape('c.par.tape')], go('parlour'));
const toHall = enterC('hall', lastHall, go('hall'));

const game: Game = {
  id: 'stand-here',
  rev: 1,
  tapeNo: 12,
  minutes: 40,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  difficulty: 'story',
  oneEnding: true,
  cover: 'cover.webp',
  start: 'hall',
  cuts: true,
  intro: [
    { mark: true },
    cg('cg-arrive'), ...say('in.1', 'in.2'), { sfx: 'door' }, ...say('in.3'), bare,
    ...lane('in.lane.1'), ...say('in.4', 'in.5'), ...lane('in.lane.2'), ...say('in.6'),
  ],
  nights: {
    count: 3,
    forced: [],
    labels: ['round.1', 'round.2', 'round.3'],
    wake: [
      [{ mark: true }, { go: 'hall' }, { set: 'in-hall' }, ...say('b.wake.1'), ...tape('b.hall.tape'), ...say('b.hall.1', 'b.wake.2')],
      [{ mark: true }, { go: 'kitchen' }, ...say('c.kit.1')],
    ],
  },
  audio: { bed: [], music: 0.45 },
  theme: { box: 'rgba(13, 17, 13, 0.9)', edge: '#a5834a', plate: '#d6c39a', ink: '#15180f', text: '#ece6d6' },

  items: [
    { id: 'player', name: 'it.player', desc: ['it.player.1', 'it.player.2', 'it.player.3'], icon: 'M3 6h18v12H3z M8 12a2 2 0 1 0 0.1 0z M16 12a2 2 0 1 0 0.1 0z M9 18l1-3h4l1 3' },
    { id: 'list', name: 'it.list', desc: ['it.list.1', 'it.list.2', 'it.list.2'], icon: 'M6 4h12v17H6z M10 2h4v4h-4z M9 11h6 M9 15h6' },
    { id: 'leaflet', name: 'it.leaflet', desc: 'it.leaflet.d', icon: 'M4 5l5 2 6-2 5 2v13l-5-2-6 2-5-2z M9 7v13 M15 5v13' },
    { id: 'key', name: 'it.key', desc: 'it.key.d', icon: 'M7 8a3 3 0 1 0 0.1 0z M10 11h11 M17 11v4 M20 11v3' },
    { id: 'plan', name: 'it.plan', desc: 'it.plan.d', icon: 'M4 5h16v14H4z M4 12h8 M12 5v14 M16 15a1 1 0 1 0 0.1 0z' },
    { id: 'letter', name: 'it.letter', desc: 'it.letter.d', icon: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h4' },
  ],

  scenes: [
    {
      id: 'hall', name: 'scene.hall', art: ['hall-1.webp', 'hall-2.webp', 'hall-3.webp'], music: AIR, exits: [],
      hotspots: [
        marker(1, [29, 83, 16, 16], [...tape('a.hall.tape.1', 'a.hall.tape.2'), ...say('a.hall.1')], 'b.hall.tape'),
        stand(0.27, 'right', 0.8, [{ do: lane('a.lane.hall') }], A),
        stand(0.6, 'right', 0.78, [{ do: lane('b.lane.hall') }], B),
        stand(0.4, 'right', 0.76, [{ do: lane('c.hall.lane') }], C),
        spot('desk', [68, 63, 22, 18], [
          { if: all(A, no('item:player')), do: [...say('a.desk.1', 'a.desk.2'), { give: 'player' }, { give: 'list' }, { give: 'leaflet' }, { sfx: 'pick' }] },
          { do: say('a.desk.after') },
        ], no(C)),
        spot('guestbook', [71, 46, 15, 17], [
          { if: A, do: say('a.guestbook') },
          { if: no('solved:guest'), do: [...say('b.guest.1'), { puzzle: 'guest' }] },
          { do: say('b.guest.after') },
        ], no(C)),
        spot('coat', [36, 30, 12, 40], two('a.coat', 'b.coat'), no(C)),
        spot('frontdoor', [48, 24, 18, 44], [{ do: say('a.frontdoor') }], A),
        spot('frontdoor', [45, 58, 13, 16], [{ do: say('b.frontdoor') }], B),
        spot('floor', [47, 83, 14, 16], [{ do: say('b.floor') }], B),
        way('nursery', [2, 10, 16, 60], undefined, no(C)),
        way('parlour', [78, 83, 22, 16], undefined, no(C)),
        way('cistern', [87, 28, 13, 34], [
          { if: all(A, no('item:key')), do: say('a.cis.locked') },
          { if: 'flag:bcis', do: say('b.cis.after') },
          ...go('cistern'),
        ], no(C)),
      ],
    },
    {
      id: 'parlour', name: 'scene.parlour', art: ['parlour-1.webp', 'parlour-2.webp', 'parlour-3.webp'], music: AIR, exits: [],
      hotspots: [
        marker(2, [29, 83, 16, 16], [...tape('a.par.tape.1'), ...say('a.par.1'), ...lane('a.par.lane.1', 'a.par.lane.2'), ...say('a.par.2')], 'b.par.tape'),
        stand(0.66, 'left', 0.8, [{ if: A, do: lane('a.lane.parlour') }, { if: B, do: lane('b.par.lane.1') }, { do: lane('c.par.lane') }]),
        spot('portrait', [41, 20, 16, 29], two('a.portrait', 'b.portrait'), no(C)),
        spot('ship', [2, 16, 14, 20], two('a.ship', 'b.ship'), no(C)),
        spot('armchair', [19, 49, 13, 24], two('a.armchair', 'b.armchair'), no(C)),
        spot('aside', [87, 10, 12, 46], [
          { if: 'flag:bpar', do: [{ go: 'parlourside' }] },
          { do: [...say('b.par.side.1'), { go: 'parlourside' }, ...say('b.par.side.2'), ...lane('b.par.lane.2'), { set: 'bpar' }] },
        ], B),
        way('hall', [16, 83, 13, 16], toHall),
        way('dining', [78, 83, 22, 16], undefined, no(C)),
      ],
    },
    {
      id: 'parlourside', name: 'scene.parlour', art: 'parlour-side.webp', music: AIR, exits: [],
      hotspots: [
        stand(0.34, 'right', 0.8, [{ do: lane('b.par.lane.2') }]),
        spot('portrait', [69, 2, 18, 58], [{ do: say('b.portrait') }]),
        spot('armchair', [47, 53, 12, 24], [{ do: say('b.armchair') }]),
        spot('back', [38, 83, 24, 16], [{ do: [{ go: 'parlour' }] }]),
      ],
    },
    {
      id: 'dining', name: 'scene.dining', art: ['dining-1.webp', 'dining-2.webp', 'dining-3.webp'], music: AIR, exits: [],
      hotspots: [
        marker(3, [29, 83, 16, 16], [...tape('a.din.tape.1'), ...say('a.din.1'), ...lane('a.din.lane.1')], 'b.din.tape'),
        stand(0.8, 'left', 0.74, [{ if: A, do: lane('a.lane.dining') }, { do: lane('b.lane.dining') }], no(C)),
        spot('table', [36, 50, 30, 22], [
          { if: A, do: say('a.table') },
          { if: no('solved:spot'), do: [...say('b.din.1'), { puzzle: 'spot' }] },
          { do: say('b.table') },
        ], no(C)),
        spot('sideboard', [1, 45, 22, 40], two('a.sideboard', 'b.sideboard'), no(C)),
        spot('aside', [87, 10, 13, 46], [{ do: [{ go: 'diningside' }] }], B),
        way('parlour', [16, 83, 13, 16], toParlour),
        way('chart', [78, 83, 22, 16], undefined, no(C)),
        way('kitchen', [87, 59, 13, 22], kitchen),
      ],
    },
    {
      id: 'diningside', name: 'scene.dining', art: 'dining-side.webp', music: AIR, exits: [],
      hotspots: [
        stand(0.1, 'right', 0.74, [{ do: lane('b.lane.dining') }]),
        spot('sideboard', [23, 22, 22, 55], [{ do: say('b.sideboard') }]),
        spot('back', [38, 83, 24, 16], [{ do: [{ go: 'dining' }] }]),
      ],
    },
    {
      id: 'chart', name: 'scene.chart', art: ['chart-1.webp', 'chart-2.webp', 'chart-2.webp'], music: AIR, exits: [],
      hotspots: [
        marker(4, [29, 83, 16, 16], [...tape('a.cha.tape.1'), ...say('a.cha.1')], 'b.cha.tape'),
        stand(0.86, 'left', 0.76, talk('a.lane.chart', 'b.lane.chart')),
        spot('chart', [34, 20, 31, 31], [
          { if: A, do: say('a.chart') },
          { do: [cg('cg-chart'), ...say('b.chart.1', 'b.chart.2'), bare, { set: 'bcha' }] },
        ]),
        spot('keybox', [65, 28, 13, 17], [
          { if: B, do: say('b.keybox') },
          { if: 'solved:key', do: say('a.keybox.after') },
          { if: no('item:leaflet'), do: say('a.first') },
          { do: [...say('a.keybox.1'), ...lane('a.keybox.lane'), { puzzle: 'key' }] },
        ]),
        way('dining', [16, 83, 13, 16]),
      ],
    },
    {
      id: 'nursery', name: 'scene.nursery', art: ['nursery-1.webp', 'nursery-2.webp', 'nursery-2.webp'], music: AIR, exits: [],
      hotspots: [
        marker(5, [29, 83, 16, 16], [...tape('a.nur.tape.1'), ...say('a.nur.1'), ...lane('a.nur.lane.1')], 'b.nur.tape'),
        stand(0.8, 'left', 0.8, talk('a.lane.nursery', 'b.lane.nursery')),
        spot('dolls', [38, 24, 33, 17], [
          { if: A, do: say('a.dolls') },
          { if: no('solved:plan'), do: [cg('cg-dolls'), ...say('b.dolls.1', 'b.dolls.2'), bare, { puzzle: 'plan' }] },
          { do: say('b.dolls.after') },
        ]),
        spot('cot', [2, 50, 30, 38], two('a.cot', 'b.cot')),
        way('cupola', [86, 34, 13, 44], [{ if: 'flag:bcup', do: say('b.cup.after') }, ...go('cupola')]),
        way('hall', [16, 83, 13, 16]),
      ],
    },
    {
      id: 'cupola', name: 'scene.cupola', art: ['cupola-1.webp', 'cupola-2.webp', 'cupola-2.webp'], music: AIR, exits: [],
      hotspots: [
        marker(6, [29, 83, 16, 16], [...tape('a.cup.tape.1'), ...say('a.cup.1')], 'b.cup.tape.1'),
        stand(0.7, 'top', 0.68, [{ if: A, do: lane('a.lane.cupola') }, { do: lane('b.cup.lane.1') }]),
        spot('rail', [33, 43, 28, 26], [{ do: say('a.rail') }]),
        spot('telescope', [14, 34, 17, 43], two('a.telescope', 'b.telescope')),
        way('nursery', [16, 83, 13, 16]),
      ],
    },
    {
      id: 'cistern', name: 'scene.cistern', art: ['cistern-1.webp', 'cistern-2.webp', 'cistern-2.webp'], music: AIR, exits: [],
      hotspots: [
        marker(7, [28, 72, 15, 16], [
          ...tape('a.cis.tape.1'), cg('cg-water-1'), ...say('a.cis.1'), ...tape('a.cis.tape.2'), bare, { sfx: 'lock' }, ...say('a.cis.2'),
        ], 'b.cis.tape.1'),
        stand(0.62, 'left', 0.72, [{ do: lane('a.lane.cistern') }], A),
        spot('bucket', [4, 62, 20, 22], [{ do: say('a.bucket') }]),
        way('hall', [72, 22, 22, 56]),
      ],
    },
    {
      id: 'kitchen', name: 'scene.kitchen', art: 'kitchen-1.webp', music: AIR, exits: [],
      hotspots: [
        spot('kitchentable', [5, 56, 25, 30], [{ do: say('c.kit.table') }]),
        spot('backdoor', [72, 20, 20, 58], [{ do: say('c.kit.door.no') }]),
        way('dining', [36, 83, 24, 16], toDining),
      ],
    },
  ],

  puzzles: [
    { id: 'key', name: 'pz.key', prompt: 'pz.key.p', kind: 'code', answer: '7493', near: { '3947': 'pz.key.near' }, solved: [{ sfx: 'lock' }, ...say('a.keybox.open'), { give: 'key' }, { sfx: 'pick' }] },
    {
      id: 'spot', name: 'pz.spot', prompt: 'pz.spot.p', kind: 'spot', art: ['spot-a.webp', 'spot-b.webp'], labels: ['pz.spot.a', 'pz.spot.b'], done: 'pz.spot.done',
      diffs: [
        { at: [60, 40, 40, 37], note: 'pz.spot.1' },
        { at: [24, 26, 8, 13], note: 'pz.spot.2' },
        { at: [5, 13, 9, 28], note: 'pz.spot.3' },
      ],
      solved: say('b.din.2'),
    },
    { id: 'plan', name: 'pz.plan', prompt: 'pz.plan.p', kind: 'pieces', art: 'cg-plan.webp', cols: 3, rows: 2, solved: [cg('cg-plan'), ...say('b.plan.1', 'b.plan.2'), bare, { give: 'plan' }, { sfx: 'pick' }] },
    { id: 'guest', name: 'pz.guest', prompt: 'pz.guest.p', kind: 'order', cards: ['pz.guest.1', 'pz.guest.2', 'pz.guest.3', 'pz.guest.4'], solved: say('b.guest.2') },
    { id: 'eyes', name: 'pz.eyes', prompt: 'pz.eyes.p', kind: 'hold', ms: 13000, art: ['hold-1.webp', 'hold-2.webp', 'hold-3.webp'], sound: 'step',
      button: 'pz.eyes.btn', slip: 'pz.eyes.slip', lines: ['c.eyes.lane', 'c.eyes.count', 'c.eyes.lane2', 'c.eyes.tape'],
      solved: ending, fail: [...say('c.eyes.fail'), ...over('eyes')] },
  ],

  deadlines: [],

  overs: {
    door: { art: 'over-door.webp', lines: ['over.door.1', 'over.door.2'] },
    sky: { art: 'over-sky.webp', lines: ['over.sky.1', 'over.sky.2'] },
    well: { art: 'over-well.webp', lines: ['over.well.1', 'over.well.2'] },
    eyes: { art: 'over-eyes.webp', lines: ['over.eyes.1', 'over.eyes.2'] },
  },

  endings: {
    good: { title: 'end.t', lines: ['end.1', 'end.2'], art: 'end-nora.webp' },
    gameover: { title: 'end.over.t', lines: ['end.over.1'] },
  },
  text,
};

export default game;
