// Tape 10: Website. Pure data; see systems/new-game.md for the format and CLAUDE.md for the plan.
// A story tape: one ending or a game over. Five nights (`nights`) without a clock; each ends in bed (night 4: on a stranger's floor).
// What Ethan answers in the chat on night 1 sets `bro`, `awake` and `nohide`; every later night has both versions, and both
// reach the same ending and the same four game overs. Nobody says why the house is as it is: the saved chat is there to read.
import type { Cond, Game, Hotspot, Option, Pick, Rule, Step } from '../../src/engine/types';
import { chatLast, chatNight1, desk } from './desk';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const as = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: `who.${who}` }));
const mom = as('mom');
const dad = as('dad');
const lily = as('lily');
const cg = (name: string): Step => ({ cg: `${name}.webp`, drawn: true });
const bare: Step = { cg: null };
const over = (id: string): Step[] => [{ sfx: 'sting' }, cg(`over-${id}`), ...say(`ov.${id}`), { end: 'gameover', over: id }];
const opt = (text: string, then: Step[], cond?: Cond): Option => ({ text, then, if: cond });
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
const night = (...n: number[]): Cond => (n.length === 1 ? `night:${n[0]}` : { any: n.map((x) => `night:${x}`) });
const all = (...c: Cond[]): Cond => ({ all: c });
const no = (c: Cond): Cond => ({ not: c });
const go = (to: string): Rule[] => [{ do: [{ go: to }] }];
const take = (id: string): Step[] => [{ give: id }, { sfx: 'pick' }];

/** No music: the sound of the house. Night 1 has the street in it; after the restart there is only the tap and the fan; from night 4 the tap has stopped. */
const AIR: Pick = [{ if: night(1), file: 'a-home.ogg' }, { if: night(2, 3), file: 'a-tap.ogg' }, { file: 'a-dead.ogg' }];

// ---- night 3: the voice from the yard ----------------------------------------------
const yardCall: Step[] = [
  { go: 'kitchen' },
  { mark: true },
  ...say('k3.call.1'),
  cg('cg-backdoor'),
  ...as('yard')('k3.yard.1'),
  ...say('k3.call.2'),
  {
    choice: [
      opt('k3.opt.open', [{ sfx: 'door' }, ...over('yard')]),
      opt('k3.opt.stay', [...say('k3.stay.1'), bare, { when: 'flag:bro', then: say('k3.steps') }, ...say('k3.stay.2'), ...mom('mom.line'), { set: 'called' }]),
    ],
  },
];

// ---- night 4: up the stairs, then the hallway ----------------------------------------
const hunt: Step[] = [
  { desk: null },
  { mark: true },
  { sfx: 'sign' },
  ...say('h4.1'),
  cg('cg-stairs'),
  ...say('h4.2'),
  bare,
  { when: 'flag:nohide', then: [cg('cg-flat'), ...say('h4.bed.1'), bare, ...say('h4.bed.2'), { puzzle: 'under' }], else: [...say('h4.closet'), { puzzle: 'closet' }] },
];
const hidden: Step[] = [...say('h4.done.1'), { when: 'flag:bro', then: [cg('cg-bro-shoes'), ...say('h4.done.bro'), cg('cg-bro-hall'), ...say('h4.bro.hall'), bare] }, ...say('h4.done.2'), { set: 'hid' }];
const caught: Step[] = [...say('h4.fail'), ...over('closet')];

const hallway: Step[] = [
  { sfx: 'door' },
  ...say('l4.front.1'),
  { go: 'endless' },
  { mark: true },
  ...say('n4.1'),
  ...as('hall')('n4.dad.1'),
  ...say('n4.2'),
  { choice: [opt('n4.opt.go', over('hall')), opt('n4.opt.no', [...say('n4.no'), { set: 'stayed' }])] },
];

