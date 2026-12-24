// Tape 11: A Normal Day. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// A story tape without a clock. Every day runs bus stop, diner, copying room (that night's lesson), rented room; what a
// lesson teaches is seen in town the day after. Friday goes home by the street, and
// the tape ends in the middle of the last smile.
import type { Cond, Game, Hotspot, Option, Pick, Puzzle, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const bare: Step = { cg: null };
const as = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: `who.${who}` }));
const donna = as('donna');
const gary = as('gary');
/** He sits in the picture of the stop, so while his sprite talks the bench behind it is empty. */
const old = (id: string): Step[] => [{ cg: 'busstop-empty.webp' }, { say: id, who: 'who.old' }, bare];
const tape = as('tape');
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
const over = (id: string): Step[] => [cg(`over-${id}`), ...say(`ov.${id}`), { end: 'gameover', over: id }];
const opt = (text: string, then: Step[]): Option => ({ text, then });
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, ...(show ? { show } : {}) });
const all = (...c: Cond[]): Cond => ({ all: c });
const no = (c: Cond): Cond => ({ not: c });
const mon: Cond = 'night:1';
const tue: Cond = 'night:2';
const wed: Cond = 'night:3';
const thu: Cond = 'night:4';
const fri: Cond = 'night:5';
const once = (flag: string, first: Step[], after: Step[], day: Cond): Rule[] => [
  { if: all(day, no(`flag:${flag}`)), do: [...first, { set: flag }] },
  { if: day, do: after },
];

/** No music, and every night there is less to hear: the wind drops on Tuesday, half the recorders are off by Thursday, and on Friday nothing makes a sound. */
const NONE = 'a-none.ogg';
const OUT: Pick = ['a-wind.ogg', 'a-still.ogg', 'a-still.ogg', 'a-still.ogg', NONE];
const DINER: Pick = ['a-diner.ogg', 'a-diner.ogg', 'a-diner.ogg', 'a-diner-2.ogg', NONE];
const HUM: Pick = ['a-hum.ogg', 'a-hum.ogg', 'a-hum.ogg', 'a-hum-2.ogg', NONE];
const ROOM: Pick = ['a-room.ogg', 'a-room.ogg', 'a-room-2.ogg', 'a-room-2.ogg', NONE];

/** A face shown, three wrong names for it, and what the tape says it is: the right name is never among the first answers. */
const face = (pic: string, right: string): Step[] => [
  cg(pic),
  ...tape('t2.7'),
  { choice: ['f.sad', 'f.afraid', 'f.tired'].map((f) => opt(f, tape(right))) },
];
const test = (pic: string, right: string): Step[] => [
  cg(pic),
  ...tape('t2.again'),
  { choice: ['f.glad', 'f.thanks', 'f.love', 'f.sad'].map((f) => opt(f, tape(f === right ? 't2.yes' : 't2.no'))) },
];

type Pose = Extract<Puzzle, { kind: 'pose' }>;
/** A hold-and-let-go game with its own title, prompt and two remarks. */
const pose = (id: string, button: string, rounds: Pose['rounds'], solved: Step[], fail?: Step[]): Pose => ({
  id, name: `pz.${id}`, prompt: `pz.${id}.p`, kind: 'pose', button, rounds, good: `pz.${id}.good`, again: `pz.${id}.again`, solved, ...(fail ? { fail } : {}),
});

const lesson1: Step[] = [
  ...say('v1.desk'),
  cg('w-table'),
  ...tape('t1.1', 't1.2'),
  cg('w-rest'),
  ...tape('t1.3'),
  cg('w-smile'),
  ...tape('t1.4', 't1.5'),
  cg('w-rest'),
  ...tape('t1.6', 't1.7'),
  ...say('v1.try'),
  { puzzle: 'smile1' },
];

