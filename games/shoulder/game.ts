// Tape 08: Shoulder. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// No clock. Four stretches (`nights`): evening, dusk, dark, late. The light goes with each one.
// What the thing does is a deception every time: the option that looks sensible is the wrong one, and what
// tells them apart was seen in the evening or lies in what other people left behind. Every wrong move
// names its own game over (`overs`), and `mark` lets the player take that moment again.
import type { Cond, Game, Hotspot, Option, Pick, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const wade = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.wade' }));
const voice = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.voice' }));
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
const bare: Step = { cg: null };
const over = (id: string): Step => ({ end: 'gameover', over: id });
const opt = (text: string, then: Step[], cond?: Cond): Option => ({ text, then, if: cond });
const look = (id: string): Rule[] => [{ do: say(id) }];
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
const night = (n: number): Cond => `night:${n}`;
const no = (cond: Cond): Cond => ({ not: cond });
/** The insects stop while it is near: the rooms' sound drops to the wind alone (see `AIR`). */
const hush: Step = { set: 'hush' };
const unhush: Step = { unset: 'hush' };
/** No music in this tape. What loops in every scene is the place itself: evening birds, then the night insects, or only the wind. */
const AIR: Pick = [{ if: 'flag:hush', file: 'a-still.ogg' }, { if: 'night:1', file: 'a-evening.ogg' }, { file: 'a-night.ogg' }];

// ---- evening: the truck that stops ------------------------------------------------
const meetWade: Step[] = [
  ...say('e.wait.1'),
  { sfx: 'static' },
  cg('cg-wade'),
  ...say('e.wade.1', 'e.wade.2'),
  ...wade('e.wade.3'),
  ...say('e.wade.4'),
  ...wade('e.wade.5', 'e.wade.6'),
  ...say('e.wade.7'),
  ...wade('e.wade.8'),
  cg('cg-leave'),
  ...say('e.wade.9', 'e.wade.10'),
  bare,
  { sleep: true },
];

// ---- dusk: the voice from the trail ------------------------------------------------
const followVoice: Step[] = [{ sfx: 'sting' }, cg('over-voice'), ...say('v.go.1'), over('voice')];
const voiceAgain: Step = {
  choice: [opt('v.opt.go2', followVoice), opt('v.opt.back', say('v.back.1'))],
};
const trailhead: Step[] = [
  ...say('d.trail.1'),
  hush,
  ...say('d.trail.2'),
  { mark: true },
  cg('cg-trailhead'),
  ...say('v.1'),
  ...voice('v.2'),
  ...say('v.3'),
  {
    choice: [
      opt('v.opt.go', followVoice),
      opt('v.opt.wait', [...say('v.wait.1'), ...voice('v.2'), ...say('v.wait.2'), voiceAgain]),
      opt('v.opt.back', say('v.back.1')),
    ],
  },
  bare,
  unhush,
  ...say('v.after.1'),
  { sleep: true },
];

// ---- dark: the shelter, the thing, the one by the car --------------------------------
const meetIt: Step[] = [
  hush,
  ...say('k.leave.1'),
  { mark: true },
  { sfx: 'sign' },
  cg('cg-it'),
  ...say('k.it.1', 'k.it.2'),
  {
    choice: [
      opt('k.opt.shine', [{ sfx: 'sting' }, cg('over-shine'), ...say('k.shine.1'), over('shine')]),
      opt('k.opt.off', [cg('cg-black'), ...say('k.off.1', 'k.off.2')]),
      opt('k.opt.floor', [...say('k.floor.1'), cg('cg-black'), ...say('k.off.2')]),
    ],
  },
  bare,
  unhush,
  { go: 'bend' },
  ...say('k.down.1'),
  hush,
  { mark: true },
  cg('cg-double'),
  ...say('k.double.1', 'k.double.2'),
  {
    choice: [
      opt('k.opt.down', [{ sfx: 'sting' }, cg('over-double'), ...say('k.walk.1'), over('double')]),
      opt('k.opt.shout', [...say('k.shout.1'), { choice: [opt('k.opt.down2', [{ sfx: 'sting' }, cg('over-double'), ...say('k.walk.1'), over('double')]), opt('k.opt.stay', say('k.stay.1'))] }]),
      opt('k.opt.stay', say('k.stay.1')),
    ],
  },
  bare,
  unhush,
  ...say('k.after.1'),
  { sleep: true },
];

// ---- late: the lights, then the truck -----------------------------------------------
const ask = (id: string, flag: string): Option => opt(`l.ask.${id}`, [...say(`l.ask.${id}.me`), ...wade(`l.ask.${id}.r`), { set: flag }], no(`flag:${flag}`));
/** Three things to ask, each once, in any order; then the door. */
const questions = (left: number): Step => ({
  choice: [
    ask('load', 'q-load'),
    ask('late', 'q-late'),
    ask('town', 'q-town'),
    opt('l.ask.none', []),
  ].map((o) => (left > 1 && o.text !== 'l.ask.none' ? { ...o, then: [...o.then, questions(left - 1)] } : o)),
});
/** The ride. Nothing the player does in the cab changes where it goes: he only has the words Wade said, the road comes round again, and the door has no handle. */
const nods = (id: string, line: string): Option => opt(`ride.opt.${id}`, [...say(`ride.${id}`), ...wade(line)]);
const ride: Step[] = [
  { sfx: 'door' },
  cg('cg-ride-1'),
  ...say('l.in.1', 'ride.1', 'ride.2'),
  ...wade('e.wade.3'),
  ...say('ride.3'),
  { choice: [nods('ans', 'l.truck.3'), nods('stop', 'l.truck.3'), nods('mute', 'l.truck.3')] },
  ...say('ride.4'),
  cg('cg-ride-pass'),
  ...say('ride.5', 'ride.6'),
  {
    choice: [
      opt('ride.opt.door', [cg('cg-ride-door'), ...say('ride.door')]),
      opt('ride.opt.still', say('ride.still')),
    ],
  },
  { sfx: 'sting' },
  cg('over-ride'),
  ...say('ride.7'),
  over('ride'),
];

const truckBack: Step[] = [
  ...say('l.wait.1'),
  hush,
  { mark: true },
  cg('cg-lights'),
  ...say('l.lights.1', 'l.lights.2'),
  {
    choice: [
      opt('l.opt.run', [{ sfx: 'sting' }, cg('over-lights'), ...say('l.run.1'), over('lights')]),
      opt('l.opt.flash', [{ sfx: 'sting' }, cg('over-lights'), ...say('l.flash.1'), over('lights')]),
      opt('l.opt.hide', [cg('cg-black'), ...say('l.hide.1', 'l.hide.2')]),
    ],
  },
  bare,
  ...say('l.truck.1'),
  { mark: true },
  { sfx: 'static' },
  cg('cg-wade-back'),
  ...say('l.truck.2'),
  ...wade('l.truck.3'),
  ...say('l.truck.4'),
  questions(3),
  ...wade('l.door.1'),
  ...say('l.door.2'),
  {
    choice: [
      opt('l.opt.in', ride),
      opt('l.opt.no', [...say('l.no.1'), ...wade('l.truck.3'), ...say('l.no.2')]),
    ],
  },
  bare,
  { end: true },
];

const game: Game = {
  id: 'shoulder',
  rev: 1,
  tapeNo: 8,
  minutes: 25,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  difficulty: 'normal',
  cover: 'cover.webp',
  start: 'shoulder',
  cuts: true,
  intro: [cg('cg-dead'), ...say('i.1', 'i.2', 'i.3'), bare, ...say('i.4')],
  nights: {
    count: 4,
    forced: [],
    labels: [1, 2, 3, 4].map((n) => `night.${n}`),
    wake: [
      say('d.wake.1', 'd.wake.2'),
      [...say('k.wake.1'), { when: 'item:flashlight', then: say('k.wake.has'), else: [...say('k.wake.take'), { give: 'flashlight' }] }, ...say('k.wake.2')],
      [...say('l.wake.1', 'l.wake.2')],
    ],
  },
  audio: {
    bed: [],
    music: 0.5,
    voice: {
      'who.wade|e.wade.3': ['w-e3', 0.9],
      'who.wade|e.wade.5': ['w-e5', 0.9],
      'who.wade|e.wade.6': ['w-e6', 0.9],
      'who.wade|e.wade.8': ['w-e8', 0.9],
      'who.voice|v.2': ['v-call', 0.8],
      'who.wade|l.truck.3': ['w-back', 0.9],
      'who.wade|l.ask.load.r': ['w-load', 0.9],
      'who.wade|l.ask.late.r': ['w-late', 0.9],
      'who.wade|l.ask.town.r': ['w-town', 0.9],
      'who.wade|l.door.1': ['w-door', 0.9],
      '|pz.radio.2': ['r-2', 0.8],
      '|pz.radio.3': ['r-3', 0.8],
    },
  },
  theme: { box: 'rgba(8, 10, 9, 0.9)', edge: '#6f7a63', plate: '#c9cfb4', ink: '#12160f', text: '#e6e8dc' },

  items: [
    { id: 'flashlight', name: 'it.flashlight', desc: 'it.flashlight.d', icon: 'M4 9h9l4-3h3v12h-3l-4-3H4z M8 9v6', key: true },
    { id: 'polaroid', name: 'it.polaroid', desc: 'it.polaroid.d', icon: 'M5 3h14v18H5z M8 6h8v8H8z', key: true },
    { id: 'flyer', name: 'it.flyer', desc: 'it.flyer.d', icon: 'M6 3h12v18H6z M9 7h6 M9 11h6 M9 15h4', key: true },
    { id: 'logpage', name: 'it.logpage', desc: 'it.logpage.d', icon: 'M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5 M5 4l3 3', key: true },
    { id: 'keys', name: 'it.keys', desc: 'it.keys.d', icon: 'M8 8a4 4 0 1 0 0.1 0z M11 14l8 6 M16 18l2-2 M14 16l2-2', key: true },
  ],

  scenes: [
    {
      id: 'shoulder',
      name: 'scene.shoulder',
      art: ['shoulder-1.webp', 'shoulder-2.webp', 'shoulder-3.webp', 'shoulder-3.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('hood', [54, 34, 18, 15], [
          { if: 'solved:fuse', do: say('sh.hood.done') },
          { do: [...say('sh.hood.1'), { puzzle: 'fuse' }] },
        ]),
        spot('door', [51, 43, 10, 26], [{ do: [{ go: 'car' }] }]),
        spot('rail', [2, 50, 18, 18], [{ if: night(1), do: say('sh.rail.1') }, { if: night(2), do: say('sh.rail.2') }, { do: say('sh.rail.3') }]),
        spot('road', [78, 50, 18, 24], [
          { if: night(1), do: meetWade },
          { if: night(4), do: truckBack },
          { do: say('sh.road.2') },
        ]),
        spot('uphill', [72, 28, 12, 12], [
          { if: night(1), do: say('sh.up.1') },
          { if: night(4), do: say('sh.up.4') },
          { do: [...say('sh.up.2'), { go: 'bend' }] },
        ]),
      ],
    },
    {
      id: 'car',
      name: 'scene.car',
      art: ['car-1.webp', 'car-2.webp', 'car-3.webp', 'car-3.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('radio', [52, 71, 13, 10], [
          { if: 'solved:radio', do: say('car.radio.done') },
          { do: [...say('car.radio.1'), { puzzle: 'radio' }] },
        ]),
        spot('sticker', [47, 69, 5, 9], look('car.sticker')),
        spot('glovebox', [70, 72, 26, 20], [
          { if: 'item:flashlight', do: say('car.glove.manual') },
          { do: [...say('car.glove.1'), { give: 'flashlight' }, { sfx: 'pick' }, ...say('car.glove.manual')] },
        ]),
        spot('mirror', [38, 12, 22, 11], [{ if: night(1), do: say('car.mirror.1') }, { if: night(4), do: say('car.mirror.4') }, { do: say('car.mirror.2') }]),
        spot('out', [1, 68, 17, 28], [{ do: [{ go: 'shoulder' }] }]),
      ],
    },
    {
      id: 'bend',
      name: 'scene.bend',
      art: ['bend-2.webp', 'bend-2.webp', 'bend-3.webp', 'bend-3.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('post', [27, 44, 6, 15], look('bend.post')),
        spot('deer', [50, 45, 6, 8], [{ if: night(2), do: [cg('cg-deer'), ...say('bend.deer.1', 'bend.deer.2')] }, { do: say('bend.deer.3') }]),
        spot('below', [10, 52, 11, 15], [{ if: night(2), do: say('bend.below.2') }, { do: say('bend.below.3') }]),
        spot('down', [55, 80, 30, 17], [{ do: [{ go: 'shoulder' }] }]),
        spot('up', [68, 46, 18, 14], [{ do: [...say('bend.up'), { go: 'overlook' }] }]),
      ],
    },
    {
      id: 'overlook',
      name: 'scene.overlook',
      art: ['overlook-2.webp', 'overlook-2.webp', 'overlook-3.webp', 'overlook-3.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('wagon', [6, 55, 38, 22], [
          { if: 'solved:photos', do: say('ov.wagon.done') },
          { if: 'item:polaroid', do: [...say('ov.wagon.again'), { puzzle: 'photos' }] },
          { do: [cg('cg-wagon'), ...say('ov.wagon.1', 'ov.wagon.2'), { give: 'polaroid' }, { sfx: 'pick' }, ...say('ov.wagon.3'), { puzzle: 'photos' }] },
        ]),
        spot('board', [46, 45, 13, 18], [
          { if: 'item:flyer', do: say('ov.board.done') },
          { do: [...say('ov.board.1'), { puzzle: 'flyer' }] },
        ]),
        spot('box', [62, 58, 7, 12], [
          { if: 'item:logpage', do: say('ov.box.done') },
          { do: [...say('ov.box.1'), { puzzle: 'register' }] },
        ]),
        spot('trailsign', [71, 46, 9, 14], look('ov.sign')),
        spot('trail', [83, 54, 13, 27], [
          { if: night(2), do: trailhead },
          { do: [...say('ov.trail.3'), { go: 'trail' }] },
        ]),
        spot('back', [30, 85, 40, 13], [{ do: [{ go: 'bend' }] }]),
      ],
    },
    {
      id: 'trail',
      name: 'scene.trail',
      art: 'trail-3.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('bark', [18, 8, 14, 56], [{ do: [cg('cg-bark'), ...say('tr.bark.1', 'tr.bark.2')] }]),
        spot('boot', [47, 69, 10, 12], look('tr.boot')),
        spot('on', [45, 43, 14, 17], [{ do: [...say('tr.on'), { go: 'shelter' }] }]),
        spot('back', [30, 86, 40, 12], [{ do: [{ go: 'overlook' }] }]),
      ],
    },
    {
      id: 'shelter',
      name: 'scene.shelter',
      art: 'shelter-3.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('phone', [74, 37, 13, 21], look('st.phone')),
        spot('wall', [46, 24, 27, 20], [{ do: [cg('cg-wall'), ...say('st.wall.1', 'st.wall.2', 'st.wall.3')] }]),
        spot('pile', [39, 65, 28, 16], [
          { if: 'item:keys', do: say('st.pile.done') },
          { do: [cg('cg-pile'), ...say('st.pile.1', 'st.pile.2'), { give: 'keys' }, { sfx: 'pick' }, ...say('st.pile.3')] },
        ]),
        spot('leave', [3, 30, 22, 36], [{ do: meetIt }]),
      ],
    },
  ],

  puzzles: [
    { id: 'radio', name: 'pz.radio', prompt: 'pz.radio.p', kind: 'code', answer: '1410', solved: [{ sfx: 'static' }, ...say('pz.radio.1', 'pz.radio.2', 'pz.radio.3')] },
    { id: 'fuse', name: 'pz.fuse', prompt: 'pz.fuse.p', kind: 'order', cards: ['pz.fuse.a', 'pz.fuse.b', 'pz.fuse.c', 'pz.fuse.d'], solved: say('pz.fuse.1', 'pz.fuse.2') },
    { id: 'photos', name: 'pz.photos', prompt: 'pz.photos.p', kind: 'order', cards: ['pz.photos.a', 'pz.photos.b', 'pz.photos.c', 'pz.photos.d'], solved: [cg('cg-photos'), ...say('pz.photos.1', 'pz.photos.2')] },
    { id: 'flyer', name: 'pz.flyer', prompt: 'pz.flyer.p', kind: 'pieces', art: 'flyer.webp', cols: 3, rows: 2, solved: [...say('pz.flyer.1', 'pz.flyer.2'), { give: 'flyer' }, { sfx: 'pick' }] },
    { id: 'register', name: 'pz.register', prompt: 'pz.register.p', kind: 'code', answer: '216', solved: [{ sfx: 'lock' }, cg('cg-log'), ...say('pz.register.1', 'pz.register.2', 'pz.register.3'), { give: 'logpage' }, { sfx: 'pick' }] },
  ],

  deadlines: [],

  overs: {
    voice: { art: 'over-voice.webp', lines: ['over.voice.1', 'over.voice.2'] },
    shine: { art: 'over-shine.webp', lines: ['over.shine.1', 'over.shine.2'] },
    double: { art: 'over-double.webp', lines: ['over.double.1', 'over.double.2'] },
    lights: { art: 'over-lights.webp', lines: ['over.lights.1', 'over.lights.2'] },
    ride: { art: 'over-ride.webp', lines: ['over.ride.1', 'over.ride.2'] },
  },

  endings: {
    good: { title: 'end.good.t', lines: ['end.good.1', 'end.good.2', 'end.good.3'], art: 'end-good.webp' },
    normal: { title: 'end.normal.t', lines: ['end.normal.1', 'end.normal.2', 'end.normal.3'], art: 'end-normal.webp' },
    bad: { title: 'end.bad.t', lines: ['end.bad.1', 'end.bad.2'], art: 'end-bad.webp' },
    gameover: { title: 'end.over.t', lines: ['end.over.1'] },
  },

  text,
};

export default game;
