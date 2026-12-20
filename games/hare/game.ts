// Tape 07: The Hare and the Tortoise. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// No clock, no items, one ending. Four parts: the race (a storybook), the loop, the ritual, the walk out.
// Every wrong move is game over or leads to it, and `mark` lets the player take that moment again.
import type { Game, Hotspot, Pick, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const by = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who }));
const hoppy = by('who.hoppy');
const sam = by('who.sam');
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
const bare: Step = { cg: null };
const over = (id: string): Step => ({ end: 'gameover', over: id });

// ---- the loop -------------------------------------------------------------------
/** A wrong way leads back under the oak; the third one is the last of Hoppy's breath. */
const lost: Step[] = [
  { level: 1 },
  { sfx: 'static' },
  { go: 'oak' },
  {
    when: 'level:3',
    then: [cg('cg-tired'), ...say('tired.1'), over('tired')],
    else: [{ when: 'level:2', then: say('back.2'), else: say('back.1') }],
  },
];

const way = (id: string, name: string, at: Hotspot['at'], then: Step[]): Hotspot => ({ id, name, at, rules: [{ do: then }] });
const map = (at: Hotspot['at']): Hotspot => way('map', 'hs.map', at, [{ cg: 'map.webp' }, ...say('map.1')]);

/** The place as it was, then worse with each wrong turn. */
const worn = (base: string, one: string, two: string): Pick => [
  { if: 'level:2', file: two },
  { if: 'level:1', file: one },
  { file: base },
];
const fork = worn('m-worn1.ogg', 'm-worn1.ogg', 'm-worn2.ogg');

// ---- the ritual -------------------------------------------------------------------
const ritual: Step[] = [
  { solve: 'way' },
  { sfx: 'sting' },
  { go: 'ring' },
  ...say('c.1'),
  cg('cg-faces'),
  ...say('c.2'),
  bare,
  ...say('c.3', 'c.4'),
  { mark: true },
];

const together: Step[] = [
  cg('cg-ask'),
  ...say('a.1'),
  ...hoppy('a.2'),
  ...sam('a.3'),
  { go: 'path' },
  bare,
  ...say('p.1'),
  { mark: true },
  { puzzle: 'walk' },
];