const lesson2: Step[] = [...say('v2.desk'), cg('w-eat-1'), ...tape('t2.1'), cg('w-eat-2'), ...tape('t2.2'), cg('w-eat-1'), ...tape('t2.3', 't2.4', 't2.5'), { puzzle: 'look' }];

const lesson3: Step[] = [...say('v3.desk'), cg('w-rest'), ...tape('t3.1', 't3.2', 't3.3', 't3.4', 't3.5'), { puzzle: 'laugh' }];
const lesson4: Step[] = [...say('v4.desk'), cg('w-sleep-1'), ...tape('t4.1', 't4.2', 't4.3', 't4.4'), { puzzle: 'sleep' }];
/** Nothing to do on Friday but watch. */
const lesson5: Step[] = [
  ...say('v5.desk'),
  cg('w-table'),
  ...tape('t5.1', 't5.2', 't5.3'),
  cg('w-rest'),
  ...tape('t5.4'),
  cg('w-empty'),
  ...say('v5.stop'),
  cg('w-chair'),
  ...say('v5.chair'),
  bare,
  { set: 'seen5' },
];
/** The night's sheet: the question, two boxes, and it is signed. */
const sheet = (n: number, a: string, b: string): Step[] => [
  ...say(`v${n}.sheet`),
  { choice: [opt(`v${n}.opt.${a}`, say(`v${n}.sheet.${a}`)), opt(`v${n}.opt.${b}`, say(`v${n}.sheet.${b}`))] },
  { set: `sheet${n}` },
];

