// Tape 03: The Lift. Pure data; see systems/new-game.md for the format and CLAUDE.md for the brief.
// No clock. Solving a floor's puzzle lights the button of the next floor; a wrong move in front of
// the thing is game over, and `mark` lets the player try that door again.
import type { Cond, Game, Hotspot, Option, Rule, Scene, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const by = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who }));
const it = by('who.it');
const guard = by('who.guard');
const page = by('who.page');
const wall = by('who.wall');
const both = (...all: Cond[]): Cond => ({ all });
const no = (cond: Cond): Cond => ({ not: cond });
const look = (id: string): Rule[] => [{ do: say(id) }];
const ding: Step = { sfx: 'chime' };
const doors: Step = { sfx: 'door' };
const cg = (name: string): Step => ({ cg: `cg-${name}.webp` });
const bare: Step = { cg: null };

const everything: Cond = both('item:candle', 'item:salt', 'item:mirror', 'item:rope', 'item:bell');

// ---- meeting it at the doors -------------------------------------------------
/** The wrong move: it comes in, and the tape is over. */
const taken = (...ids: string[]): Step[] => [...say(...ids), cg('over'), ...it('it.over'), ...say('over.1'), { end: 'gameover' }];

const meet11: Step[] = [
  { mark: true },
  ding,
  doors,
  cg('first'),
  ...say('e1.1', 'e1.2'),
  {
    choice: [
      { text: 'e1.press', then: taken('e1.bad') },
      { text: 'e1.still', then: [...say('e1.ok'), { set: 'met11' }, doors, bare, { go: 'c11' }] },
    ],
  },
];

const meet8: Step[] = [
  { mark: true },
  ding,
  doors,
  cg('ask'),
  ...say('e2.1'),
  ...it('it.ask'),
  ...say('e2.2'),
  {
    choice: [
      { text: 'e2.tell', then: taken('e2.bad.1') },
      { text: 'e2.who', then: taken('e2.bad.2') },
      { text: 'e2.quiet', then: [...it('it.tired'), ...say('e2.ok'), { set: 'met8' }, bare, { go: 'c8' }, ...say('c8.in')] },
    ],
  },
];

// The corridor has no music, so going there under the picture is what makes the tune stop.
const meet3: Step[] = [
  { mark: true },
  ding,
  doors,
  { go: 'c3' },
  cg('above'),
  ...say('e3.1', 'e3.2'),
  {
    choice: [
      { text: 'e3.up', then: taken('e3.bad.1') },
      { text: 'e3.walk', then: [...say('e3.ok'), { set: 'met3' }, doors, bare, ...say('c3.in')] },
      { text: 'e3.back', then: taken('e3.bad.2') },
    ],
  },
];

const meetBlank: Step[] = [
  cg('blank'),
  ...say('blank.1', 'blank.2'),
  { mark: true },
  doors,
  cg('home'),
  ...say('e4.1'),
  ...it('it.home'),
  ...say('e4.2'),
  {
    choice: [
      { text: 'e4.go', then: taken('e4.bad') },
      { text: 'e4.wait', then: [...say('e4.ok'), { set: 'metBlank' }, ding, bare, { go: 'blank' }, ...say('b.1', 'b.2'), ...page('p5.1', 'p5.2', 'p5.3'), ...say('b.3')] },
    ],
  },
];

// ---- the last press ------------------------------------------------------------
const ring: Step[] = [
  { sfx: 'bell' },
  ...say('last.4'),
  bare,
  ...say('good.1'),
  cg('good'),
  ...say('good.2', 'good.3'),
  { end: true },
];
const goodEnd: Step[] = [
  ...say('last.1'),
  cg('block'),
  ...say('last.2'),
  ...it('it.last.1', 'it.last.2', 'it.last.3', 'it.last.4'),
  ...say('last.3'),
  {
    choice: [
      { text: 'last.ring', then: ring },
      { text: 'last.ask', then: [...it('it.more.1'), ...say('last.more'), ...it('it.last.4'), ...ring] },
    ],
  },
];
const normalEnd = (first: string): Step[] => [...say(first), ding, ...say('normal.2'), cg('normal'), ...say('normal.3'), { end: true }];
const badEnd: Step[] = [...say('bad.p.1'), cg('bad'), ...say('bad.2'), { end: true }];