// ---- night 5: the ending ---------------------------------------------------------------
const ending: Step[] = [
  cg('real-1'),
  ...say('z.1'),
  ...mom('z.mom.1'),
  cg('real-3'),
  ...say('z.2'),
  { when: 'flag:bro', then: say('z.bro') },
  bare,
  { desk: 'live3' },
  ...say('z.3'),
  { chatbox: true },
  { chat: 'c5.1', who: 'who.me' },
  { chat: 'c5.2', who: 'who.me' },
  { chat: 'c5.3', who: 'who.me' },
  { chatbox: false },
  cg('real-4'),
  ...say('z.4'),
  bare,
  { crash: 'off' },
  { desk: null },
  cg('cg-dark'),
  ...say('z.5'),
  bare,
  { desk: 'end213' },
  { crash: 'wait' },
  { sfx: 'alert' },
  { desk: 'end214' },
  { crash: 'wait' },
  ...chatLast,
  { crash: 'wait' },
  { end: true },
];

const back5 = all('flag:door', 'flag:window', 'flag:people', no('flag:passed'));

const game: Game = {
  id: 'website',
  rev: 2,
  tapeNo: 10,
  minutes: 35,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  difficulty: 'story',
  oneEnding: true,
  cover: 'cover.webp',
  start: 'ethan',
  cuts: true,
  timed: true,
  intro: [{ mark: true }, { go: 'kitchen' }, cg('cg-dinner'), ...say('i.1', 'i.2'), ...dad('i.dad'), { give: 'camera' }, ...say('i.3'), bare],
  nights: {
    count: 5,
    forced: [],
    labels: [1, 2, 3, 4, 5].map((n) => `night.${n}`),
    wake: [
      [{ mark: true }, ...say('w2.1', 'w2.2')],
      [{ mark: true }, ...say('w3.1', 'w3.2')],
      [{ mark: true }, ...say('w4.1', 'w4.2')],
      [{ mark: true }, ...say('w5.1')],
    ],
  },
  // Who stands in front of the scene while they talk, one picture per night (the last one stays).
  cast: {
    'who.mom': ['talk-mom-1.webp', 'talk-mom-2.webp'],
    'who.dad': [{ if: night(1), file: 'talk-dad-1.webp' }, { if: 'flag:awake', file: 'talk-dad-3.webp' }, { file: 'talk-dad-2.webp' }],
    'who.lily': ['talk-lily-1.webp', 'talk-lily-2.webp'],
  },
  // One recorded line, English in both languages (the text is its subtitle); the others are text only. No Gemini video, so no more recordings that way.
  audio: {
    bed: [],
    music: 0.45,
    voice: {
      'who.yard|k3.yard.1': ['v-yard', 0.8],
    },
  },
  theme: { box: 'rgba(12, 16, 14, 0.9)', edge: '#7f9486', plate: '#c9d6c6', ink: '#10160f', text: '#e8ece2' },

  items: [
    { id: 'camera', name: 'it.camera', desc: 'it.camera.d', icon: 'M4 7h4l2-3h4l2 3h4v12H4z M12 10a3 3 0 1 0 0.1 0z' },
    { id: 'walkie', name: 'it.walkie', desc: 'it.walkie.d', icon: 'M8 8h9v13H8z M10 8V2 M10.5 11h4 M10.5 13.5h4 M12.5 17.5h0.1' },
    { id: 'light', name: 'it.light', desc: 'it.light.d', icon: 'M8 3h8v4l-2 3v11h-4V10L8 7z M8 7h8 M12 13v2' },
    { id: 'log', name: 'it.log', desc: 'it.log.d', icon: 'M5 3h10l4 4v14H5z M9 11h7 M9 14h7 M9 17h4' },
    { id: 'notebook', name: 'it.notebook', desc: 'it.notebook.d', icon: 'M6 3h12v18H6z M9 3v18 M12 8h4 M12 12h4' },
  ],

  scenes: [
    {
      id: 'ethan',
      name: 'scene.ethan',
      art: ['ethan-1.webp', 'ethan-2.webp', 'ethan-2.webp', 'ethan-4.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('pc', [33, 42, 16, 14], [
          { if: all(night(1), no('flag:crossed'), 'flag:shotmom', 'flag:shotdad', 'flag:shotlily', 'flag:sat'), do: [...say('e1.pc.again'), { desk: 'desktop' }] },
          { if: all(night(1), 'flag:shotmom', 'flag:shotdad', 'flag:shotlily', no('flag:sat')), do: [...say('e1.pc.sit'), { set: 'sat' }, { sfx: 'boot' }, { desk: 'desktop' }] },
          { if: all(night(1), no('flag:crossed')), do: say('e1.pc.need') },
          { if: night(1), do: [...say('e1.pc.again'), { desk: 'desktop' }] },
          { if: night(2), do: [...say('e2.pc'), { desk: 'desktop' }] },
          { if: night(3), do: [...say('e3.pc'), { sfx: 'modem' }, { desk: 'error' }] },
          { if: all(night(4), no('flag:hid')), do: [...say('e4.pc'), { desk: 'desktop' }] },
          { if: night(4), do: say('e4.pc.done') },
          { do: [...say('e5.pc'), { desk: 'live1' }] },
        ]),
        spot('bed', [58, 53, 26, 26], [
          { if: all(night(1), 'flag:crossed'), do: [...say('e1.bed.1', 'e1.bed.2'), { sleep: true }] },
          { if: night(1), do: say('e1.bed.no') },
          { if: all(night(2), 'flag:tried', 'flag:ate', 'flag:sawdad', 'flag:phoned'), do: [...say('e2.bed.1'), { sleep: true }] },
          { if: night(2), do: say('e2.bed.no') },
          { if: all(night(3), 'solved:compare', 'item:walkie', 'item:light', 'flag:called', 'flag:copied'), do: [...say('e3.bed.1'), { sleep: true }] },
          { if: night(3), do: say('e3.bed.no') },
          { if: night(4), do: say('e4.bed') },
          { do: say('e5.bed') },
        ]),
        spot('closet', [5, 14, 18, 60], [
          { if: night(1), do: say('e1.closet') },
          { if: all(night(2, 3), 'flag:nohide'), do: say('e2.closet.lie') },
          { if: night(2, 3), do: say('e2.closet') },
          { do: say('e4.closet') },
        ]),
        spot('window', [47, 21, 23, 24], [{ if: night(1), do: say('e1.window') }, { if: night(2, 3), do: say('e2.window') }, { do: say('e4.window') }]),
        spot('shelf', [86, 60, 13, 32], [{ if: night(1), do: say('e1.shelf') }, { if: night(2), do: say('e2.shelf') }, { if: night(3), do: say('e3.shelf') }, { do: say('e4.shelf') }]),
        spot('hall', [0, 78, 26, 20], [{ if: all(night(1), 'flag:sat'), do: say('e1.hall.no') }, { if: all(night(4), no('flag:hid')), do: say('e4.hall.no') }, { do: [{ go: 'up' }] }]),
      ],
    },
    {
      id: 'up',
      name: 'scene.up',
      art: [{ if: all(night(2, 3), 'flag:bro'), file: 'up-2.webp' }, { if: night(4, 5), file: 'up-4.webp' }, { if: night(2, 3), file: 'up-1b.webp' }, { file: 'up-1.webp' }],
      music: AIR,
      exits: [],
      hotspots: [
        spot('mine', [11, 8, 20, 84], [
          { if: all(night(5), back5, 'flag:bro'), do: [cg('cg-bro5'), ...say('u5.bro.1'), { choice: [opt('u5.opt.let', [...say('u5.let'), bare]), opt('u5.opt.with', [...say('u5.with'), bare, { set: 'passed' }, { go: 'ethan' }])] }] },
          { do: [{ go: 'ethan' }] },
        ]),
        spot('lilyroom', [77, 6, 16, 92], [{ if: night(4), do: say('u4.lily') }, { if: night(5), do: say('u5.lily') }, { do: [{ go: 'lily' }] }]),
        spot('frame', [38, 35, 9, 13], [
          { if: night(1), do: [cg('cg-frame'), ...say('u1.frame'), bare] },
          { if: night(2, 3), do: [cg('cg-frame-4'), ...say('u2.frame'), bare] },
          { if: 'flag:bro', do: [cg('cg-frame-5'), ...say('u4.frame.bro'), bare] },
          { do: say('u4.frame') },
        ]),
        spot('stairs', [50, 50, 18, 26], go('living')),
        spot('shoes', [32, 75, 14, 14], [{ do: say('u2.shoes') }], all(night(2, 3), 'flag:bro')),
      ],
    },
    {
      id: 'lily',
      name: 'scene.lily',
      art: ['lily-1.webp', 'lily-1b.webp', 'lily-2.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('lily', [37, 68, 37, 28], [
          { if: all(night(1), no('flag:shotlily')), do: [...say('y1.lily.1'), ...lily('y1.lily.s'), cg('cg-lily'), ...say('y1.lily.2'), { set: 'shotlily' }, bare] },
          { if: night(1), do: say('y1.lily.done') },
          { if: night(2), do: [...say('y2.lily.1'), ...lily('y2.lily.s'), ...say('y2.lily.2')] },
          { do: [...say('y3.lily.done'), ...lily('y2.lily.s')] },
        ]),
        spot('toys', [89, 48, 9, 16], [
          { if: night(1), do: say('y1.toys') },
          { if: night(2), do: say('y2.toys') },
          { do: [...say('y3.lily.1'), { sfx: 'static' }, cg('cg-walkie'), ...as('radio')('y3.r.1'), ...say('y3.lily.2'), ...as('radio')('y3.r.2'), ...say('y3.lily.3'), ...take('walkie'), bare] },
        ], no('item:walkie')),
        spot('drawings', [12, 17, 34, 27], [{ if: night(1), do: say('y1.drawings') }, { do: say('y2.drawings') }]),
        spot('hall', [0, 30, 13, 66], go('up')),
      ],
    },
    {
      id: 'living',
      name: 'scene.living',
      art: ['living-1.webp', 'living-2.webp', 'living-3.webp', 'living-4.webp', 'living-5.webp'],
      music: AIR,
      exits: [],
      hotspots: [
        spot('dad', [35, 47, 29, 50], [
          { if: all(night(1), no('flag:shotdad')), do: [cg('cg-dad'), ...say('l1.dad.1'), bare, ...dad('l1.dad.s'), ...say('l1.dad.2'), { set: 'shotdad' }, bare] },
          { if: night(1), do: say('l1.dad.done') },
          { if: all(night(2), 'flag:awake'), do: [...say('l2.dad.stare.1'), cg('cg-dad-stare'), ...say('l2.dad.stare.2'), bare, ...dad('dad.line'), { set: 'sawdad' }] },
          { if: night(2), do: [cg('cg-dad-sleep'), ...say('l2.dad.sleep', 'l2.dad.wake'), bare, ...dad('dad.line'), { set: 'sawdad' }] },
          { if: night(3), do: [...say('l3.dad'), ...dad('dad.line')] },
          { if: night(4), do: say('l4.dad') },
          { do: say('l5.dad') },
        ]),
        spot('compare', [66, 84, 24, 14], [
          { if: night(1), do: say('l1.compare') },
          { if: night(2), do: say('l2.compare') },
          { if: all(night(3), no('solved:compare')), do: [...say('l3.compare'), { puzzle: 'compare' }] },
          { if: night(3), do: say('l3.done') },
          { do: say('l4.compare') },
        ], night(1, 2, 3)),
        spot('phone', [73, 57, 11, 10], [
          { if: night(1), do: say('l1.phone') },
          { if: all(night(2), no('flag:phoned')), do: [...say('l2.phone.1'), { set: 'phoned' }] },
          { if: night(2), do: say('l2.phone.done') },
          { if: night(3), do: say('l3.phone') },
          { if: night(4), do: say('l4.phone') },
          { do: say('l5.phone') },
        ]),
        spot('front', [88, 20, 12, 57], [
          { if: night(1), do: say('l1.front') },
          { if: night(2, 3), do: say('l2.front') },
          { if: night(4), do: hallway },
          { do: [...say('l5.front'), { set: 'door' }] },
        ]),
        spot('window', [31, 23, 17, 30], [{ do: [...say('l5.window'), { set: 'window' }] }], night(5)),
        spot('kitchen', [0, 21, 11, 55], [
          { if: all(night(3), 'solved:compare', 'item:walkie', no('flag:called')), do: yardCall },
          { if: night(4), do: say('l4.kitchen') },
          { if: all(night(5), 'flag:people'), do: say('k5.after') },
          { if: night(5), do: [{ mark: true }, { go: 'kitchen' }, ...say('k5.1', 'k5.2'), { puzzle: 'table' }] },
          { do: [{ go: 'kitchen' }] },
        ]),
        spot('upstairs', [20, 42, 9, 28], go('up')),
      ],
    },
    {
      id: 'kitchen',
      name: 'scene.kitchen',
      art: [
        { if: night(1), file: 'kitchen-1.webp' },
        { if: night(2, 3), file: 'kitchen-2.webp' },
        { file: 'kitchen-5.webp' },
      ],
      music: AIR,
      exits: [],
      hotspots: [
        spot('mom', [43, 37, 10, 30], [
          { if: all(night(1), no('flag:shotmom')), do: [...say('k1.mom.1'), ...mom('k1.mom.s'), cg('cg-mom'), ...say('k1.mom.2'), { set: 'shotmom' }, bare] },
          { if: night(1), do: say('k1.mom.done') },
          { if: night(2), do: [...say('k2.mom.1'), ...mom('mom.line'), ...say('k2.mom.2')] },
          { if: 'flag:called', do: say('k3.after') },
          { do: [...say('k3.quiet'), ...mom('mom.line')] },
        ]),
        spot('table', [31, 68, 35, 29], [
          { if: night(1), do: say('k1.table') },
          {
            if: all(night(2), no('flag:ate')),
            do: [
              { when: 'flag:bro', then: [cg('cg-table-5'), ...say('k2.eat.1', 'k2.eat.plate')], else: [cg('cg-table-4'), ...say('k2.eat.1', 'k2.eat.end')] },
              { set: 'ate' },
              bare,
            ],
          },
          { if: all(night(2), 'flag:bro'), do: say('k2.table.bro') }, { if: night(2), do: say('k2.table.done') },
          { do: say('k3.table') },
        ]),
        spot('drawer', [60, 60, 8, 6], [{ if: night(1), do: say('k1.drawer') }, { if: night(2), do: say('k2.drawer') }, { do: [...say('k3.drawer'), ...take('light')] }], no('item:light')),
        spot('back', [82, 24, 15, 58], [{ if: night(1), do: [{ sfx: 'door' }, { go: 'yard' }] }, { if: night(2), do: say('k2.back') }, { do: say('k3.back') }]),
        spot('living', [0, 10, 16, 88], go('living')),
      ],
    },
    {
      id: 'yard',
      name: 'scene.yard',
      art: 'yard-1.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('fence', [46, 37, 54, 30], [{ do: say('g1.fence') }]),
        spot('tree', [6, 8, 28, 60], [{ do: say('g1.tree') }]),
        spot('inside', [35, 84, 45, 15], go('kitchen')),
      ],
    },
    {
      id: 'endless',
      name: 'scene.endless',
      art: 'endless-1.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('doors', [72, 9, 15, 88], [{ if: 'item:notebook', do: [{ go: 'member' }] }, { do: [...say('n4.door'), { go: 'member' }] }]),
        spot('far', [44, 30, 12, 22], [{ do: say('n4.far') }]),
      ],
    },
    {
      id: 'member',
      name: 'scene.member',
      art: 'member-1.webp',
      music: AIR,
      exits: [],
      hotspots: [
        spot('notebook', [52, 61, 11, 10], [{ do: [cg('cg-notebook'), ...say('m4.note.1', 'm4.note.2'), ...take('notebook'), bare] }], no('item:notebook')),
        spot('screen', [55, 46, 13, 14], [{ if: no('item:notebook'), do: say('m4.screen.no') }, { do: [cg('cg-member-screen'), ...say('m4.screen.1', 'm4.screen.2'), bare, { sleep: true }] }]),
        spot('memwindow', [66, 10, 24, 32], [{ do: say('m4.window') }]),
        spot('memhall', [0, 40, 14, 58], go('endless')),
      ],
    },
  ],

  desk: { ...desk, leave: { do: [{ desk: null }, { when: all(night(4), 'item:log', no('flag:hid')), then: hunt.slice(1) }] }, pages: desk.pages.map((p) => (p.id === 'log' ? { ...p, blocks: [...p.blocks, { kind: 'link', text: 'pg.log.close', do: [...say('pg.log.read'), ...hunt] }] } : p)) },

  puzzles: [
    { id: 'gate1', name: 'pz.gate1', prompt: 'pz.gate1.p', kind: 'code', answer: '7492', solved: [{ desk: 'members' }, ...say('pc.in'), ...chatNight1] },
    {
      id: 'compare',
      name: 'pz.spot',
      prompt: 'pz.spot.p',
      kind: 'spot',
      art: ['living-1.webp', 'living-3.webp'],
      labels: ['pz.spot.a', 'pz.spot.b'],
      diffs: [
        { at: [67.5, 22.5, 15, 18], note: 'pz.spot.1' },
        { at: [52.5, 26, 7, 10], note: 'pz.spot.2' },
        { at: [25, 34, 13, 61], also: [63, 34, 14, 64], note: 'pz.spot.3' },
      ],
      solved: say('l3.after'),
    },
    { id: 'closet', name: 'pz.closet', prompt: 'pz.closet.p', kind: 'hold', ms: 10000, art: ['hold-closet-1.webp', 'hold-closet-2.webp', 'hold-closet-3.webp'], sound: 'drip', solved: hidden, fail: caught },
    { id: 'under', name: 'pz.under', prompt: 'pz.under.p', kind: 'hold', ms: 10000, art: ['hold-bed-1.webp', 'hold-bed-2.webp', 'hold-bed-3.webp'], sound: 'drip', solved: hidden, fail: caught },
    { id: 'table', name: 'pz.table', prompt: 'pz.table.p', kind: 'hold', ms: 12000, art: ['hold-table-1.webp', 'hold-table-2.webp', 'hold-table-3.webp'], sound: 'drip', solved: [...say('k5.done'), { set: 'people' }, { go: 'living' }], fail: [...say('k5.fail'), ...over('table')] },
    { id: 'gate2', name: 'pz.gate2', prompt: 'pz.gate2.p', kind: 'code', answer: '5001', near: { '5004': 'pz.gate2.near', '5003': 'pz.gate2.near', '5005': 'pz.gate2.near', '5002': 'pz.gate2.near' }, solved: ending },
  ],

  deadlines: [],

  overs: {
    closet: { art: 'over-closet.webp', lines: ['over.closet.1', 'over.closet.2'] },
    table: { art: 'over-table.webp', lines: ['over.table.1', 'over.table.2'] },
    yard: { art: 'over-yard.webp', lines: ['over.yard.1', 'over.yard.2'] },
    hall: { art: 'over-hall.webp', lines: ['over.hall.1', 'over.hall.2'] },
  },

  endings: {
    good: { title: 'end.t', lines: ['end.1', 'end.2', 'end.3'], art: 'end-room.webp' },
    gameover: { title: 'end.over.t', lines: ['end.over.1'] },
  },

  text,
};

export default game;
