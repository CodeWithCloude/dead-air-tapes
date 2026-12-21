// Tape 09: Water. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// A story tape: one ending (`oneEnding`) or a game over. Seven days (`nights`) without a clock.
// Each day ends at Yui's futon once that day's work is done; the night that follows is told there.
// Kenji never learns what he is in words: the drawing, the photographs, the notebook, Sato and the
// last camera say it. Every wrong move names its own game over, and `mark` lets the player take it again.
import type { Cond, Game, Hotspot, Option, Pick, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const as = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: `who.${who}` }));
const yui = as('yui');
const radio = as('radio');
const sato = as('sato');
const mori = as('mori');
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
const bare: Step = { cg: null };
const over = (id: string): Step[] => [{ sfx: 'sting' }, cg(`over-${id}`), ...say(`ov.${id}`), { end: 'gameover', over: id }];
const opt = (text: string, then: Step[], cond?: Cond): Option => ({ text, then, if: cond });
const look = (id: string): Rule[] => [{ do: say(id) }];
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
const day = (n: number): Cond => `night:${n}`;
const all = (...c: Cond[]): Cond => ({ all: c });
const no = (c: Cond): Cond => ({ not: c });
/** No music: every room loops the sound of the place itself. From day 5 the birds are gone and water drips and moves in the pipes. */
const AIR: Pick = [{ if: { any: [day(5), day(6), day(7)] }, file: 'a-wet.ogg' }, { file: 'a-home.ogg' }];
const go = (to: string): Rule[] => [{ do: [{ go: to }] }];

/** Drinking from the tap after the town said not to. */
const drink: Step[] = [{ mark: true }, ...say('tap.ask'), { choice: [opt('tap.opt.drink', over('tap')), opt('tap.opt.no', say('tap.no'))] }];

// ---- the nights, told at Yui's futon ------------------------------------------------
const night1: Step[] = [cg('cg-night1'), ...say('n1.1', 'n1.2'), ...yui('n1.yui'), ...say('n1.3'), bare, { sleep: true }];

const night2: Step[] = [
  ...say('n2.1'),
  cg('cg-hose'),
  ...say('n2.2', 'n2.3'),
  ...sato('n2.sato'),
  ...say('n2.4'),
  bare,
  { sleep: true },
];

const knock: Step[] = [
  ...say('n3.1'),
  { sfx: 'knock' },
  { mark: true },
  cg('cg-knock'),
  ...mori('n3.mori.1'),
  ...say('n3.2'),
  ...mori('n3.mori.2'),
  {
    choice: [
      opt('n3.opt.open', [{ sfx: 'door' }, ...over('mori')]),
      opt('n3.opt.hide', [...say('n3.hide'), bare, { puzzle: 'breath' }]),
    ],
  },
];

const night5: Step[] = [...say('n5.1'), cg('cg-street-night'), ...say('n5.2', 'n5.3'), bare, ...yui('n5.yui'), ...say('n5.4'), { sleep: true }];

const night6: Step[] = [...say('n6.1'), ...yui('n6.yui.1'), ...say('n6.2'), ...yui('n6.yui.2'), ...say('n6.3'), { sleep: true }];

// ---- day 7: the last broadcast, then the morning ----------------------------------
const lastDay: Step[] = [
  { mark: true },
  { sfx: 'static' },
  cg('cg-radio-last'),
  ...say('d7.1'),
  ...radio('d7.r.1', 'd7.r.2', 'd7.r.3'),
  ...say('d7.2'),
  ...radio('d7.r.4'),
  {
    choice: [
      opt('d7.opt.river', [...say('d7.river'), ...over('river')]),
      opt('d7.opt.stay', [...say('d7.stay.1'), bare, ...yui('d7.yui'), ...say('d7.stay.2'), { sfx: 'knock' }, cg('cg-team'), ...say('d7.team.1', 'd7.team.2'), cg('end-417'), ...say('d7.team.3'), bare, { end: true }]),
    ],
  },
];

// ---- what each room holds, day by day ----------------------------------------------
const futon: Rule[] = [
  { if: all(day(1), 'solved:tune1', 'item:thermo'), do: night1 },
  { if: all(day(2), 'flag:gave2'), do: night2 },
  { if: all(day(3), 'flag:heard3', 'item:notebook'), do: knock },
  { if: all(day(4), 'solved:card'), do: [...say('n4.1', 'n4.2'), { sleep: true }] },
  { if: all(day(5), 'flag:trusted'), do: night5 },
  { if: all(day(6), 'solved:care', 'item:drawing', 'item:photo', 'flag:mirror'), do: night6 },
  { if: day(7), do: say('yu.7') },
  { do: say('yu.notyet') },
];