/** Giving up is final, so it is asked twice. */
const stop = (then: Step[]): Step[] => [...say('stop.1'), { choice: [{ text: 'stop.yes', then }, { text: 'stop.no', then: say('none.1') }] }];

/** A floor's button: the first press meets the thing, later ones just go there. */
const floor = (button: string, scene: string, lit: string, flag: string, first: Step[]): Option[] => [
  { text: button, if: both(`solved:${lit}`, no(`flag:${flag}`)), then: first },
  { text: button, if: `flag:${flag}`, then: [ding, doors, { go: scene }] },
];

const panel: Step = {
  choice: [
    { text: 'go.15', then: [ding, doors, { go: 'c15' }] },
    ...floor('go.11', 'c11', 'case', 'met11', meet11),
    ...floor('go.8', 'c8', 'torn', 'met8', meet8),
    ...floor('go.3', 'c3', 'locker', 'met3', meet3),
    ...floor('go.blank', 'blank', 'strips', 'metBlank', meetBlank),
    { text: 'go.19', if: both('solved:panel', everything), then: goodEnd },
    { text: 'go.19', if: both('solved:panel', no(everything)), then: normalEnd('normal.p.1') },
    { text: 'go.stop', if: both('flag:metBlank', no('solved:panel'), everything), then: stop(normalEnd('normal.i.1')) },
    { text: 'go.stop', if: both('flag:metBlank', no('solved:panel'), no(everything)), then: stop(badEnd) },
    { text: 'go.none', then: say('none.1') },
  ],
};

// ---- rooms that share a shape -----------------------------------------------------
const FRIDGE: Hotspot['at'] = [7, 39, 11, 58];
const BATH: Hotspot['at'] = [24, 28, 5, 52];
const WINDOW: Hotspot['at'] = [42, 27, 16, 30];

/** A corridor down there. Nobody gets back into the elevator without having read the wall. */
function corridor(id: string, room: string, n: number, spots: Hotspot[]): Scene {
  const read: Step[] = [...say(`w${n}.see`), ...wall(`w${n}`), ...(n === 1 ? say('w1.after') : []), { set: `read${n}` }];
  return {
    id,
    name: `scene.${id}`,
    art: `${id}.webp`,
    music: id === 'c3' ? undefined : `m-${id.slice(1)}.ogg`,
    bed: 0.35,
    exits: [],
    hotspots: [
      ...spots,
      {
        id: 'lift',
        name: 'hs.lift',
        at: [9, 12, 18.5, 80],
        rules: [{ if: no(`flag:read${n}`), do: [...read, doors, { go: 'lift' }] }, { do: [doors, { go: 'lift' }] }],
      },
      { id: 'writing', name: 'hs.writing', at: [29, 26, 6, 23], rules: [{ do: read }] },
      {
        id: 'mydoor',
        name: 'hs.mydoor',
        at: [82, 8, 11, 91],
        rules: [{ if: no(`flag:in${room}`), do: [{ go: room }, ...say(`${room}.in`), { set: `in${room}` }] }, { do: [{ go: room }] }],
      },
    ],
  };
}

const burn: Hotspot = { id: 'burn', name: 'hs.burn', at: [48.5, 73.5, 12, 8], rules: look('burn.low') };
const fridgeEmpty: Hotspot = { id: 'fridge', name: 'hs.fridge', at: FRIDGE, rules: look('fridge.empty') };
const bathWall: Hotspot = { id: 'bath', name: 'hs.bath', at: BATH, rules: look('bath.low') };

