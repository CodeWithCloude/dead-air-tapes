// Tape 14: The Wall. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// One night in five watches of two hours, and the morning (the engine's `nights`, without a clock). A watch ends at the radio.
// It comes nearer every watch: on the wall, waving, in the water, at the rail, in Frank's bunk, in the wheelhouse. It is never seen to walk.
// The whole face comes once, at four o'clock (`face-1..3`, the pictures of the last `hold`).
import type { Cond, Game, Hotspot, Option, Pick, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const as = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: `who.${who}` }));
const frank = as('frank');
const below = as('below');
const shore = as('shore');
const log = as('log');
const echo = as('echo');
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
/** A still with one small movement in it, going round. */
const moving = (name: string, every = 800): Step => ({ cg: `${name}-1.webp`, drawn: true, frames: [`${name}-2.webp`, `${name}-1.webp`], every, loop: true });
const bare: Step = { cg: null };
const over = (id: string): Step[] => [cg(`over-${id}`), ...say(`ov.${id}`), { end: 'gameover', over: id }];
const opt = (text: string, then: Step[]): Option => ({ text, then });
const all = (...c: Cond[]): Cond => ({ all: c });
const any = (...c: Cond[]): Cond => ({ any: c });
const no = (c: Cond): Cond => ({ not: c });
const [W1, W2, W3, W4, W5] = [1, 2, 3, 4, 5].map((n) => `night:${n}`);
const early = any(W1, W2);
const near = any(W4, W5);
const told = (n: number): Cond => `flag:told-${n}`;
/** Told her three times out of the four. */
const often = any(...[1, 2, 3, 4].map((left) => all(...[1, 2, 3, 4].filter((n) => n !== left).map(told))));
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
const way = (to: string, at: Hotspot['at']): Hotspot => ({ id: `go-${to}`, name: `go.${to}`, at, rules: [{ do: [{ go: to }] }] });
/** The sound of the boat: the wind goes at ten, the engine at midnight, the waves at two; at four only the ice is left. */
const AIR: Pick = ['a-1.ogg', 'a-2.ogg', 'a-3.ogg', 'a-4.ogg', 'a-5.ogg', 'a-6.ogg'];

/**
 * The call that ends a watch: Shore asks her one question, Owen answers, he reads his entry, and two hours go by.
 * Telling her what he saw is remembered (`told-<n>`; not `level`, which also moves every list that goes by night): his own words come back at the next watch, and what he has to
 * hold out against lasts longer. The last boat's log says to tell them only ice.
 */
const call = (n: number, seen: string, denied: string): Step[] => [
  { sfx: 'static' }, ...shore(`s.${n}`),
  { choice: [opt(seen, [{ set: `told-${n}` }]), opt(denied, say(`q.${n}`))] },
  ...say(`w${n}.end`), cg('cg-log'), ...log(`g.${n}`), { sleep: true },
];
const lastCall: Step[] = [
  { sfx: 'static' }, ...shore('s.5'),
  { choice: [opt('w5.o.nothing', []), opt('w5.o.silent', [])] },
  ...say('w5.end'), cg('cg-log'), ...log('g.5'), { sleep: true },
];
/** What he told Shore last time, in his own voice. */
const back = (n: number): Step => ({ when: told(n), then: [{ sfx: 'static' }, ...echo(`e.${n}`), ...say(`e.${n}b`)] });

const arrive: Step[] = [
  { go: 'bridge' }, ...say('w5.in'),
  cg('cg-rise'), ...say('w5.rise', 'w5.over', 'w5.rise2'),
  { sfx: 'sting' }, cg('cg-behind'), ...say('w5.glass'), back(4),
  { mark: true }, { puzzle: 'still' },
];
const morning: Step[] = [
  { mark: true }, { go: 'bridge' }, cg('cg-sun'), ...say('z.1'), bare, ...say('z.2'),
  moving('cg-last'), ...say('z.3'),
  { end: true },
];

