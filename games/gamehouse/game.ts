// Tape 04: GameHouse. Pure data; see systems/new-game.md for the format and CLAUDE.md for the brief.
// No clock. Five places where the house breaks (puzzles) and five things the boy hid (key items).
// After each of the first four breaks she asks a question; `level` is how suspicious she is, shown
// only by her face, and at 4 the tape is over. `mark` lets the player try that question again.
import type { Cond, Game, Hotspot, Option, Pick, Rule, Scene, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const by = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who }));
/** Her line with her figure in front of the scene. */
const her = by('who.her');
/** Her line over an event picture that already shows her. */
const over = by('who.over');
const note = by('who.note');
const both = (...all: Cond[]): Cond => ({ all });
const no = (cond: Cond): Cond => ({ not: cond });
const look = (id: string): Rule[] => [{ do: say(id) }];
const cg = (name: string): Step => ({ cg: `cg-${name}.webp`, clear: true });
const bare: Step = { cg: null };
const broken: Step = { sfx: 'static' };

const everything: Cond = both('item:die', 'item:spoon', 'item:pawn', 'item:pencil', 'item:key');

// ---- her questions --------------------------------------------------------------
const FULL = 4;
const caught: Step[] = [...say('over.1'), cg('over'), ...over('h.over.1', 'h.over.2'), ...say('over.2'), { end: 'gameover' }];

/** A wrong answer: she becomes clearer by `up`, and the player is told what has changed in her face. */
const doubt = (line: string, up: number): Step[] => [
  ...her(line),
  { level: up },
  {
    when: `level:${FULL}`,
    then: caught,
    else: [{ when: 'level:3', then: say('f3', 'f4'), else: [{ when: 'level:2', then: say('f2'), else: say('f1') }] }],
  },
];

type Answer = 'smooth' | 'clumsy' | 'true';
const COST: Record<Answer, number> = { smooth: 0, clumsy: 1, true: 2 };
/** Question `n`: what comes before it, then three answers in the order they are offered. */
const ask = (n: number, before: Step[], kinds: [Answer, Answer, Answer]): Step[] => [
  ...before,
  { mark: true },
  ...her(`h.q${n}`),
  {
    choice: kinds.map((kind, i): Option => {
      const id = `q${n}.${'abc'[i]}`;
      return { text: id, then: COST[kind] ? doubt(`h.${id}`, COST[kind]) : her(`h.${id}`) };
    }),
  },
  ...her(`h.next${n}`),
  { set: `asked${n}` },
];

/** One small lesson per room that nobody has to do. Doing it calms her by one step. */
const lesson = (id: string, see: string, done: string, after: string): Rule[] => [
  { if: `flag:${id}`, do: say(after) },
  {
    do: [
      ...say(see),
      {
        choice: [
          { text: 'task.do', then: [{ level: -1 }, { set: id }, ...say(done)] },
          { text: 'task.no', then: say('task.no.1') },
        ],
      },
    ],
  },
];

// ---- the ways out ------------------------------------------------------------------
const walkOut: Step[] = [...say('good.5', 'good.8'), cg('good'), { end: true }];
const goodEnd: Step[] = [
  cg('true'),
  ...say('good.1', 'good.2', 'good.7'),
  ...over('h.good.1'),
  ...say('good.9'),
  ...note('n5.1', 'n5.2', 'n5.3'),
  ...say('good.3'),
  cg('true-2'),
  ...say('good.6'),
  ...over('h.good.3'),
  ...say('good.4'),
  {
    choice: [
      { text: 'good.take', then: walkOut },
      { text: 'good.ask', then: [...over('h.good.4'), ...walkOut] },
    ],
  },
];
const corners: Step[] = [cg('normal'), { end: true }];
/** Her way out: the fifth place is left as it is. */
const herWay: Step[] = [
  { go: 'hall' },
  { sfx: 'door' },
  { when: everything, then: [...say('kept.1'), ...corners], else: [...say('bad.1'), ...her('h.bad.1'), cg('bad'), { end: true }] },
];