const game: Game = {
  id: 'hare',
  rev: 3,
  tapeNo: 7,
  minutes: 12,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  cover: 'cover.webp',
  start: 'oak',
  cuts: true,
  oneEnding: true,
  intro: [
    cg('start'),
    ...say('r.1', 'r.2'),
    ...hoppy('r.3'),
    ...sam('r.4'),
    cg('lead'),
    ...say('r.5'),
    cg('nap'),
    ...say('r.6'),
    cg('arrive'),
    ...say('r.7'),
    { sfx: 'static' },
    cg('wake'),
    ...say('w.1'),
    ...hoppy('w.2'),
    { set: 'looped' },
    cg('oak-1'),
    ...say('w.3', 'w.4'),
    bare,
    ...say('w.5'),
    { mark: true },
  ],
  audio: {
    bed: [],
    music: 0.55,
    sfx: { clap: ['clap.ogg', 0.9], step: ['step.ogg', 0.8], sting: ['sting.ogg', 0.7] },
  },
  theme: { box: 'rgba(22, 16, 10, 0.9)', edge: '#a98f63', plate: '#e6d0a0', ink: '#22180b', text: '#f3e9d4' },

  items: [],

  scenes: [
    {
      id: 'oak',
      name: 'scene.oak',
      art: [
        { if: 'level:2', file: 'oak-3.webp' },
        { if: 'level:1', file: 'oak-2.webp' },
        { if: 'flag:looped', file: 'oak-1.webp' },
        { file: 'oak.webp' },
      ],
      music: [{ if: 'level:2', file: 'm-worn2.ogg' }, { if: 'flag:looped', file: 'm-worn1.ogg' }, { file: 'm-bright.ogg' }],
      exits: [],
      hotspots: [
        map([50, 54, 13, 21]),
        way('hollow', 'hs.hollow', [18, 69, 24, 10], say('oak.hollow')),
        way('onward', 'hs.onward', [77, 55, 20, 19], [...say('oak.onward'), { go: 'fork1' }]),
      ],
    },
    {
      id: 'fork1',
      name: 'scene.fork1',
      art: worn('fork1.webp', 'fork1-1.webp', 'fork1-2.webp'),
      music: fork,
      exits: [],
      hotspots: [
        way('bridge', 'hs.bridge', [11, 46, 26, 19], [{ go: 'fork2' }]),
        way('shrooms', 'hs.shrooms', [73, 27, 17, 25], lost),
        map([45, 54, 12, 22]),
      ],
    },
    {
      id: 'fork2',
      name: 'scene.fork2',
      art: worn('fork2.webp', 'fork2-1.webp', 'fork2-2.webp'),
      music: fork,
      exits: [],
      hotspots: [
        way('log', 'hs.log', [4, 38, 42, 34], lost),
        way('hill', 'hs.hill', [62, 13, 17, 30], [{ go: 'fork3' }]),
        map([50, 56, 12, 21]),
      ],
    },
    {
      id: 'fork3',
      name: 'scene.fork3',
      art: worn('fork3.webp', 'fork3-1.webp', 'fork3-2.webp'),
      music: 'm-worn2.ogg',
      exits: [],
      hotspots: [
        way('well', 'hs.well', [13, 31, 15, 26], lost),
        way('mill', 'hs.mill', [68, 13, 17, 30], ritual),
        map([43, 47, 13, 25]),
      ],
    },
    {
      id: 'ring',
      name: 'scene.ring',
      art: 'ring.webp',
      music: 'm-ritual-{lang}.ogg',
      exits: [],
      hotspots: [
        way('circle', 'hs.circle', [63, 24, 31, 46], [{ puzzle: 'clap' }]),
        way('sam', 'hs.sam', [41, 68, 18, 17], say('ring.sam')),
        way('gap', 'hs.gap', [5, 26, 15, 44], [
          ...say('gap.look'),
          {
            choice: [
              { text: 'gap.run', then: [{ sfx: 'sting' }, cg('cg-flee'), ...say('flee.1'), over('flee')] },
              { text: 'gap.stay', then: [] },
            ],
          },
        ]),
      ],
    },
    {
      id: 'path',
      name: 'scene.path',
      art: 'walk1.webp',
      music: 'm-wind.ogg',
      exits: [],
      hotspots: [way('walk', 'hs.walk', [30, 46, 42, 40], [{ puzzle: 'walk' }])],
    },
  ],

  puzzles: [
    // Choosing the right way at all three forks, with the map to read it from.
    { id: 'way', name: 'pz.way', prompt: 'pz.way.p', kind: 'talk', solved: [] },
    {
      id: 'clap',
      name: 'pz.clap',
      prompt: 'pz.clap.p',
      kind: 'clap',
      rounds: [
        [600, 600],
        [450, 450, 900],
        [900, 450, 450],
      ],
      sound: 'clap',
      fail: [{ sfx: 'sting' }, cg('cg-mistake'), ...say('miss.1'), over('mistake')],
      solved: together,
    },
    {
      id: 'walk',
      name: 'pz.walk',
      prompt: 'pz.walk.p',
      kind: 'walk',
      steps: 12,
      every: 1600,
      art: ['walk1.webp', 'walk2.webp', 'walk3.webp', 'walk4.webp'],
      sound: 'step',
      fail: [{ sfx: 'sting' }, cg('cg-ahead'), ...say('ahead.1'), over('ahead')],
      solved: [cg('walk5'), ...say('o.1'), ...hoppy('o.2'), { sfx: 'static' }, cg('cg-out'), ...say('o.3'), { end: true }],
    },
  ],

  deadlines: [],

  overs: {
    tired: { art: 'cg-tired.webp', lines: ['over.tired', 'end.over.1'] },
    flee: { art: 'cg-flee.webp', lines: ['over.flee', 'end.over.1'] },
    mistake: { art: 'cg-mistake.webp', lines: ['over.mistake', 'end.over.1'] },
    ahead: { art: 'cg-ahead.webp', lines: ['over.ahead', 'end.over.1'] },
  },

  endings: {
    good: { title: 'end.good.t', lines: ['end.good.1', 'end.good.2'], art: 'cg-out.webp' },
    gameover: { title: 'end.over.t', lines: ['end.over.1'] },
  },

  text,
};

export default game;