const game: Game = {
  id: 'the-wall',
  rev: 1,
  tapeNo: 14,
  extra: 2,
  minutes: 35,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  difficulty: 'story',
  oneEnding: true,
  cover: 'cover.webp',
  start: 'bridge',
  cuts: true,
  intro: [
    { mark: true },
    cg('cg-harbour'), ...say('i.1', 'i.2'), cg('cg-sun'), ...say('i.3'), bare, { give: 'cloth' }, ...say('i.4'),
  ],
  nights: {
    count: 6,
    forced: [],
    labels: ['time.1', 'time.2', 'time.3', 'time.4', 'time.5', 'time.6'],
    wake: [
      [{ mark: true }, { go: 'bridge' }, ...say('w2.1'), back(1)],
      [{ mark: true }, { go: 'bridge' }, ...say('w3.1'), back(2), ...frank('w3.f1')],
      [{ mark: true }, { go: 'bridge' }, ...say('w4.1'), ...frank('w4.f1'), back(3)],
      [{ mark: true }, { go: 'bridge' }, ...say('w5.1', 'w5.go')],
      morning,
    ],
  },
  audio: {
    bed: [],
    music: 0.5,
    voice: Object.fromEntries([1, 2, 3, 4, 5].flatMap((n) => [[`who.shore|s.${n}`, [`s${n}`, 1]], [`who.log|g.${n}`, [`g${n}`, 1]], ...(n < 5 ? [[`who.echo|e.${n}`, [`e${n}`, 1]]] : [])])),
  },
  theme: { box: 'rgba(9, 13, 17, 0.9)', edge: '#4f6a78', plate: '#b9c9cf', ink: '#0c1216', text: '#e3e8e8' },
  cast: { 'who.frank': [{ if: early, file: 'frank.webp' }, { file: 'frank-2.webp' }] },
  items: [
    { id: 'cloth', name: 'it.cloth', desc: 'it.cloth.d', icon: 'M4 6c4-2 6 2 10 0s6 0 6 0v12c-4 2-6-2-10 0s-6 0-6 0z' },
    { id: 'key', name: 'it.key', desc: 'it.key.d', icon: 'M7 8a3 3 0 1 0 0.1 0z M10 11h11 M17 11v4 M20 11v3' },
    { id: 'photo', name: 'it.photo', desc: ['it.photo.1', 'it.photo.2', 'it.photo.3', 'it.photo.4', 'it.photo.5', 'it.photo.5'], icon: 'M5 3h14v18H5z M7 5h10v10H7z' },
    { id: 'old', name: 'it.old', desc: 'it.old.d', icon: 'M6 3h13v18H6z M6 3v18 M9 3v18 M12 8h4' },
    { id: 'coal', name: 'it.coal', desc: 'it.coal.d', icon: 'M6 7h12v14H6z M6 7a6 2 0 0 1 12 0 M6 12h12' },
  ],

  scenes: [
    {
      id: 'bridge', name: 'scene.bridge', art: ['bridge.webp', 'bridge.webp', 'bridge.webp', 'bridge-near.webp', 'bridge-near.webp', 'bridge-day.webp'], music: AIR, exits: [],
      hotspots: [
        { ...spot('frank', [36.5, 26, 27.7, 74], [{ if: W3, do: frank('w3.f2') }, { do: frank('w4.f1') }], any(W3, all(W4, no('solved:wall4')))), art: 'frank-2.webp', light: { from: 'right', level: 0.7 } },
        spot('card', [31.5, 35, 9, 15], [{ do: say('l.card') }]),
        spot('scope', [8, 50, 21, 21], [
          { if: all(W1, no('solved:lamp')), do: say('w1.dark') },
          { if: all(W1, no('solved:wall1')), do: [...say('w1.wipe'), { puzzle: 'wall1' }] },
          { if: all(W2, no('flag:told')), do: say('w2.r.frank') },
          { if: all(W2, no('solved:wall2')), do: [...say('w2.wipe'), { puzzle: 'wall2' }] },
          { if: W3, do: say('l.scope3') },
          { if: all(W4, no('solved:wall4')), do: [...say('w4.wipe'), { puzzle: 'wall4' }] },
          { if: all(W5, no('flag:trail-1')), do: say('w5.r.bunk') },
          { if: all(W5, no('flag:trail-2')), do: say('w5.r.mess') },
          { if: W5, do: say('w5.r.deck') },
          { do: say('l.scope') },
        ]),
        spot('log', [0, 71, 29, 15], [{ if: early, do: say('l.log') }, { do: say('l.log3') }]),
        spot('radio', [71, 60, 20, 14], [
          { if: all(W1, no('item:key')), do: say('w1.r.frank') },
          { if: all(W1, no('solved:lamp')), do: say('w1.r.lamp') },
          { if: all(W1, no('solved:wall1')), do: say('r.look') },
          { if: W1, do: call(1, 'w1.o.man', 'w1.o.ice') },
          { if: all(W2, no('flag:told')), do: say('w2.r.frank') },
          { if: all(W2, no('solved:wall2')), do: say('r.look') },
          { if: all(W2, no('item:old')), do: say('w2.r.drawer') },
          { if: all(W2, no('solved:sweep')), do: say('w2.r.water') },
          { if: W2, do: call(2, 'w2.o.lights', 'w2.o.empty') },
          { if: all(W3, no('item:coal')), do: say('w3.r.coal') },
          { if: all(W3, no('solved:head')), do: say('w3.r.lamp') },
          { if: W3, do: call(3, 'w3.o.rail', 'w3.o.none') },
          { if: all(W4, no('solved:wall4')), do: say('r.look') },
          { if: all(W4, no('flag:bunk')), do: say('w4.r.frank') },
          { if: W4, do: call(4, 'w4.o.bed', 'w4.o.none') },
          { if: no('flag:trail-1'), do: say('w5.r.bunk') },
          { if: no('flag:trail-2'), do: say('w5.r.mess') },
          { do: say('w5.r.deck') },
        ]),
        spot('wheel', [37, 54, 26, 32], [
          { if: all(W2, 'solved:wall2', no('flag:passed')), do: [
            { mark: true }, cg('cg-tail'), ...say('w2.tail'),
            { choice: [opt('w2.o.go', over('tail')), opt('w2.o.stay', [bare, ...say('w2.stay'), { set: 'passed' }])] },
          ] },
          { if: early, do: say('l.wheel') },
          { do: say('l.wheel3') },
        ], no(any(W3, all(W4, no('solved:wall4'))))),
        spot('mugs', [79, 75, 18, 13], [{ do: say('l.mugs') }]),
        spot('frame', [91.5, 60, 8.5, 15], [{ do: say('l.frame') }]),
        way('deck', [21, 87, 18, 13]),
        way('mess', [42, 87, 18, 13]),
        way('cabin', [78, 89.5, 22, 10.5]),
      ],
    },
    {
      id: 'deck', name: 'scene.deck', art: ['deck.webp', 'deck.webp', 'deck.webp', 'deck-near.webp', 'deck-near.webp', 'deck-near.webp'], music: AIR, exits: [],
      hotspots: [
        spot('lamp', [38, 30, 21, 52], [
          { if: all(W1, no('item:key')), do: say('w1.needkey') },
          { if: all(W1, no('solved:lamp')), do: [{ puzzle: 'lamp' }] },
          { if: any(all(W2, no('solved:wall2')), all(W4, no('solved:wall4')), W5), do: say('l.lamp2') },
          { if: all(W2, 'solved:wall2', no('solved:sweep')), do: [...say('w2.lamp'), { mark: true }, { puzzle: 'sweep' }] },
          { if: all(W3, no('item:coal')), do: say('w3.needcoal') },
          { if: all(W3, no('solved:head')), do: [...say('w3.lamp'), { mark: true }, { puzzle: 'head' }] },
          { do: say('l.lamp') },
        ]),
        spot('sea', [4, 46, 26, 14], [
          { if: all(W2, 'solved:wall2', no('solved:sweep')), do: say('w2.sea') },
          { if: all(W5, 'flag:trail-2'), do: [...say('w5.sea', 'w5.sea2', 'w5.trail'), { set: 'trail-3' }] },
          { if: early, do: say('l.sea') },
          { if: W3, do: say('l.sea3') },
          { do: say('l.sea4') },
        ]),
        spot('buoy', [77, 41, 20, 17], [{ if: near, do: say('l.buoy4') }, { do: say('l.buoy') }]),
        { ...way('bridge', [39, 86, 22, 14]), rules: [{ if: all(W5, 'flag:trail-3'), do: arrive }, { do: [{ go: 'bridge' }] }] },
      ],
    },
    {
      id: 'mess', name: 'scene.mess', art: 'mess.webp', music: AIR, exits: [],
      hotspots: [
        { ...spot('frank', [49, 26, 27.7, 74], [
          { if: all(W1, no('item:key')), do: [...frank('w1.f1', 'w1.f2'), { give: 'key' }, { sfx: 'pick' }, ...frank('w1.f3'), { give: 'photo' }] },
          { if: all(W2, no('flag:told')), do: [...frank('w2.f1', 'w2.f2'), { set: 'told' }] },
          { do: frank('l.frank') },
        ], early), art: 'frank.webp', light: { from: 'left', level: 0.8 } },
        spot('globe', [21, 24, 14, 18], [{ do: say('l.globe') }]),
        spot('table', [21, 46, 34, 18], [{ if: all(W5, 'flag:trail-1', no('flag:trail-2')), do: [...say('w5.table', 'w5.table2'), { set: 'trail-2' }] }, { if: near, do: say('l.table4') }, { do: say('l.table') }]),
        spot('stove', [72, 43, 16, 45], [{ do: say('l.stove') }]),
        way('bridge', [21, 86, 18, 14]),
        way('engine', [42, 86, 18, 14]),
      ],
    },
    {
      id: 'cabin', name: 'scene.cabin', art: [{ if: all(W4, 'solved:wall4', no('flag:bunk')), file: 'cabin-4.webp' }, { file: 'cabin.webp' }], music: AIR, exits: [],
      hotspots: [
        spot('bunk2', [23, 28, 55, 18], [
          { if: all(W4, 'solved:wall4', no('flag:bunk')), do: [
            ...say('w4.bunk'), { mark: true },
            { choice: [opt('w4.o.pull', over('bunk')), opt('w4.o.back', [...say('w4.back'), { go: 'bridge' }, { set: 'bunk' }])] },
          ] },
          { if: W5, do: [...say('w5.bunk', 'w5.bunk2'), { set: 'trail-1' }] },
          { do: say('l.bunkb') },
        ]),
        spot('bunk', [23, 58, 55, 19], [{ do: say('l.bunk') }]),
        spot('drawer', [36, 80, 28, 14], [
          { if: W1, do: say('l.drawer') },
          { if: no('item:old'), do: [...say('w2.drawer'), { give: 'old' }, { sfx: 'pick' }, { puzzle: 'map' }] },
          { if: no('solved:map'), do: [{ puzzle: 'map' }] },
          { do: say('l.drawer2') },
        ]),
        way('bridge', [0, 40, 9, 40]),
      ],
    },
    {
      id: 'engine', name: 'scene.engine', art: 'engine.webp', music: AIR, exits: [],
      hotspots: [
        spot('engine', [38, 30, 26, 44], [{ if: early, do: say('l.engine') }, { do: say('l.engine3') }]),
        spot('shaft', [43, 77, 14, 21], [{ do: say('l.shaft') }]),
        spot('locker', [69, 18, 21, 55], [
          { if: all(W3, no('item:coal')), do: [...say('w3.locker'), { puzzle: 'lock' }] },
          { do: say('l.locker') },
        ]),
        way('mess', [21, 84, 20, 16]),
      ],
    },
  ],

  puzzles: [
    { id: 'lamp', name: 'pz.lamp', prompt: 'pz.lamp.p', kind: 'order', cards: ['pz.lamp.1', 'pz.lamp.2', 'pz.lamp.3', 'pz.lamp.4', 'pz.lamp.5'], solved: [{ sfx: 'power' }, cg('cg-beam'), ...say('w1.lit'), bare] },
    { id: 'wall1', name: 'pz.scope', prompt: 'pz.scope.p', kind: 'scope', art: 'wall-1.webp',
      finds: [{ at: [30, 77], note: 'w1.s.buoy' }, { at: [37, 50], note: 'w1.s.crack' }, { at: [71.5, 29], note: 'w1.s.man' }],
      solved: say('w1.after') },
    { id: 'wall2', name: 'pz.scope', prompt: 'pz.scope.p', kind: 'scope', art: 'wall-2.webp',
      finds: [{ at: [22, 51], note: 'w2.s.plane' }, { at: [37, 53], note: 'w2.s.light' }, { at: [71.5, 30], note: 'w2.s.man', art: 'wall-3.webp' }],
      solved: [
        { mark: true }, moving('cg-wave'), ...say('w2.wave'),
        { choice: [opt('w2.o.signal', over('signal')), opt('w2.o.leave', [bare, ...say('w2.gone')])] },
      ] },
    { id: 'sweep', name: 'pz.sweep', prompt: 'pz.sweep.p', kind: 'sweep', art: 'wall-2.webp', back: 'sweep-back.webp', at: 34, lure: 'w2.lure', seen: 'w2.seen', stop: 'w2.stop',
      solved: [moving('cg-water', 1300), ...say('w2.water'), bare], fail: over('back') },
    { id: 'map', name: 'pz.map', prompt: 'pz.map.p', kind: 'pieces', art: 'map.webp', cols: 3, rows: 3, solved: [cg('map'), ...say('w2.map'), bare] },
    { id: 'lock', name: 'pz.lock', prompt: 'pz.lock.p', kind: 'code', answer: '4471', solved: [{ sfx: 'lock' }, { give: 'coal' }, ...say('w3.coal'), { sfx: 'drip' }] },
    { id: 'head', name: 'pz.head', prompt: 'pz.head.p', kind: 'hold', ms: 13000, longer: { if: all(told(1), told(2)), ms: 20000 }, art: ['head-1.webp'], sound: 'key',
      button: 'pz.head.b', slip: 'pz.head.slip', lines: ['w3.h1', 'w3.h2', 'w3.h3'],
      solved: [{ sfx: 'sting' }, cg('cg-rail'), ...say('w3.rail'), bare, { sfx: 'sign' }, ...say('w3.rail2')], fail: over('sky') },
    { id: 'wall4', name: 'pz.scope', prompt: 'pz.scope.p', kind: 'scope', art: 'wall-4.webp',
      finds: [{ at: [26, 31], note: 'w4.s.crowd' }, { at: [48, 31], note: 'w4.s.bow' }, { at: [71, 31], note: 'w4.s.one' }],
      solved: [
        ...below('w4.b1'), ...say('w4.call'), ...below('w4.b2'), { mark: true },
        { choice: [opt('w4.o.go', over('below')), opt('w4.o.stay', [{ sfx: 'door' }, ...say('w4.shut', 'w4.nofrank')])] },
      ] },
    { id: 'still', name: 'pz.still', prompt: 'pz.still.p', kind: 'hold', ms: 16000, longer: { if: often, ms: 26000 }, art: ['face-1.webp', 'face-2.webp', 'face-3.webp'], sound: 'drip',
      full: true, button: 'pz.still.b', slip: 'pz.still.slip', lines: ['w5.h1', 'w5.h2', 'w5.h3'],
      solved: [{ sfx: 'sign' }, ...say('w5.pass'), ...lastCall], fail: over('face') },
  ],

  deadlines: [],

  overs: {
    signal: { art: 'over-signal.webp', lines: ['ov.signal.c'] },
    back: { art: 'over-back.webp', lines: ['ov.back.c'] },
    tail: { art: 'over-tail.webp', lines: ['ov.tail.c'] },
    sky: { art: 'over-sky.webp', lines: ['ov.sky.c'] },
    below: { art: 'over-below.webp', lines: ['ov.below.c'] },
    bunk: { art: 'over-bunk.webp', lines: ['ov.bunk.c'] },
    face: { art: 'over-face.webp', lines: ['ov.face.c'] },
  },

  endings: {
    good: { title: 'end.title', lines: ['end.1'], art: 'cg-last-1.webp' },
    gameover: { title: 'over.title', lines: ['ov.sky.c'] },
  },
  text,
};

export default game;