const bed: Step[] = [
  ...say('bed.ask'),
  {
    choice: [
      { text: 'bed.save', then: [{ puzzle: 'save' }] },
      { text: 'bed.her', then: [...say('her.sure'), { choice: [{ text: 'her.yes', then: herWay }, { text: 'her.no', then: say('bed.no.1') }] }] },
      { text: 'bed.no', then: say('bed.no.1') },
    ],
  },
];

// ---- the house ----------------------------------------------------------------------
/** One tune for the whole house. It is a step further gone for every place that is broken. */
const tune: Pick = [
  { if: 'solved:save', file: 'm-5.ogg' },
  { if: 'solved:cabinet', file: 'm-4.ogg' },
  { if: 'solved:big', file: 'm-3.ogg' },
  { if: 'solved:oven', file: 'm-2.ogg' },
  { if: 'solved:corner', file: 'm-1.ogg' },
  { file: 'm-0.ogg' },
];
/** The lights go down for good when she loses her face upstairs. */
const dimming = (room: string): Pick => [{ if: 'solved:big', file: `${room}-2.webp` }, { file: `${room}.webp` }];
/** Nothing else in the living room can be used before the lamp is on. */
const lit = (...rules: Rule[]): Rule[] => [{ if: no('flag:lamp'), do: say('living.dark') }, ...rules];
const portraits = (id: string, at: Hotspot['at']): Hotspot => ({
  id,
  name: 'hs.portraits',
  at,
  rules: [{ if: 'flag:looked', do: say('portraits.after') }, { do: [...say('portraits.1'), ...her('h.portraits.1', 'h.portraits.2'), { set: 'looked' }] }],
});