const game: Game = {
  id: 'lift',
  rev: 1,
  tapeNo: 3,
  minutes: 25,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  cover: 'cover.webp',
  start: 'room',
  intro: say('in.1', 'in.2'),
  audio: {
    bed: [['motor.ogg', 0.5]],
    music: 0.5,
    sfx: { chime: ['ding.ogg', 0.8], door: ['door.ogg', 0.8], bell: ['bell.ogg', 0.8] },
    voice: {
      'who.it|it.ask': ['v-ask', 1.5],
      'who.it|it.tired': ['v-tired', 1.5],
      'who.it|it.home': ['v-home', 1.5],
      'who.it|it.last.1': ['v-last-1', 1.5],
      'who.it|it.last.2': ['v-last-2', 1.5],
      'who.it|it.last.3': ['v-last-3', 1.5],
      'who.it|it.last.4': ['v-better', 1.5],
      'who.it|it.more.1': ['v-more', 1.5],
      'who.it|it.over': ['v-over', 1.5],
    },
  },
  theme: { box: 'rgba(10, 13, 14, 0.9)', edge: '#6f7c74', plate: '#c8b98a', ink: '#15130c', text: '#ece6d2' },

  items: [
    { id: 'candle', name: 'item.candle', desc: 'item.candle.d', key: true, icon: 'M9 10h6v11H9z M12 10V7 M12 3c2 2 2 4 0 4s-2-2 0-4z' },
    { id: 'salt', name: 'item.salt', desc: 'item.salt.d', key: true, icon: 'M9 8c-4 4-5 12-2 13h10c3-1 2-9-2-13z M8 8h8 M9 8 7 4h10l-2 4' },
    { id: 'mirror', name: 'item.mirror', desc: 'item.mirror.d', key: true, icon: 'M6 9a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M12 15v6' },
    { id: 'rope', name: 'item.rope', desc: 'item.rope.d', key: true, icon: 'M3 12h3a2 2 0 1 1 3 0h3a2 2 0 1 1 3 0h3a2 2 0 1 1 3 0' },
    { id: 'bell', name: 'item.bell', desc: 'item.bell.d', key: true, icon: 'M12 3v5 M9 8h6l3 9H6z M11 17a1 1.5 0 1 0 2 0' },
  ],

  scenes: [
    {
      id: 'room',
      name: 'scene.room',
      art: 'room.webp',
      bed: 0.1,
      exits: [{ to: 'c19', side: 'left' }],
      hotspots: [
        { id: 'fridge', name: 'hs.fridge', at: FRIDGE, rules: look('fridge.real') },
        { id: 'bath', name: 'hs.bath', at: BATH, rules: look('bath.real') },
        { id: 'window', name: 'hs.window', at: WINDOW, rules: look('window.real') },
        { id: 'bed', name: 'hs.bed', at: [29.5, 57.5, 31, 16], rules: look('bed.real') },
        { id: 'wardrobe', name: 'hs.wardrobe', at: [65.5, 31, 15, 45], rules: look('wardrobe.real') },
        { id: 'boxes', name: 'hs.boxes', at: [71, 43, 18.5, 54], rules: look('boxes.real') },
        { id: 'case', name: 'hs.case', at: [63, 74, 8.5, 21.5], rules: look('case.real') },
      ],
    },
    {
      id: 'c19',
      name: 'scene.c19',
      art: 'c19.webp',
      bed: 0.2,
      exits: [],
      hotspots: [
        { id: 'end', name: 'hs.doors', at: [48, 27, 28, 34], rules: look('doors.real') },
        { id: 'burn', name: 'hs.burn', at: [48.5, 73.5, 12, 8], rules: look('burn.real') },
        { id: 'patch', name: 'hs.wallpaper', at: [29, 26, 6, 23], rules: look('patch.real') },
        { id: 'lift', name: 'hs.lift', at: [9, 12, 18.5, 80], rules: [{ do: [ding, doors, ...say('down.1'), { go: 'lobby' }, ding] }] },
        { id: 'mydoor', name: 'hs.mydoor', at: [82, 8, 11, 91], rules: [{ do: [{ go: 'room' }] }] },
      ],
    },
    {
      id: 'lobby',
      name: 'scene.lobby',
      art: 'lobby.webp',
      bed: 0.3,
      exits: [],
      hotspots: [
        {
          id: 'vending',
          name: 'hs.vending',
          at: [1.5, 31, 19, 54],
          rules: [
            { if: 'flag:told', do: say('vend.again') },
            { do: [...say('vend.1'), ...guard('g.1'), ...say('g.2'), ...guard('g.3', 'g.4', 'g.5'), ...say('g.6'), ...guard('g.7'), ...say('g.8'), { set: 'told' }] },
          ],
        },
        { id: 'mail', name: 'hs.mail', at: [21, 34, 16, 30], rules: look('mail.look') },
        { id: 'flyers', name: 'hs.flyers', at: [37.5, 36.5, 7.5, 16], rules: look('flyers.look') },
        {
          id: 'lift',
          name: 'hs.lift',
          at: [45.5, 30, 11.5, 42],
          rules: [
            { if: no('flag:told'), do: say('lobbylift.early') },
            { do: [doors, { go: 'lift' }, ...say('ride.1', 'ride.2', 'ride.3'), ding, doors, ...say('ride.4'), { go: 'c15' }, ...say('c15.in')] },
          ],
        },
        { id: 'broken', name: 'hs.broken', at: [61, 32, 11.5, 37], rules: look('broken.look') },
        {
          id: 'guard',
          name: 'hs.guard',
          at: [86.5, 47, 11.5, 15],
          rules: [
            { if: 'flag:told', do: guard('g.again') },
            { do: [...guard('g.first'), ...say('g.2'), ...guard('g.3', 'g.4', 'g.5'), ...say('g.6'), ...guard('g.7'), ...say('g.8'), { set: 'told' }] },
          ],
        },
      ],
    },
    {
      id: 'lift',
      name: 'scene.lift',
      art: 'lift.webp',
      music: 'm-lift.ogg',
      exits: [],
      hotspots: [
        { id: 'walls', name: 'hs.walls', at: [1, 14, 19, 44], rules: look('walls.look') },
        { id: 'shut', name: 'hs.shut', at: [27, 14, 45, 79], rules: look('shut.look') },
        { id: 'indicator', name: 'hs.indicator', at: [43.5, 5, 10, 7], rules: look('indicator.look') },
        { id: 'speaker', name: 'hs.speaker', at: [58.5, 4, 6, 7], rules: look('speaker.look') },
        { id: 'panel', name: 'hs.panel', at: [87, 2, 10.5, 79], rules: [{ do: [...say('panel.ask'), panel] }] },
      ],
    },
    corridor('c15', 'r15', 1, [{ id: 'end', name: 'hs.doors', at: [48, 27, 28, 34], rules: look('doors.15') }, burn]),
    {
      id: 'r15',
      name: 'scene.mine',
      art: 'r15.webp',
      music: 'm-15.ogg',
      bed: 0.1,
      exits: [{ to: 'c15', side: 'left' }],
      hotspots: [
        { id: 'fridge', name: 'hs.fridge', at: FRIDGE, rules: [{ if: no('item:candle'), do: [...say('fridge.15'), { give: 'candle' }] }, { do: say('fridge.empty') }] },
        bathWall,
        { id: 'window', name: 'hs.window', at: WINDOW, rules: look('window.low') },
        { id: 'bed', name: 'hs.bed', at: [29.5, 57, 31, 15], rules: look('bed.15') },
        { id: 'case', name: 'hs.case', at: [44.5, 64.5, 11.5, 13], rules: [{ if: no('solved:case'), do: [...say('case.15'), { puzzle: 'case' }] }, { do: say('case.after') }] },
        { id: 'boxes', name: 'hs.boxes', at: [70.5, 40, 19.5, 56], rules: look('boxes.15') },
      ],
    },
    corridor('c11', 'r11', 2, [burn]),
    {
      id: 'r11',
      name: 'scene.mine',
      art: 'r11.webp',
      music: 'm-11.ogg',
      bed: 0.1,
      exits: [{ to: 'c11', side: 'left' }],
      hotspots: [
        fridgeEmpty,
        bathWall,
        { id: 'second', name: 'hs.second', at: [33, 33, 8.5, 27], rules: [{ if: no('item:salt'), do: [...say('second.find'), { give: 'salt' }] }, { do: say('second.after') }] },
        { id: 'window', name: 'hs.window', at: WINDOW, rules: look('window.low') },
        { id: 'torn', name: 'hs.torn', at: [59, 36.5, 6, 10], rules: [{ if: no('solved:torn'), do: [...say('torn.11'), { puzzle: 'torn' }] }, { do: [{ cg: 'photo.webp' }, ...say('torn.after')] }] },
        { id: 'photos', name: 'hs.photos', at: [82, 28, 16, 17], rules: look('photos.11') },
        { id: 'wardrobe', name: 'hs.wardrobe', at: [65.5, 31, 15, 34], rules: look('wardrobe.11') },
        { id: 'cup', name: 'hs.cup', at: [70.5, 64, 6.5, 22], rules: look('cup.11') },
        { id: 'shelf', name: 'hs.shelf', at: [77, 55.5, 15, 42], rules: look('shelf.11') },
      ],
    },
    corridor('c8', 'r8', 3, [{ id: 'doors', name: 'hs.doors', at: [39.5, 25, 36, 42], rules: look('doors.8') }]),
    {
      id: 'r8',
      name: 'scene.mine',
      art: 'r8.webp',
      music: 'm-8.ogg',
      bed: 0.1,
      exits: [{ to: 'c8', side: 'left' }],
      hotspots: [
        fridgeEmpty,
        bathWall,
        { id: 'nowindow', name: 'hs.nowindow', at: [42, 27, 16, 30], rules: look('nowindow.8') },
        { id: 'chair', name: 'hs.chair', at: [31, 48, 10, 28], rules: look('chair.8') },
        { id: 'bed', name: 'hs.bed', at: [36, 64, 28, 28], rules: look('bed.8') },
        { id: 'pillow', name: 'hs.pillow', at: [44.5, 58, 11, 6], rules: [{ if: no('item:mirror'), do: [...say('pillow.find'), { give: 'mirror' }] }, { do: say('pillow.after') }] },
        { id: 'wardrobe', name: 'hs.wardrobe', at: [65.5, 8, 15, 49], rules: look('wardrobe.8') },
        { id: 'locker', name: 'hs.locker', at: [72, 57, 12, 33], rules: [{ if: no('solved:locker'), do: [...say('locker.8'), { puzzle: 'locker' }] }, { do: say('locker.after') }] },
      ],
    },
    corridor('c3', 'r3', 4, [burn]),
    {
      id: 'r3',
      name: 'scene.mine',
      art: 'r3.webp',
      music: 'm-3.ogg',
      bed: 0.1,
      exits: [{ to: 'c3', side: 'left' }],
      hotspots: [
        fridgeEmpty,
        { id: 'ceilbed', name: 'hs.ceilbed', at: [29.5, 12, 45, 20], rules: look('ceilbed.3') },
        { id: 'portraits', name: 'hs.portraits', at: [25, 33, 13, 20], rules: look('portraits.3') },
        { id: 'window', name: 'hs.window', at: [46, 36.5, 8.5, 17], rules: look('window.3') },
        { id: 'wardrobe', name: 'hs.wardrobe', at: [58.5, 32, 22, 51], rules: [{ if: no('item:rope'), do: [...say('wardrobe.find'), { give: 'rope' }] }, { do: say('wardrobe.3') }] },
        { id: 'lamp', name: 'hs.lamp', at: [55, 65, 8, 17], rules: look('lamp.3') },
        { id: 'strips', name: 'hs.strips', at: [36.5, 73, 18, 15], rules: [{ if: no('solved:strips'), do: [...say('strips.3'), { puzzle: 'strips' }] }, { do: say('strips.after') }] },
      ],
    },
    {
      id: 'blank',
      name: 'scene.blank',
      art: 'blank.webp',
      music: 'm-blank.ogg',
      bed: 0.8,
      exits: [{ to: 'lift', side: 'left' }],
      hotspots: [
        { id: 'lift', name: 'hs.lift', at: [0, 4, 15.5, 95], rules: [{ do: [doors, { go: 'lift' }] }] },
        { id: 'wreck', name: 'hs.wreck', at: [21, 29, 13, 62], rules: [{ if: no('solved:panel'), do: [...say('wreck.look'), { puzzle: 'panel' }] }, { do: say('wreck.after') }] },
        { id: 'bed', name: 'hs.bed', at: [35.5, 57, 33.5, 33], rules: look('bed.blank') },
        { id: 'paper', name: 'hs.paper', at: [50.5, 66, 9.5, 7.5], rules: look('paper.after') },
        { id: 'box', name: 'hs.lastbox', at: [74, 65, 15, 18], rules: [{ if: no('item:bell'), do: [...say('lastbox.find'), { give: 'bell' }] }, { do: say('lastbox.after') }] },
        { id: 'rail', name: 'hs.rail', at: [89, 52, 10, 19], rules: look('rail.look') },
      ],
    },
  ],

  puzzles: [
    { id: 'case', name: 'pz.case', prompt: 'pz.case.p', kind: 'code', answer: '7316', solved: [{ sfx: 'lock' }, ...say('case.open'), ...page('p1.1', 'p1.2'), ding, ...say('p1.after')] },
    {
      id: 'torn',
      name: 'pz.torn',
      prompt: 'pz.torn.p',
      kind: 'pieces',
      art: 'photo.webp',
      cols: 3,
      rows: 2,
      solved: [{ cg: 'photo.webp' }, ...say('torn.1', 'torn.2'), ...page('p2.1'), bare, ding, ...say('p2.after')],
    },
    { id: 'locker', name: 'pz.locker', prompt: 'pz.locker.p', kind: 'code', answer: '7628', solved: [{ sfx: 'lock' }, ...say('locker.open'), ...page('p3.1', 'p3.2'), ding, ...say('p3.after')] },
    {
      id: 'strips',
      name: 'pz.strips',
      prompt: 'pz.strips.p',
      kind: 'order',
      cards: ['strip.1', 'strip.2', 'strip.3', 'strip.4', 'strip.5'],
      solved: [...say('strips.1'), ...page('p4.1', 'p4.2'), ding, ...say('p4.after')],
    },
    { id: 'panel', name: 'pz.panel', prompt: 'pz.panel.p', kind: 'pieces', art: 'panel.webp', cols: 3, rows: 3, solved: [{ sfx: 'lock' }, { cg: 'panel.webp' }, ...say('wreck.1')] },
  ],

  deadlines: [],

  endings: {
    good: { title: 'end.good.t', lines: ['end.good.1', 'end.good.2', 'end.good.3'] },
    normal: { title: 'end.normal.t', lines: ['end.normal.1', 'end.normal.2'] },
    bad: { title: 'end.bad.t', lines: ['end.bad.1'] },
    gameover: { title: 'end.over.t', lines: ['end.over.1'], art: 'cg-over.webp' },
  },

  text,
};

export default game;