const yuiSpot: Rule[] = [
  { if: all(day(2), 'solved:boil', no('flag:gave2')), do: [...say('yu.2.give'), ...yui('yu.2.yui'), { set: 'gave2' }] },
  { if: all(day(6), no('solved:care')), do: [...say('yu.6.1'), { puzzle: 'care' }] },
  { if: day(1), do: [...say('yu.1'), ...yui('yu.1.yui')] },
  { if: day(2), do: [...say('yu.2'), ...yui('yu.2.y')] },
  { if: day(3), do: [...say('yu.3'), ...yui('yu.3.yui')] },
  { if: day(4), do: [...say('yu.4'), ...yui('yu.4.yui')] },
  { if: day(5), do: [...say('yu.5'), ...yui('yu.5.yui')] },
  { if: day(6), do: [...say('yu.6.2'), ...yui('yu.6.yui')] },
  { do: say('yu.7') },
];

const radioSpot: Rule[] = [
  { if: all(day(1), no('solved:tune1')), do: [...say('lv.radio.1'), { puzzle: 'tune1' }] },
  { if: day(1), do: say('lv.radio.done') },
  { if: day(2), do: [{ sfx: 'static' }, ...radio('r2.1', 'r2.2')] },
  { if: day(3), do: [{ sfx: 'static' }, ...radio('r3.1', 'r3.2', 'r3.3'), { set: 'heard3' }] },
  { if: day(4), do: [{ sfx: 'static' }, ...radio('r4.1', 'r4.2')] },
  { if: all(day(5), no('solved:tune2')), do: [...say('lv.radio.5'), { puzzle: 'tune2' }] },
  { if: day(5), do: say('lv.radio.5done') },
  { if: day(6), do: [{ sfx: 'static' }, ...say('lv.radio.6')] },
  { do: say('lv.radio.7') },
];

const fake: Step[] = [
  { sfx: 'static' },
  ...radio('r5.a.1', 'r5.a.2'),
  ...say('r5.mid'),
  ...radio('r5.b.1', 'r5.b.2'),
  { mark: true },
  ...say('r5.ask'),
  {
    choice: [
      opt('r5.opt.tap', [...say('r5.tap'), ...over('fake')]),
      opt('r5.opt.trust', [...say('r5.trust'), { set: 'trusted' }]),
    ],
  },
];