const inside: Scene[] = [
  {
    id: 'hall',
    name: 'scene.hall',
    art: dimming('hall'),
    music: tune,
    exits: [],
    hotspots: [
      { id: 'stairs', name: 'hs.stairs', at: [4, 16, 34, 70], rules: [{ if: 'flag:asked2', do: [{ go: 'upstairs' }] }, { do: say('stairs.shut') }] },
      {
        id: 'her',
        name: 'hs.her',
        at: [34, 18, 32, 68],
        show: no('flag:gone'),
        art: ['her-0.webp', 'her-1.webp', 'her-2.webp', 'her-3.webp'],
        rules: [
          { if: 'flag:asked4', do: her('h.bed') },
          { if: 'flag:asked3', do: her('h.teeth') },
          { if: 'flag:asked2', do: her('h.frames') },
          { if: 'flag:asked1', do: her('h.table') },
          { if: 'flag:lamp', do: her('h.corner') },
          { do: her('h.lamp') },
        ],
      },
      {
        id: 'front',
        name: 'hs.front',
        at: [60.5, 20, 11.5, 30],
        rules: [{ if: 'flag:tried', do: [{ sfx: 'door' }, ...say('front.again')] }, { do: [{ sfx: 'door' }, ...say('front.1'), ...her('h.front.1'), ...say('front.2'), ...her('h.front.2'), { set: 'tried' }] }],
      },
      { id: 'kitchen', name: 'hs.toKitchen', at: [80.5, 15, 7, 43], rules: [{ if: 'flag:asked1', do: [{ go: 'kitchen' }] }, { do: say('kitchen.shut') }] },
      { id: 'picture', name: 'hs.hallpic', at: [87.5, 21.5, 8, 24.5], rules: look('hallpic.look') },
      { id: 'living', name: 'hs.toLiving', at: [91.5, 47, 8.5, 51], rules: [{ do: [{ go: 'living' }] }] },
    ],
  },
  {
    id: 'living',
    name: 'scene.living',
    art: [{ if: 'solved:big', file: 'living-2.webp' }, { if: 'flag:lamp', file: 'living.webp' }, { file: 'living-dark.webp' }],
    music: tune,
    exits: [{ to: 'hall', side: 'left' }],
    hotspots: [
      { id: 'fire', name: 'hs.fire', at: [14.5, 42, 11, 28], rules: lit(...lesson('fire', 'fire.look', 'fire.do', 'fire.after')) },
      { id: 'base', name: 'hs.base', at: [24.5, 53, 11, 6], rules: lit({ do: [...say('base.1'), ...note('n.base')] }) },
      { id: 'curtain', name: 'hs.curtain', at: [77.5, 21, 10.5, 29], rules: lit(...look('curtain.look')) },
      { id: 'sofa', name: 'hs.sofa', at: [43.5, 42, 30, 18.5], rules: lit({ do: [...say('sofa.1'), ...note('n.sofa')] }) },
      {
        id: 'corner',
        name: 'hs.corner',
        at: [68, 16, 6, 30],
        rules: lit({ if: 'solved:corner', do: [...say('corner.again'), broken, { go: 'void' }] }, { do: [...say('corner.1'), { puzzle: 'corner' }] }),
      },
      {
        id: 'lamp',
        name: 'hs.lamp',
        at: [35.5, 31, 7.5, 29],
        rules: [
          { if: 'flag:lamp', do: say('lamp.after') },
          { do: [{ sfx: 'click' }, { set: 'lamp' }, ...say('lamp.1'), ...her('h.lamp.1', 'h.lamp.2'), ...say('lamp.2'), ...her('h.lamp.3')] },
        ],
      },
    ],
  },
  {
    id: 'void',
    name: 'scene.void',
    art: [{ if: 'item:die', file: 'void.webp' }, { file: 'void-die.webp' }],
    exits: [],
    hotspots: [
      { id: 'dark', name: 'hs.dark', at: [62, 8, 34, 50], rules: look('dark.look') },
      { id: 'paper', name: 'hs.paper', at: [55, 67, 29, 27], rules: [{ do: [...note('n1.1', 'n1.2'), { give: 'note1' }] }] },
      { id: 'die', name: 'hs.die', at: [32, 79, 8.5, 12], show: no('item:die'), rules: [{ do: [...say('die.1'), { give: 'die' }] }] },
      {
        id: 'gap',
        name: 'hs.gap',
        at: [33, 0, 9, 66],
        rules: [{ if: 'flag:asked1', do: [{ go: 'living' }] }, { do: [{ go: 'living' }, ...ask(1, say('q1.0'), ['clumsy', 'smooth', 'true'])] }],
      },
    ],
  },
  {
    id: 'kitchen',
    name: 'scene.kitchen',
    art: dimming('kitchen'),
    music: tune,
    exits: [{ to: 'hall', side: 'left' }],
    hotspots: [
      { id: 'window', name: 'hs.window', at: [20, 16.5, 14.5, 23], rules: look('window.kitchen') },
      { id: 'sink', name: 'hs.sink', at: [22, 40, 16, 7], rules: lesson('washed', 'sink.look', 'sink.do', 'sink.after') },
      { id: 'drawer', name: 'hs.drawer', at: [15, 48, 11, 17.5], rules: look('drawer.shut') },
      {
        id: 'oven',
        name: 'hs.oven',
        at: [56.5, 38, 17, 29],
        rules: [
          { if: no('flag:sat'), do: say('oven.early') },
          { if: 'solved:oven', do: [...say('oven.again'), broken, { go: 'still' }] },
          { do: [...say('oven.1'), { puzzle: 'oven' }] },
        ],
      },
      { id: 'writing', name: 'hs.pencilwall', at: [60, 29, 13, 8.5], rules: [{ do: [...say('pw.1'), ...note('n.oven')] }] },
      { id: 'fridge', name: 'hs.fridge', at: [74, 27, 17, 50], rules: look('fridge.1') },
      {
        id: 'table',
        name: 'hs.table',
        at: [31, 50, 26, 35],
        rules: [{ if: 'flag:sat', do: say('table.after') }, { do: [...say('table.1', 'table.3'), ...her('h.table.1'), ...say('table.2'), { set: 'sat' }] }],
      },
    ],
  },
  {
    id: 'still',
    name: 'scene.still',
    art: 'cg-freeze.webp',
    exits: [],
    hotspots: [
      { id: 'window', name: 'hs.window', at: [8, 6, 23, 47], rules: look('bird.1') },
      { id: 'water', name: 'hs.water', at: [12, 53, 26, 16], rules: look('water.1') },
      { id: 'drawer', name: 'hs.drawer', at: [2, 76, 18, 19], rules: [{ if: 'item:spoon', do: say('drawer.after') }, { do: [...say('drawer.1'), { give: 'spoon' }] }] },
      { id: 'her', name: 'hs.stillher', at: [63, 23, 30, 61], rules: look('stillher.1') },
      {
        id: 'oven',
        name: 'hs.oven',
        at: [36, 48, 22, 38],
        rules: [
          { if: 'flag:asked2', do: [...say('unstill.1'), { go: 'kitchen' }] },
          { do: [...say('unstill.1'), { go: 'kitchen' }, ...ask(2, say('q2.0'), ['smooth', 'true', 'clumsy'])] },
        ],
      },
    ],
  },
  {
    id: 'upstairs',
    name: 'scene.upstairs',
    art: dimming('upstairs'),
    music: tune,
    exits: [{ to: 'hall', side: 'left' }],
    hotspots: [
      portraits('portraitsL', [0, 3, 20.5, 66]),
      portraits('portraitsR', [77.5, 2, 22.5, 76]),
      { id: 'crooked', name: 'hs.crooked', at: [10, 16, 10, 21.5], rules: lesson('straight', 'crooked.look', 'crooked.do', 'crooked.after') },
      { id: 'left', name: 'hs.doorL', at: [21, 15, 9.5, 68], rules: [{ if: 'flag:asked3', do: [{ go: 'bath' }] }, { do: say('updoor.shut') }] },
      {
        id: 'right',
        name: 'hs.doorR',
        at: [69, 18, 8, 65],
        rules: [
          { if: 'flag:bedroom', do: [{ go: 'kid' }] },
          { if: 'flag:asked4', do: [{ go: 'kid' }, ...say('kid.1'), ...her('h.kid.1'), ...say('kid.2'), ...her('h.kid.2'), ...say('kid.3'), { set: 'bedroom' }] },
          { do: say('updoor.shut') },
        ],
      },
      {
        id: 'big',
        name: 'hs.big',
        at: [41.5, 27, 17.5, 20],
        rules: [
          { if: both('solved:big', no('item:pawn')), do: [...say('pawn.1'), { give: 'pawn' }] },
          { if: 'solved:big', do: say('big.after') },
          { if: 'flag:looked', do: [...say('big.1'), { puzzle: 'big' }] },
          { do: say('big.early') },
        ],
      },
    ],
  },
  {
    id: 'bath',
    name: 'scene.bath',
    art: 'bath.webp',
    music: tune,
    exits: [{ to: 'upstairs', side: 'left' }],
    hotspots: [
      {
        id: 'mirror',
        name: 'hs.mirror',
        at: [20.5, 18.5, 41, 31],
        rules: [
          { if: 'solved:cabinet', do: [...say('mirror.go'), broken, { go: 'mirror' }] },
          { if: 'flag:brushed', do: say('mirror.1') },
          { do: say('mirror.early') },
        ],
      },
      { id: 'cabinet', name: 'hs.cabinet', at: [6.5, 27.5, 13, 27], rules: [{ if: 'solved:cabinet', do: [...say('cabinet.after'), ...note('n4.1', 'n4.2'), { give: 'note4' }] }, { if: 'flag:brushed', do: [...say('cabinet.1'), { puzzle: 'cabinet' }] }, { do: say('cabinet.early') }] },
      { id: 'bottles', name: 'hs.bottles', at: [52, 49.5, 10, 10], rules: look('bottles.1') },
      { id: 'basin', name: 'hs.basin', at: [47, 59.5, 8, 9], rules: [{ if: 'flag:brushed', do: say('basin.2') }, { do: [...say('basin.1'), { set: 'brushed' }] }] },
      { id: 'towel', name: 'hs.towel', at: [64, 52.5, 16, 17], rules: lesson('folded', 'towel.look', 'towel.do', 'towel.after') },
    ],
  },
  {
    id: 'mirror',
    name: 'scene.mirror',
    art: [{ if: 'item:pencil', file: 'mirror.webp' }, { file: 'mirror-pencil.webp' }],
    exits: [],
    hotspots: [
      { id: 'back', name: 'hs.back', at: [38, 18.5, 42, 35], rules: [{ do: [{ go: 'bath' }] }] },
      { id: 'candles', name: 'hs.mcandles', at: [10, 67, 12, 13], rules: look('mcandles.1') },
      { id: 'basin', name: 'hs.mbasin', at: [45, 56, 24, 14], rules: [{ if: 'item:pencil', do: say('pencil.after') }, { do: [...say('pencil.1'), { give: 'pencil' }] }] },
      { id: 'floor', name: 'hs.mdark', at: [40, 82, 24, 16], rules: look('mdark.1') },
    ],
  },
  {
    id: 'kid',
    name: 'scene.kid',
    art: 'kid.webp',
    music: tune,
    exits: [{ to: 'upstairs', side: 'left' }],
    hotspots: [
      { id: 'window', name: 'hs.window', at: [61, 16.5, 14.5, 28], rules: look('window.kid') },
      { id: 'toys', name: 'hs.toys', at: [13.5, 36.5, 17, 35], rules: lesson('tidied', 'toys.look', 'toys.do', 'toys.after') },
      { id: 'desk', name: 'hs.desk', at: [70, 38, 17, 35], rules: look('desk.1') },
      { id: 'bed', name: 'hs.bed', at: [35.5, 38, 29, 33], rules: [{ do: bed }] },
      { id: 'mattress', name: 'hs.mattress', at: [36.5, 71, 27, 8], rules: [{ if: 'item:key', do: say('key.after') }, { do: [...say('key.1'), { give: 'key' }] }] },
    ],
  },
];