const game: Game = {
  id: 'a-normal-day',
  rev: 1,
  tapeNo: 11,
  minutes: 45,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  difficulty: 'story',
  oneEnding: true,
  cover: 'cover.webp',
  start: 'busstop',
  cuts: true,
  timed: true,
  intro: [{ mark: true }, ...say('i.1', 'i.2')],
  nights: {
    count: 5,
    forced: [],
    labels: ['night.1', 'night.2', 'night.3', 'night.4', 'night.5'],
    wake: [2, 3, 4, 5].map((n): Step[] => [{ mark: true }, ...say(`w${n}.1`, `w${n}.2`)]),
  },
  cast: { 'who.donna': ['donna-1.webp', 'donna-2.webp'], 'who.gary': 'gary-1.webp', 'who.old': 'old-1.webp' },
  audio: { bed: [], music: 0.5 },
  theme: { box: 'rgba(24, 20, 14, 0.92)', edge: '#a08f6a', plate: '#dccfa9', ink: '#1c170e', text: '#efe8d6' },

  items: [
    { id: 'key', name: 'it.key', desc: 'it.key.d', icon: 'M8 8a4 4 0 1 0 0.1 0z M11 14l8 8 M16 19l2-2' },
    { id: 'clip', name: 'it.clip', desc: 'it.clip.d', icon: 'M5 4h14v17H5z M9 2h6v4H9z M8 11h8 M8 15h8' },
  ],

  scenes: [
    {
      id: 'busstop',
      name: 'scene.busstop',
      art: [{ if: fri, file: 'busstop-empty.webp' }, { file: 'busstop.webp' }],
      music: OUT,
      exits: [],
      hotspots: [
        spot('old', [59, 51, 12, 27], [
          ...once('old1', [...say('b1.old.1'), ...old('b1.old.s'), ...say('b1.old.2')], say('b1.old.done'), mon),
          ...once('old2', [...say('b2.old.1'), ...old('b2.old.s'), ...say('b2.old.2')], say('b2.old.done'), tue),
          ...once('old3', [...say('b3.old.1'), ...old('b3.old.s'), ...say('b3.old.2')], say('b3.old.done'), wed),
          { if: all(thu, no('solved:old')), do: [cg('cg-old-1'), ...say('b4.old.1'), { puzzle: 'old' }] },
          { do: say('b4.old.done') },
        ], no(fri)),
        spot('bench', [31, 59, 37, 14], once('bench', say('b5.bench'), say('b5.bench.done'), fri).map((r, i): Rule => (i ? { do: r.do } : r)), fri),
        spot('houses', [42, 37, 16, 18], [{ if: mon, do: say('b.houses.1') }, { if: wed, do: say('b.houses.3') }, { if: fri, do: say('b.houses.5') }, { do: say('b.houses.2') }]),
        spot('pole', [21, 29, 6, 44], [{ do: say('b.pole') }]),
        spot('bus', [30, 85, 40, 13], [
          { if: all(thu, no('solved:old')), do: say('b4.first') },
          ...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: [{ go: 'diner' }, ...say(`d${n}.in`)] })),
          { do: [{ go: 'diner' }, ...say('d5.in')] },
        ]),
      ],
    },
    {
      id: 'diner',
      name: 'scene.diner',
      art: ['diner-1.webp', 'diner-2.webp', 'diner-2.webp', 'diner-3.webp', 'diner-3.webp'],
      music: DINER,
      exits: [],
      hotspots: [
        spot('stool', [39, 77, 13, 21], [
          ...once('ate1', [...say('d1.sit.1'), ...donna('d1.donna.1'), ...say('d1.sit.2'), ...donna('d1.donna.2'), ...say('d1.sit.3')], say('d1.sit.done'), mon),
          { if: all(tue, no('solved:smile2')), do: [{ mark: true }, ...say('d2.sit.1'), cg('cg-donna-wait'), ...donna('d2.donna.1'), cg('cg-donna-smile'), ...say('d2.sit.2'), { puzzle: 'smile2' }] },
          { if: tue, do: say('d2.sit.done') },
          { if: wed, do: say('d3.stool') },
          ...once('ate4', [...say('d4.sit.1'), ...donna('d4.donna'), ...say('d4.sit.2')], say('d4.sit.done'), thu),
          { if: no('flag:ate5'), do: [...donna('d5.donna'), ...say('d5.sit'), { set: 'ate5' }] },
          { do: say('d5.sit.done') },
        ]),
        spot('pie', [52, 42, 9, 13], [...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: say(`d${n}.pie`) })), { do: say('d5.pie') }]),
        spot('photo', [61, 34, 11, 12], [{ if: mon, do: say('d1.photo') }, { if: tue, do: [cg('cg-photo'), ...say('d2.photo.1', 'd2.photo.2'), bare] }, ...([3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: [cg('cg-photo'), ...say(`d${n}.photo`), bare] })), { do: [cg('cg-photo'), ...say('d5.photo'), bare] }]),
        spot('booths', [0, 57, 32, 26], [
          { if: mon, do: say('d1.booths') },
          { if: tue, do: say('d2.booths') },
          { if: all(wed, no('solved:look3')), do: [{ mark: true }, ...donna('d3.donna'), cg('cg-booth-1'), ...say('d3.sit.1'), cg('cg-booth-2'), ...say('d3.sit.2'), { puzzle: 'look3' }] },
          { if: wed, do: say('d3.sit.done') },
          { do: say('d4.booths') },
        ]),
        spot('work', [17, 88, 20, 11], [
          { if: all(mon, no('flag:ate1')), do: say('d1.first') },
          { if: mon, do: [{ go: 'dubbing' }, ...say('v1.in'), ...gary('v1.gary.1'), ...say('v1.2'), { give: 'key' }, { give: 'clip' }, { sfx: 'pick' }, ...gary('v1.gary.2')] },
          { if: all(tue, no('solved:smile2')), do: say('d2.first') },
          { if: tue, do: [{ go: 'dubbing' }, ...say('v2.in'), ...gary('v2.gary.1'), ...say('v2.2')] },
          { if: all(wed, no('solved:look3')), do: say('d3.first') },
          { if: wed, do: [{ go: 'dubbing' }, ...say('v3.in')] },
          { if: all(thu, no('flag:ate4')), do: say('d4.first') },
          { if: thu, do: [{ go: 'dubbing' }, { mark: true }, cg('cg-break-1'), ...say('v4.in'), ...gary('v4.gary.1'), ...say('v4.2'), { puzzle: 'joke' }] },
          { if: no('flag:ate5'), do: say('d5.first') },
          { do: [{ go: 'dubbing' }, ...say('v5.in')] },
        ]),
      ],
    },
    {
      id: 'dubbing',
      name: 'scene.dubbing',
      art: 'dubbing.webp',
      music: HUM,
      exits: [],
      hotspots: [
        spot('monitor', [71, 40, 17, 26], [
          { if: all(mon, no('solved:smile1')), do: lesson1 },
          { if: all(tue, no('solved:look')), do: lesson2 },
          { if: all(wed, no('solved:laugh')), do: lesson3 },
          { if: all(thu, no('solved:sleep')), do: lesson4 },
          { if: all(fri, no('flag:seen5')), do: lesson5 },
          ...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: say(`v${n}.after`) })),
          { do: say('v5.chair') },
        ]),
        spot('sheet', [69, 66, 16, 6], [
          { if: all(mon, no('solved:smile1')), do: say('v1.need') },
          { if: all(mon, no('flag:sheet1')), do: [...say('v1.sheet'), { choice: [opt('v1.opt.2', say('v1.count')), opt('v1.opt.3', say('v1.right')), opt('v1.opt.4', say('v1.count'))] }, { set: 'sheet1' }] },
          { if: all(tue, no('solved:look')), do: say('v2.need') },
          {
            if: all(tue, no('flag:sheet2')),
            do: [...say('v2.sheet'), cg('w-eat-1'), { choice: [opt('v2.opt.yes', say('v2.sheet.yes')), opt('v2.opt.no', say('v2.sheet.no'))] }, bare, { set: 'sheet2' }],
          },
          { if: all(wed, no('solved:laugh')), do: say('v3.need') },
          { if: all(wed, no('flag:sheet3')), do: sheet(3, '1', '2') },
          { if: all(thu, no('solved:sleep')), do: say('v4.need') },
          { if: all(thu, no('flag:sheet4')), do: sheet(4, 'yes', 'no') },
          { if: all(fri, no('flag:seen5')), do: say('v5.need') },
          { if: all(fri, no('flag:sheet5')), do: sheet(5, 'yes', 'no') },
          { if: fri, do: say('v5.sheet.done') },
          { do: say('v.sheet.done') },
        ]),
        spot('racks', [0, 5, 32, 70], [...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: say(`v${n}.racks`) })), { do: say('v5.racks') }]),
        spot('tapes', [84, 57, 16, 15], [...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: say(`v${n}.tapes`) })), { do: say('v5.tapes') }]),
        spot('home', [28, 86, 25, 12], [
          { if: all(mon, 'flag:sheet1'), do: [{ go: 'room' }, ...say('r1.in')] },
          { if: mon, do: say('v1.need') },
          ...([2, 3, 4] as const).flatMap((n): Rule[] => [
            { if: all(`night:${n}`, `flag:sheet${n}`), do: [{ go: 'room' }, ...say(`r${n}.in`)] },
            { if: `night:${n}`, do: say(`v${n}.need`) },
          ]),
          { if: 'flag:sheet5', do: [{ go: 'street' }, ...say('s5.in')] },
          { do: say('v5.need') },
        ]),
      ],
    },
    {
      id: 'street',
      name: 'scene.street',
      art: 'street.webp',
      music: NONE,
      exits: [],
      hotspots: [
        spot('house.a', [0, 38, 21, 22], [{ do: [cg('cg-house-a'), ...say('s5.a'), bare] }]),
        spot('house.b', [80, 38, 20, 22], [{ do: [cg('cg-house-b'), ...say('s5.b'), bare] }]),
        spot('road', [34, 58, 28, 30], [{ do: [...say('s5.old'), { go: 'room' }, ...say('r5.in')] }]),
      ],
    },
    {
      id: 'room',
      name: 'scene.room',
      art: 'room.webp',
      music: ROOM,
      exits: [],
      hotspots: [
        spot('window', [37, 14, 26, 50], [
          ...once('win1', [cg('cg-lind-1'), ...say('r1.win.1', 'r1.win.2'), bare], say('r1.win.done'), mon),
          ...([2, 3, 4] as const).flatMap((n) => once(`win${n}`, [cg(`cg-lind-${n}`), ...say(`r${n}.win.1`, `r${n}.win.2`), bare], say(`r${n}.win.done`), `night:${n}`)),
          { do: [{ mark: true }, cg('cg-lind-5'), ...say('r5.win.1'), cg('cg-lind-6'), ...say('r5.win.2'), { puzzle: 'last' }] },
        ]),
        spot('boxes', [34, 67, 20, 18], [...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: say(`r${n}.boxes`) })), { do: say('r5.idle') }]),
        spot('mirror', [84, 20, 10, 36], [...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: say(`r${n}.mirror`) })), { do: say('r5.idle') }]),
        spot('table', [63, 64, 27, 12], [...([1, 2, 3, 4] as const).map((n): Rule => ({ if: `night:${n}`, do: say(`r${n}.table`) })), { do: say('r5.idle') }]),
        spot('bed', [0, 62, 33, 30], [
          { if: all(mon, 'flag:win1'), do: [...say('r1.bed'), { sleep: true }] },
          { if: mon, do: say('r1.bed.no') },
          ...([2, 3] as const).flatMap((n): Rule[] => [
            { if: all(`night:${n}`, `flag:win${n}`), do: [...say(`r${n}.bed`), { sleep: true }] },
            { if: `night:${n}`, do: say(`r${n}.bed.no`) },
          ]),
          { if: all(thu, 'flag:win4'), do: [{ mark: true }, cg('cg-bed-1'), ...say('r4.bed.1'), { puzzle: 'bed' }] },
          { if: thu, do: say('r4.bed.no') },
          { do: say('r5.bed') },
        ]),
      ],
    },
  ],

  puzzles: [
    {
      id: 'smile1',
      name: 'pz.smile1',
      prompt: 'pz.smile1.p',
      kind: 'pose',
      button: 'pz.smile.btn',
      rounds: [
        { line: 'pz.smile.1', ms: 3000, art: ['w-rest.webp', 'w-smile.webp'] },
        { line: 'pz.smile.2', ms: 3000, art: ['w-rest.webp', 'w-smile.webp'] },
        { line: 'pz.smile.3', ms: 3000, blind: true, art: ['w-rest.webp', 'w-smile.webp'] },
      ],
      good: 'pz.good',
      again: 'pz.again',
      solved: [cg('w-table'), ...tape('t1.8'), bare, ...say('v1.after')],
    },
    {
      id: 'smile2',
      name: 'pz.smile2',
      prompt: 'pz.smile2.p',
      kind: 'pose',
      button: 'pz.smile.btn',
      rounds: [{ line: 'pz.smile2.1', ms: 3000, blind: true, art: ['cg-donna-wait.webp', 'cg-donna-wait.webp'] }],
      good: 'pz.smile2.good',
      again: 'pz.smile2.again',
      solved: [cg('cg-donna-smile'), ...say('d2.sit.3'), bare],
      fail: over('diner'),
    },
    {
      id: 'look',
      name: 'pz.look',
      prompt: 'pz.look.p',
      kind: 'pose',
      button: 'pz.look.btn',
      rounds: [
        { line: 'pz.look.1', ms: 2000, art: ['w-eat-2.webp', 'w-eat-1.webp'] },
        { line: 'pz.look.2', ms: 2000, blind: true, art: ['w-eat-2.webp', 'w-eat-1.webp'] },
      ],
      good: 'pz.good',
      again: 'pz.again',
      solved: [
        cg('w-rest'),
        ...tape('t2.6'),
        ...face('w-face-a', 't2.a'),
        ...face('w-face-b', 't2.b'),
        ...face('w-face-c', 't2.c'),
        ...test('w-face-b', 'f.thanks'),
        ...test('w-face-a', 'f.glad'),
        bare,
        ...say('v2.after'),
      ],
    },
    pose('look3', 'pz.look.btn', [
      { line: 'pz.look3.1', ms: 2000, blind: true, art: ['cg-booth-1.webp', 'cg-booth-2.webp'] },
      { line: 'pz.look3.2', ms: 2000, blind: true, art: ['cg-booth-1.webp', 'cg-booth-2.webp'] },
    ], [cg('cg-booth-1'), ...say('d3.sit.3'), bare], over('booth')),
    {
      ...pose('laugh', 'pz.laugh.btn', [
        { line: 'pz.laugh.1', ms: 2500, after: 3000, art: ['w-rest.webp', 'w-laugh.webp'] },
        { line: 'pz.laugh.2', ms: 1800, after: 4500, art: ['w-rest.webp', 'w-laugh.webp'] },
        { line: 'pz.laugh.3', ms: 4000, after: 2500, art: ['w-rest.webp', 'w-laugh.webp'] },
      ], [cg('w-rest'), ...tape('t3.6'), bare, ...say('v3.after')]),
      good: 'pz.good',
      again: 'pz.again',
    },
    pose('old', 'pz.smile.btn', [{ line: 'pz.old.1', ms: 3000, blind: true, art: ['cg-old-1.webp', 'cg-old-1.webp'] }], [cg('cg-old-2'), ...say('b4.old.2'), bare, ...old('b4.old.s'), ...say('b4.old.3')]),
    pose('joke', 'pz.laugh.btn', [
      { line: 'pz.joke.1', ms: 3000, after: 3500, art: ['cg-break-1.webp', 'cg-break-2.webp'] },
      { line: 'pz.joke.2', ms: 2200, after: 5000, art: ['cg-break-1.webp', 'cg-break-2.webp'] },
    ], [bare, ...say('v4.3')], over('break')),
    {
      ...pose('sleep', 'pz.sleep.btn', [
        { line: 'pz.sleep.1', ms: 2000, art: ['w-sleep-1.webp', 'w-sleep-2.webp'] },
        { line: 'pz.smile.2', ms: 2000, art: ['w-sleep-1.webp', 'w-sleep-2.webp'] },
      ], [bare, ...say('v4.after')]),
      good: 'pz.good',
      again: 'pz.again',
    },
    {
      ...pose('bed', 'pz.sleep.btn', [1, 2, 3].map((n) => ({ line: `pz.bed.${n}`, ms: 2000, blind: true as const, art: ['cg-bed-1.webp', 'cg-bed-2.webp'] as [string, string] })), [cg('cg-bed-1'), ...say('r4.bed.2'), { sleep: true }], over('window')),
      prompt: 'pz.sleep.p',
    },
    // He never stops. The count goes on, and the tape is cut while the player still holds it, or where they let go.
    { ...pose('last', 'pz.smile.btn', [{ line: 'pz.last.1', ms: 14000, open: true, art: ['cg-lind-6.webp', 'cg-lind-6.webp'] }], [{ end: true }]), good: 'pz.good', again: 'pz.again' },
  ],

  deadlines: [],
  overs: Object.fromEntries(['diner', 'booth', 'break', 'window'].map((id) => [id, { art: `over-${id}.webp`, lines: [`over.${id}.1`, `over.${id}.2`] }])),
  endings: { good: { title: 'end.t', lines: ['end.1', 'end.2'] }, gameover: { title: 'end.over.t', lines: ['end.over.1'] } },
  text,
};

export default game;