const game: Game = {
  id: 'water',
  rev: 1,
  tapeNo: 9,
  minutes: 30,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  difficulty: 'story',
  oneEnding: true,
  cover: 'cover.webp',
  start: 'living',
  cuts: true,
  timed: true,
  intro: [{ mark: true }, cg('cg-wake'), ...say('i.1', 'i.2'), ...yui('i.yui'), ...say('i.3', 'i.4'), bare],
  nights: {
    count: 7,
    forced: [],
    labels: [1, 2, 3, 4, 5, 6, 7].map((n) => `night.${n}`),
    wake: [
      [{ mark: true }, ...say('w2.1', 'w2.2')],
      [{ mark: true }, ...say('w3.1', 'w3.2')],
      [{ mark: true }, ...say('w4.1', 'w4.2')],
      [{ mark: true }, ...say('w5.1', 'w5.2')],
      [{ mark: true }, ...say('w6.1', 'w6.2')],
      [...say('w7.1'), ...lastDay],
    ],
  },
  // The radio speaks Japanese in both languages, so each -en and -th file is the same recording; the text is its subtitle.
  audio: {
    bed: [],
    music: 0.45,
    voice: {
      'who.radio|r1.1': ['r1-1', 0.85],
      'who.radio|r1.2': ['r1-2', 0.85],
      'who.radio|r1.3': ['r1-3', 0.85],
      'who.radio|r2.1': ['r2-1', 0.85],
      'who.radio|r2.2': ['r2-2', 0.85],
      'who.radio|r3.1': ['r3-1', 0.85],
      'who.radio|r3.2': ['r3-2', 0.85],
      'who.radio|r3.3': ['r3-3', 0.85],
      'who.radio|r4.1': ['r4-1', 0.85],
      'who.radio|r4.2': ['r4-2', 0.85],
      'who.radio|r5.a.1': ['r5a-1', 0.85],
      'who.radio|r5.a.2': ['r5a-2', 0.85],
      'who.radio|r5.b.1': ['r5b-1', 0.85],
      'who.radio|r5.b.2': ['r5b-2', 0.85],
      'who.radio|d7.r.1': ['d7-1', 0.85],
      'who.radio|d7.r.2': ['d7-2', 0.85],
      'who.radio|d7.r.3': ['d7-3', 0.85],
      'who.radio|d7.r.4': ['d7-4', 0.85],
    },
  },
  theme: { box: 'rgba(10, 14, 16, 0.9)', edge: '#6d8a92', plate: '#c3d3d4', ink: '#0e1416', text: '#e4ebea' },

  items: [
    { id: 'thermo', name: 'it.thermo', desc: 'it.thermo.d', icon: 'M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z M12 9v8' },
    { id: 'leaflet', name: 'it.leaflet', desc: 'it.leaflet.d', icon: 'M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5' },
    { id: 'notebook', name: 'it.notebook', desc: 'it.notebook.d', icon: 'M6 3h12v18H6z M9 3v18 M12 8h4 M12 12h4' },
    { id: 'card', name: 'it.card', desc: 'it.card.d', icon: 'M3 6h18v12H3z M6 10h6 M6 14h9' },
    { id: 'drawing', name: 'it.drawing', desc: 'it.drawing.d', icon: 'M4 5h16v14H4z M9 10a2 2 0 1 0 0.1 0z M7 17l3-3 3 2 4-4' },
    { id: 'photo', name: 'it.photo', desc: 'it.photo.d', icon: 'M4 6h16v12H4z M9 10a2 2 0 1 0 0.1 0z M15 10a2 2 0 1 0 0.1 0z' },
  ],

  scenes: [
    {
      id: 'living',
      name: 'scene.living',
      art: ['living-1.webp', 'living-1.webp', 'living-1.webp', 'living-1.webp', 'living-2.webp', 'living-2.webp', 'living-3.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('radio', [12, 59, 6, 7], radioSpot),
        spot('sticker', [12, 66, 6, 4], look('lv.sticker')),
        spot('note', [11, 50, 7, 7], [{ if: day(5), do: say('lv.note.5') }, { do: say('lv.note') }], { not: { any: [day(1), day(2), day(3), day(4)] } }),
        spot('table', [41, 62, 30, 16], [
          { if: all(day(3), no('item:notebook')), do: [cg('cg-notebook'), ...say('lv.book.1', 'lv.book.2', 'lv.book.3'), { give: 'notebook' }, { sfx: 'pick' }] },
          { if: day(5), do: say('lv.table.5') },
          { do: say('lv.table') },
        ]),
        spot('shelf', [11, 71, 13, 13], [
          { if: all(day(6), no('item:photo')), do: [cg('cg-photo'), ...say('lv.photo.1', 'lv.photo.2', 'lv.photo.3'), { give: 'photo' }, { sfx: 'pick' }] },
          { if: day(6), do: say('lv.photo.done') },
          { do: say('lv.shelf') },
        ]),
        spot('kitchen', [78, 34, 10, 30], go('kitchen')),
        spot('hall', [20, 30, 7, 38], go('hall')),
      ],
    },
    {
      id: 'kitchen',
      name: 'scene.kitchen',
      art: 'kitchen-1.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('tap', [54, 51, 6, 8], [{ if: all(day(1), no('solved:tune1')), do: say('kt.tap.1') }, { do: drink }]),
        spot('stove', [72, 56, 18, 12], [
          { if: all(day(2), 'item:leaflet', no('solved:boil')), do: [...say('kt.stove.1'), { puzzle: 'boil' }] },
          { if: all(day(2), no('item:leaflet')), do: say('kt.stove.need') },
          { if: 'solved:boil', do: say('kt.stove.done') },
          { do: say('kt.stove') },
        ]),
        spot('jugs', [33, 53, 9, 10], [{ if: day(6), do: say('kt.jugs.6') }, { do: say('kt.jugs') }]),
        spot('window', [41, 30, 28, 20], [{ if: { any: [day(5), day(6), day(7)] }, do: say('kt.window.5') }, { do: say('kt.window') }]),
        spot('back', [6, 32, 15, 50], go('living')),
      ],
    },
    {
      id: 'hall',
      name: 'scene.hall',
      art: 'hall-1.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('yuiroom', [9, 20, 12, 52], go('yui')),
        spot('bath', [62, 30, 8, 34], go('bath')),
        spot('genkan', [41, 34, 18, 35], go('genkan')),
        spot('back', [84, 32, 14, 45], go('living')),
      ],
    },
    {
      id: 'yui',
      name: 'scene.yui',
      art: ['yui-1.webp', 'yui-1.webp', 'yui-1.webp', 'yui-1.webp', 'yui-2.webp', 'yui-2.webp', 'yui-3.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('girl', [26, 64, 30, 16], yuiSpot),
        spot('futon', [58, 64, 30, 18], futon),
        spot('box', [78, 24, 10, 14], [
          { if: all(day(1), no('item:thermo')), do: [...say('yr.box.1'), { give: 'thermo' }, { sfx: 'pick' }, cg('cg-thermo'), ...say('yr.box.2', 'yr.box.3'), bare] },
          { do: say('yr.box') },
        ]),
        spot('desk', [10, 70, 13, 10], [
          { if: all(day(6), no('item:drawing')), do: [cg('cg-drawing'), ...say('yr.draw.1', 'yr.draw.2', 'yr.draw.3'), { give: 'drawing' }, { sfx: 'pick' }] },
          { do: say('yr.desk') },
        ]),
        spot('back', [40, 88, 30, 10], go('hall')),
      ],
    },
    {
      id: 'bath',
      name: 'scene.bath',
      art: ['bath-1.webp', 'bath-1.webp', 'bath-1.webp', 'bath-1.webp', 'bath-2.webp', 'bath-2.webp', 'bath-2.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('mirror', [37, 23, 10, 14], [
          { if: all(day(6), no('flag:mirror')), do: [cg('cg-mirror'), ...say('bt.mirror.1', 'bt.mirror.2', 'bt.mirror.3'), { set: 'mirror' }] },
          { if: { any: [day(1), day(2), day(3)] }, do: say('bt.mirror') },
          { do: say('bt.mirror.late') },
        ]),
        spot('tub', [55, 61, 30, 28], [{ if: { any: [day(5), day(6), day(7)] }, do: say('bt.tub.5') }, { do: say('bt.tub') }]),
        spot('back', [3, 10, 16, 70], go('hall')),
      ],
    },
    {
      id: 'genkan',
      name: 'scene.genkan',
      art: ['genkan-1.webp', 'genkan-1.webp', 'genkan-1.webp', 'genkan-1.webp', 'genkan-2.webp', 'genkan-2.webp', 'genkan-2.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('mail', [68, 48, 8, 8], [
          { if: all(day(2), no('item:leaflet')), do: [...say('gk.mail.1'), { give: 'leaflet' }, { sfx: 'pick' }, ...say('gk.mail.2')] },
          { if: all(day(4), no('item:card')), do: [...say('gk.card.1'), { give: 'card' }, { sfx: 'pick' }, ...say('gk.card.2')] },
          { do: say('gk.mail') },
        ]),
        spot('plate', [66, 34, 4, 6], look('gk.plate')),
        spot('door', [34, 22, 30, 58], [
          { if: { any: [day(6), day(7)] }, do: say('gk.door.6') },
          { do: [{ go: 'street' }] },
        ]),
        spot('back', [72, 88, 26, 11], go('hall')),
      ],
    },
    {
      id: 'street',
      name: 'scene.street',
      art: ['street-1.webp', 'street-1.webp', 'street-1.webp', 'street-1.webp', 'street-2.webp', 'street-2.webp', 'street-2.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('sato', [11, 20, 30, 40], go('sato')),
        spot('mori', [60, 12, 30, 50], [{ if: { any: [day(1), day(2)] }, do: say('st.mori.1') }, { if: day(3), do: say('st.mori.3') }, { do: say('st.mori.4') }]),
        spot('corner', [50, 40, 8, 12], [{ if: day(4), do: [...say('st.corner.4'), { go: 'point' }] }, { do: say('st.corner') }]),
        spot('ditch', [27, 70, 14, 20], [{ if: { any: [day(1), day(2), day(3)] }, do: say('st.ditch.1') }, { do: say('st.ditch.4') }]),
        spot('home', [40, 90, 30, 9], go('genkan')),
      ],
    },
    {
      id: 'sato',
      name: 'scene.sato',
      art: ['sato-1.webp', 'sato-1.webp', 'sato-1.webp', 'sato-1.webp', 'sato-2.webp', 'sato-2.webp', 'sato-2.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('porch', [24, 28, 18, 42], [
          { if: day(1), do: [cg('cg-sato'), ...say('sa.1'), ...sato('sa.1.s'), ...say('sa.1.me'), bare] },
          { if: day(2), do: say('sa.2') },
          { if: day(3), do: say('sa.3') },
          { if: day(4), do: say('sa.4') },
          { do: say('sa.5') },
        ]),
        spot('garden', [55, 63, 40, 25], [{ if: { any: [day(1)] }, do: say('sa.garden.1') }, { do: say('sa.garden.2') }]),
        spot('back', [2, 80, 22, 18], go('street')),
      ],
    },
    {
      id: 'point',
      name: 'scene.point',
      art: 'point-1.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('queue', [13, 49, 27, 18], [{ do: [cg('cg-queue'), ...say('pt.queue.1', 'pt.queue.2'), bare] }]),
        spot('counter', [52, 58, 26, 14], [
          { if: 'solved:card', do: say('pt.desk.done') },
          { if: no('item:card'), do: say('pt.desk.need') },
          { do: [...say('pt.desk.1'), { puzzle: 'card' }] },
        ]),
        spot('neighbour', [35, 48, 6, 20], [
          { if: 'flag:met4', do: say('pt.sato.again') },
          {
            do: [
              { mark: true },
              cg('cg-sato-cup'),
              ...sato('pt.sato.1'),
              ...say('pt.sato.2'),
              ...sato('pt.sato.3'),
              { set: 'met4' },
              { choice: [opt('pt.opt.drink', over('tap')), opt('pt.opt.no', [...say('pt.no'), ...sato('pt.sato.4')])] },
              bare,
            ],
          },
        ]),
        spot('home', [40, 86, 30, 12], go('street')),
      ],
    },
  ],

  puzzles: [
    { id: 'tune1', name: 'pz.tune1', prompt: 'pz.tune1.p', kind: 'tune', from: 530, to: 1600, at: 1008, art: 'radio.webp', solved: [{ sfx: 'static' }, ...radio('r1.1', 'r1.2', 'r1.3'), ...say('r1.after')] },
    {
      id: 'boil',
      name: 'pz.boil',
      prompt: 'pz.boil.p',
      kind: 'order',
      cards: ['pz.boil.a', 'pz.boil.b', 'pz.boil.c', 'pz.boil.d', 'pz.boil.e'],
      solved: [cg('cg-boil'), ...say('pz.boil.1', 'pz.boil.2'), bare],
    },
    { id: 'breath', name: 'pz.breath', prompt: 'pz.breath.p', kind: 'hold', ms: 9000, art: ['hold-1.webp', 'hold-2.webp', 'hold-3.webp'], sound: 'knock', solved: [...say('pz.breath.1', 'pz.breath.2'), { sleep: true }], fail: [...say('pz.breath.fail'), ...over('mori')] },
    { id: 'card', name: 'pz.card', prompt: 'pz.card.p', kind: 'code', answer: '417', near: { '714': 'pz.card.near' }, solved: [{ sfx: 'pick' }, ...say('pz.card.1', 'pz.card.2')] },
    { id: 'tune2', name: 'pz.tune2', prompt: 'pz.tune2.p', kind: 'tune', from: 530, to: 1600, at: 1260, art: 'radio.webp', solved: fake },
    {
      id: 'care',
      name: 'pz.care',
      prompt: 'pz.care.p',
      kind: 'care',
      within: 14,
      art: 'care.webp',
      rounds: [
        { need: 'pz.care.1', options: ['pz.care.1a', 'pz.care.1b', 'pz.care.1c'] },
        { need: 'pz.care.2', options: ['pz.care.2a', 'pz.care.2b', 'pz.care.2c'] },
        { need: 'pz.care.3', options: ['pz.care.3a', 'pz.care.3b', 'pz.care.3c'] },
        { need: 'pz.care.4', options: ['pz.care.4a', 'pz.care.4b', 'pz.care.4c'] },
      ],
      solved: [...say('pz.care.done.1'), ...yui('pz.care.done.yui'), ...say('pz.care.done.2')],
      fail: [...say('pz.care.fail'), ...over('yui')],
    },
  ],

  deadlines: [],

  overs: {
    tap: { art: 'over-tap.webp', lines: ['over.tap.1', 'over.tap.2'] },
    mori: { art: 'over-mori.webp', lines: ['over.mori.1', 'over.mori.2'] },
    fake: { art: 'over-fake.webp', lines: ['over.fake.1', 'over.fake.2'] },
    yui: { art: 'over-yui.webp', lines: ['over.yui.1', 'over.yui.2'] },
    river: { art: 'over-river.webp', lines: ['over.river.1', 'over.river.2'] },
  },

  endings: {
    good: { title: 'end.t', lines: ['end.1', 'end.2', 'end.3', 'end.4'], art: 'end-417.webp' },
    gameover: { title: 'end.over.t', lines: ['end.over.1'] },
  },

  text,
};

export default game;