/** Every line she has is spoken, in both languages: h.q1 is v-q1-en.mp3 and v-q1-th.mp3. */
const spoken = Object.fromEntries(
  Object.keys(text)
    .filter((id) => id.startsWith('h.'))
    .map((id): [string, [string, number]] => [`${/^h\.(over|good)\./.test(id) ? 'who.over' : 'who.her'}|${id}`, [`v-${id.slice(2).replaceAll('.', '-')}`, 1.3]]),
);

const game: Game = {
  id: 'gamehouse',
  rev: 1,
  tapeNo: 4,
  minutes: 30,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  cover: 'cover.webp',
  start: 'room',
  intro: [cg('sale'), ...say('in.1', 'in.2'), ...by('who.man')('in.3'), ...say('in.4', 'in.6'), bare, ...say('in.5')],
  audio: {
    bed: [['hum.ogg', 0.4]],
    music: 0.4,
    sfx: { static: ['glitch.ogg', 0.6], pick: ['pick.ogg', 0.5], door: ['door.ogg', 0.6], chime: ['start.ogg', 0.6] },
    voice: spoken,
  },
  theme: { box: 'rgba(24, 26, 38, 0.92)', edge: '#9aa0a8', plate: '#d9d4c6', ink: '#1a1a22', text: '#f1efe8' },
  cast: { 'who.her': ['talk-0.webp', 'talk-1.webp', 'talk-2.webp', 'talk-3.webp'] },

  items: [
    { id: 'die', name: 'item.die', desc: 'item.die.d', key: true, icon: 'M4 8l8-4 8 4v8l-8 4-8-4z M4 8l8 4 8-4 M12 12v8 M8 13v.01 M16 13v.01' },
    { id: 'spoon', name: 'item.spoon', desc: 'item.spoon.d', key: true, icon: 'M5 4c3-1 5 2 4 5s-4 3-5 1 0-5 1-6z M9 8l6 2c4 1 5 5 2 10' },
    { id: 'pawn', name: 'item.pawn', desc: 'item.pawn.d', key: true, icon: 'M9 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M10 9l-2 9h8l-2-9 M6 21h12' },
    { id: 'pencil', name: 'item.pencil', desc: 'item.pencil.d', key: true, icon: 'M6 18l2-5 6-6 3 3-6 6z M12 9l3 3 M6 18l2-1' },
    { id: 'key', name: 'item.key', desc: 'item.key.d', key: true, icon: 'M8 15a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M10 16l8-8 M15 11l2 2 M17 9l2 2 M6 16C2 10 6 3 12 4' },
    // not key items: what the boy wrote, kept for reading again
    ...[1, 2, 3, 4].map((n) => ({ id: `note${n}`, name: `item.note${n}`, desc: `item.note${n}.d`, icon: 'M6 3h9l3 3v15H6z M9 9h6 M9 13h6 M9 17h4' })),
  ],

  scenes: [
    {
      id: 'room',
      name: 'scene.room',
      art: 'room.webp',
      exits: [],
      hotspots: [
        { id: 'window', name: 'hs.window', at: [0, 10, 19.5, 37], rules: look('window.room') },
        { id: 'bed', name: 'hs.bed', at: [0, 49, 43, 27], rules: look('bed.room') },
        { id: 'tv', name: 'hs.tv', at: [45, 37.5, 19, 26], rules: look('tv.look') },
        { id: 'shelf', name: 'hs.shelf', at: [72.5, 5, 23.5, 88], rules: look('shelf.look') },
        {
          id: 'console',
          name: 'hs.console',
          at: [32.5, 77, 20, 16],
          rules: [
            {
              do: [
                { sfx: 'click' },
                cg('save'),
                ...say('save.1', 'save.2'),
                { cg: 'cg-save-2.webp' },
                ...say('save.3'),
                {
                  choice: [
                    { text: 'save.go', then: [{ sfx: 'chime' }, { go: 'hall' }, ...say('hall.1', 'hall.3'), cg('welcome'), ...say('hall.2'), bare, ...her('h.hello', 'h.first')] },
                    { text: 'save.no', then: [bare, ...say('save.no.1')] },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    ...inside,
  ],

  puzzles: [
    {
      id: 'corner',
      name: 'pz.corner',
      prompt: 'pz.corner.p',
      kind: 'order',
      cards: ['corner.c1', 'corner.c2', 'corner.c3', 'corner.c4'],
      solved: [broken, { go: 'void' }, cg('void'), ...say('void.1', 'void.4'), bare, ...say('void.2'), ...note('n1.1', 'n1.2'), { give: 'note1' }, ...say('void.3')],
    },
    { id: 'oven', name: 'pz.oven', prompt: 'pz.oven.p', kind: 'code', answer: '2561', solved: [broken, { go: 'still' }, ...say('still.1', 'still.3', 'still.2'), ...note('n2.1', 'n2.2'), { give: 'note2' }] },
    {
      id: 'big',
      name: 'pz.big',
      prompt: 'pz.big.p',
      kind: 'pieces',
      art: 'lid.webp',
      cols: 3,
      rows: 3,
      solved: [broken, { cg: 'lid.webp' }, ...say('big.2'), cg('faceless'), ...say('big.3', 'big.5', 'big.4'), ...note('n3.1'), { give: 'note3' }, ...say('q3.0'), bare, ...ask(3, [], ['true', 'clumsy', 'smooth'])],
    },
    {
      id: 'cabinet',
      name: 'pz.cabinet',
      prompt: 'pz.cabinet.p',
      kind: 'code',
      answer: '2143',
      near: { '1130': 'cabinet.near' },
      solved: [{ sfx: 'lock' }, broken, cg('boy'), ...say('boy.1', 'boy.3', 'boy.2'), ...note('n4.1', 'n4.2'), { give: 'note4' }, { sfx: 'knock' }, bare, ...ask(4, say('q4.0'), ['clumsy', 'true', 'smooth'])],
    },
    {
      id: 'save',
      name: 'pz.save',
      prompt: 'pz.save.p',
      kind: 'order',
      cards: ['save.c1', 'save.c2', 'save.c3', 'save.c4', 'save.c5'],
      solved: [broken, ...say('save.done'), { set: 'gone' }, { go: 'hall' }, { when: everything, then: goodEnd, else: [...say('half.1', 'half.2'), ...corners] }],
    },
  ],

  deadlines: [],

  endings: {
    good: { title: 'end.good.t', lines: ['end.good.1', 'end.good.2', 'end.good.3'] },
    normal: { title: 'end.normal.t', lines: ['end.normal.1', 'end.normal.2'] },
    bad: { title: 'end.bad.t', lines: ['end.bad.1', 'end.bad.2'] },
    gameover: { title: 'end.over.t', lines: ['end.over.1'], art: 'cg-over.webp' },
  },

  text,
};

export default game;
