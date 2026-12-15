// Tape 01: My Room. Pure data; see systems/new-game.md for the format and CLAUDE.md for the brief.
import type { Cond, Game, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const she = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.girl' }));
const tape = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.tape' }));
const at = (h: number, m: number) => h * 3600 + m * 60;
const later: Cond = { not: 'night:1' };
/** A thing that is only ever looked at; the line can change on the last night. */
const cg = (name: string): Step => ({ cg: `cg-${name}.webp` });
const look = (id: string, last?: string): Rule[] => (last ? [{ if: 'night:3', do: say(last) }, { do: say(id) }] : [{ do: say(id) }]);

const medicine: Step = {
  choice: [
    { text: 'med.take', then: [...say('med.taken'), { sleep: true }] },
    { text: 'med.wait', then: say('med.waited') },
  ],
};

const game: Game = {
  id: 'my-room',
  rev: 3,
  tapeNo: 1,
  minutes: 45,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  cover: 'cover.webp',
  start: 'room',
  intro: [...say('n1.1', 'n1.2', 'n1.3', 'n1.4', 'n1.5')],
  // One night is 02:00 to 03:00 on screen and 15 minutes for the player.
  clock: { start: at(2, 0), end: at(3, 0), scale: 4 },
  nights: {
    count: 3,
    forced: say('forced.1', 'forced.2', 'forced.3'),
    wake: [
      [...say('n2.1', 'n2.2'), { sfx: 'knock' }, ...say('n2.3', 'n2.4')],
      say('n3.1', 'n3.2', 'n3.3', 'n3.4'),
    ],
  },
  cast: { 'who.girl': ['girl-1.webp', 'girl-2.webp', 'girl-3.webp'] },
  audio: {
    bed: [['night.ogg', 0.3]],
    sfx: {
      knock: ['knock.ogg', 0.8],
      click: ['click.ogg', 0.35],
      lock: ['lock.ogg', 0.6],
      pick: ['pick.ogg', 0.6],
      wrong: ['wrong.ogg', 0.5],
    },
  },
  light: 'flashlight',

  items: [
    { id: 'flashlight', name: 'item.flashlight', desc: 'item.flashlight.d', key: true, icon: 'M3 10h9l4-3h4v10h-4l-4-3H3z M7 10v4' },
    { id: 'tape', name: 'item.tape', desc: 'item.tape.d', key: true, icon: 'M3 7h18v10H3z M6 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M14 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M10 12h4' },
    { id: 'drawing', name: 'item.drawing', desc: 'item.drawing.d', key: true, icon: 'M4 5h16v14H4z M4 16l5-5 4 4 2-2 5 5 M15 9h.01' },
    { id: 'notice', name: 'item.notice', desc: 'item.notice.d', key: true, icon: 'M6 3h12v18H6z M9 7h6v5H9z M9 15h6 M9 18h4' },
    { id: 'hat', name: 'item.hat', desc: 'item.hat.d', key: true, icon: 'M4 16c0-6 3-9 8-9s8 3 8 9z M2 16h20 M12 7V5' },
    { id: 'clippings', name: 'item.clippings', desc: 'item.clippings.d', key: true, icon: 'M4 5h11v14H4z M7 9h5 M7 12h5 M7 15h3 M15 8h5v11h-5' },
    { id: 'storekey', name: 'item.storekey', desc: 'item.storekey.d', key: true, icon: 'M3 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M11 12h10 M17 12v3 M20 12v2' },
  ],

  scenes: [
    {
      id: 'room',
      name: 'scene.room',
      art: ['room-1.webp', 'room-2.webp', 'room-3.webp'],
      exits: [{ to: 'hall', side: 'right' }],
      hotspots: [
        { id: 'window', name: 'hs.window', at: [37, 20, 27, 26], rules: look('window.look', 'window.n3') },
        {
          id: 'desk',
          name: 'hs.desk',
          at: [9.5, 58, 20, 18],
          rules: [
            { if: 'solved:drawing', do: [{ cg: 'drawing.webp' }, ...say('desk.done')] },
            { if: 'item:drawing', do: [...say('desk.lay'), { puzzle: 'drawing' }] },
            { do: say('desk.look') },
          ],
        },
        { id: 'futon', name: 'hs.futon', at: [9, 77, 16, 17], rules: look('futon.look', 'futon.n3') },
        { id: 'bed', name: 'hs.bed', at: [38, 53, 34, 13], rules: [{ if: 'night:3', do: say('bed.n3') }, { if: 'night:2', do: say('bed.n2') }, { do: say('bed.look') }] },
        {
          id: 'underbed',
          name: 'hs.underbed',
          at: [39, 67, 33, 6],
          rules: [
            { if: { not: 'item:flashlight' }, do: say('ub.dark') },
            { if: { not: 'item:drawing' }, do: [...say('ub.find'), cg('pieces'), { give: 'drawing' }, ...say('ub.torn')] },
            { do: say('ub.after') },
          ],
        },
        {
          id: 'toybox',
          name: 'hs.toybox',
          at: [73, 61, 15, 23],
          rules: [{ if: 'solved:toybox', do: say('toy.empty') }, { do: [...say('toy.look'), { puzzle: 'toybox' }] }],
        },
        {
          id: 'girl1',
          name: 'hs.girl',
          at: [56, 30, 15, 70],
          art: 'girl-1.webp',
          show: 'night:1',
          rules: [
            {
              do: [
                ...she('g1.1'),
                {
                  choice: [
                    { text: 'g1.askSleep', then: [...she('g1.sleep.1', 'g1.sleep.2'), ...say('g1.sleep.3')] },
                    { text: 'g1.askWant', then: [...she('g1.want.1', 'g1.want.2'), ...say('g1.want.3')] },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'girl2',
          name: 'hs.girl',
          at: [85, 34, 14, 66],
          art: 'girl-2.webp',
          show: 'night:2',
          rules: [
            {
              do: [
                ...say('g2.1'),
                ...she('g2.2'),
                {
                  choice: [
                    { text: 'g2.askWhose', then: [...she('g2.whose.1', 'g2.whose.2'), ...say('g2.whose.3')] },
                    { text: 'g2.askTurn', then: [...she('g2.turn.1', 'g2.turn.2'), ...say('g2.turn.3')] },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'girl3',
          name: 'hs.girl',
          at: [41, 14, 18, 86],
          art: 'girl-3.webp',
          show: 'night:3',
          rules: [
            {
              do: [
                ...say('g3.1'),
                ...she('g3.2', 'g3.3'),
                {
                  choice: [
                    { text: 'g3.askFace', then: she('g3.face.1', 'g3.face.2', 'g3.face.3') },
                    { text: 'g3.askRoom', then: [...she('g3.room.1', 'g3.room.2'), ...say('g3.room.3')] },
                  ],
                },
                ...she('g3.end.1', 'g3.end.2'),
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'hall',
      name: 'scene.hall',
      art: 'hall.webp',
      exits: [
        { to: 'room', side: 'left' },
        { to: 'living', side: 'right' },
      ],
      hotspots: [
        { id: 'bathdoor', name: 'hs.bathdoor', at: [12, 9, 14, 78], rules: [{ do: [{ go: 'bath' }] }] },
        { id: 'chart', name: 'hs.chart', at: [26.5, 42, 5.5, 20], rules: look('chart.look', 'chart.n3') },
        {
          id: 'storedoor',
          name: 'hs.storedoor',
          at: [42, 27.5, 16, 44],
          rules: [
            { if: 'item:storekey', do: [...say('sd.key'), { puzzle: 'store' }] },
            { if: 'night:1', do: say('sd.n1') },
            { do: [{ sfx: 'knock' }, ...say('sd.later')] },
          ],
        },
        { id: 'coat', name: 'hs.coat', at: [65, 27, 12, 36], rules: [{ if: 'solved:clippings', do: say('coat.known') }, { do: say('coat.look') }] },
        { id: 'shoes', name: 'hs.shoes', at: [63, 65, 13, 17], rules: look('shoes.look') },
        { id: 'stairs', name: 'hs.stairs', at: [78, 66, 15, 32], rules: [{ if: 'night:3', do: say('stairs.n3') }, { if: 'night:2', do: say('stairs.n2') }, { do: say('stairs.n1') }] },
      ],
    },
    {
      id: 'living',
      name: 'scene.living',
      art: 'living.webp',
      exits: [
        { to: 'hall', side: 'left' },
        { to: 'kitchen', side: 'right' },
      ],
      hotspots: [
        { id: 'clock', name: 'hs.clock', at: [46, 9, 8, 10.5], rules: look('clock.look') },
        {
          id: 'tv',
          name: 'hs.tv',
          at: [13, 45, 19, 29],
          rules: [
            { if: 'night:1', do: say('tv.n1') },
            { if: 'item:tape', do: [...say('tv.insert'), { sfx: 'static' }, cg('tv'), ...tape('tv.1', 'tv.2', 'tv.3'), ...say('tv.4', 'tv.5')] },
            { do: say('tv.none') },
          ],
        },
        { id: 'papers', name: 'hs.papers', at: [40, 64, 13, 9], rules: look('papers.look') },
        { id: 'cushion', name: 'hs.cushion', at: [19, 76, 13, 10], rules: look('cushion.look') },
        { id: 'phone', name: 'hs.phone', at: [78, 36, 11, 7.5], rules: look('phone.look', 'phone.n3') },
        {
          id: 'drawer',
          name: 'hs.drawer',
          at: [75, 55, 16, 22],
          rules: [{ if: 'solved:drawer', do: say('dr.empty') }, { do: [...say('dr.look'), { puzzle: 'drawer' }] }],
        },
      ],
    },
    {
      id: 'kitchen',
      name: 'scene.kitchen',
      art: 'kitchen.webp',
      exits: [{ to: 'living', side: 'left' }],
      hotspots: [
        { id: 'fridge', name: 'hs.fridge', at: [11.5, 32, 17.5, 49], rules: look('fridge.look') },
        { id: 'calendar', name: 'hs.calendar', at: [31.5, 36, 9.5, 16.5], rules: look('cal.look', 'cal.n3') },
        {
          id: 'table',
          name: 'hs.table',
          at: [37, 55, 25, 17],
          rules: [
            { if: 'solved:clippings', do: [cg('clippings'), ...say('table.done')] },
            { if: 'item:clippings', do: [...say('table.lay'), { puzzle: 'clippings' }] },
            { do: say('table.look') },
          ],
        },
        {
          id: 'mail',
          name: 'hs.mail',
          at: [87.5, 59, 11.5, 8],
          rules: [
            { if: 'item:notice', do: say('mail.after') },
            { if: later, do: [...say('mail.find'), cg('notice'), { give: 'notice' }, ...say('mail.read.1', 'mail.read.2', 'mail.read.3')] },
            { do: say('mail.n1') },
          ],
        },
        {
          id: 'drawers',
          name: 'hs.drawers',
          at: [82, 67, 9, 31],
          rules: [
            { if: { not: 'item:flashlight' }, do: [...say('kd.find'), { give: 'flashlight' }] },
            { do: say('kd.after') },
          ],
        },
      ],
    },
    {
      id: 'bath',
      name: 'scene.bath',
      art: 'bath.webp',
      exits: [{ to: 'hall', side: 'left' }],
      hotspots: [
        { id: 'tub', name: 'hs.tub', at: [2, 66, 37, 32], rules: look('tub.look', 'tub.n3') },
        {
          id: 'cabinet',
          name: 'hs.cabinet',
          at: [49, 22, 17, 25],
          rules: [
            { if: { all: ['night:3', { not: 'item:storekey' }] }, do: [cg('key'), ...say('cab.key.1'), { give: 'storekey' }, ...say('cab.key.2')] },
            { do: [...say('cab.look'), medicine] },
          ],
        },
        { id: 'sink', name: 'hs.sink', at: [48.5, 48, 19, 21], rules: look('sink.look') },
        {
          id: 'basket',
          name: 'hs.basket',
          at: [67.5, 65, 13, 25],
          rules: [
            { if: 'item:hat', do: say('basket.after') },
            { if: later, do: [...say('basket.find'), cg('hat'), { give: 'hat' }, ...say('basket.read')] },
            { do: say('basket.n1') },
          ],
        },
        { id: 'towels', name: 'hs.towels', at: [77, 43, 11, 21.5], rules: look('towels.look') },
      ],
    },
    {
      id: 'store',
      name: 'scene.store',
      art: 'store.webp',
      exits: [],
      hotspots: [
        { id: 'swindow', name: 'hs.swindow', at: [19.5, 29, 28.5, 26], rules: look('sw.look') },
        { id: 'sdrawings', name: 'hs.sdrawings', at: [64.5, 23.5, 24, 51], rules: look('sdr.look') },
        { id: 'scratches', name: 'hs.scratches', at: [82, 72, 7, 12], rules: look('scr.look') },
        {
          id: 'sfuton',
          name: 'hs.sfuton',
          at: [26, 70, 44, 17.5],
          rules: [{ do: [...say('sf.1', 'sf.2', 'sf.3'), cg('rabbit'), ...say('sf.4'), { cg: null }, ...she('sf.5', 'sf.6'), ...say('sf.7'), { end: true }] }],
        },
      ],
    },
  ],

  puzzles: [
    {
      id: 'toybox',
      name: 'pz.toybox',
      prompt: 'pz.toybox.p',
      kind: 'code',
      answer: '0903',
      penalty: 60,
      solved: [{ sfx: 'lock' }, cg('toybox'), ...say('toy.open.1', 'toy.open.2'), { give: 'tape' }, ...say('toy.open.3')],
    },
    {
      id: 'drawing',
      name: 'pz.drawing',
      prompt: 'pz.drawing.p',
      kind: 'pieces',
      art: 'drawing.webp',
      cols: 3,
      rows: 2,
      penalty: 0,
      solved: [{ cg: 'drawing.webp' }, ...say('draw.1', 'draw.2', 'draw.3', 'draw.4')],
    },
    {
      id: 'drawer',
      name: 'pz.drawer',
      prompt: 'pz.drawer.p',
      kind: 'code',
      answer: '0712',
      penalty: 60,
      solved: [{ sfx: 'lock' }, ...say('dr.open.1'), { give: 'clippings' }, ...say('dr.open.2')],
    },
    {
      id: 'clippings',
      name: 'pz.clippings',
      prompt: 'pz.clippings.p',
      kind: 'order',
      cards: ['clip.1', 'clip.2', 'clip.3', 'clip.4'],
      penalty: 60,
      solved: [cg('clippings'), ...say('clip.done.1', 'clip.done.2', 'clip.done.3')],
    },
    {
      id: 'store',
      name: 'pz.store',
      prompt: 'pz.store.p',
      kind: 'code',
      answer: '0830',
      penalty: 60,
      solved: [{ sfx: 'lock' }, ...say('store.open.1', 'store.open.2'), { go: 'store' }, ...say('store.in.1', 'store.in.2', 'store.in.3')],
    },
  ],

  deadlines: [],

  endings: {
    good: { title: 'end.good.t', lines: ['end.good.1', 'end.good.2', 'end.good.3', 'end.good.4'] },
    normal: { title: 'end.normal.t', lines: ['end.normal.1', 'end.normal.2', 'end.normal.3', 'end.normal.4'] },
    bad: { title: 'end.bad.t', lines: ['end.bad.1', 'end.bad.2', 'end.bad.3', 'end.bad.4'] },
    gameover: { title: 'end.over.t', lines: ['end.over.1', 'end.over.2', 'end.over.3'] },
  },

  text,
};

export default game;
