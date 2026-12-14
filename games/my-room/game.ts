// Tape 01: My Room. Pure data; see systems/new-game.md for the format.
import type { Game, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const tv = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.tv' }));
const at = (h: number, m: number) => h * 3600 + m * 60;

const game: Game = {
  id: 'my-room',
  rev: 1,
  tapeNo: 1,
  minutes: 10,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  cover: 'cover.svg',
  start: 'bed',
  intro: [...say('intro.1', 'intro.2'), { sfx: 'static' }, ...tv('intro.3', 'intro.4', 'intro.5'), ...say('intro.6')],
  clock: { start: at(2, 47), end: at(3, 33), scale: 5 },
  light: 'flashlight',

  items: [
    { id: 'flashlight', name: 'item.flashlight', desc: 'item.flashlight.d', key: true, icon: 'M3 10h9l4-3h4v10h-4l-4-3H3z M7 10v4' },
    { id: 'key', name: 'item.key', desc: 'item.key.d', key: true, icon: 'M3 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M11 12h10 M17 12v3 M20 12v2' },
    { id: 'musicbox', name: 'item.musicbox', desc: 'item.musicbox.d', key: true, icon: 'M4 10h14v9H4z M4 10l3-4h8l3 4 M18 14h3 M21 12v4 M9 14h4' },
    { id: 'photo', name: 'item.photo', desc: 'item.photo.d', key: true, icon: 'M4 5h16v14H4z M4 16l5-5 4 4 2-2 5 5 M15 9h.01' },
    { id: 'diary', name: 'item.diary', desc: 'item.diary.d', key: true, icon: 'M6 4h12v16H6z M9 4v16 M12 8h4 M12 11h4' },
    { id: 'tape', name: 'item.tape', desc: 'item.tape.d', key: true, icon: 'M3 7h18v10H3z M6 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M14 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M10 12h4' },
    { id: 'idcard', name: 'item.idcard', desc: 'item.idcard.d', key: true, icon: 'M3 6h18v12H3z M6 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M5 16c1-2 5-2 6 0 M14 10h5 M14 13h4' },
  ],

  scenes: [
    {
      id: 'bed',
      name: 'scene.bed',
      art: 'bed.svg',
      exits: [{ to: 'desk', side: 'right' }],
      hotspots: [
        {
          id: 'window',
          name: 'hs.window',
          at: [9.5, 12.5, 23.5, 35.5],
          rules: [
            { if: { not: 'item:musicbox' }, do: [...say('win.take'), { give: 'musicbox' }] },
            { do: say('win.after') },
          ],
        },
        {
          id: 'nightstand',
          name: 'hs.nightstand',
          at: [24, 51, 12, 28],
          rules: [
            { if: { not: 'item:flashlight' }, do: [...say('ns.take'), { give: 'flashlight' }] },
            { do: say('ns.clock') },
          ],
        },
        {
          id: 'bed',
          name: 'hs.bed',
          at: [40, 50, 54, 23],
          rules: [
            { if: { not: 'flag:door_locked' }, do: say('bed.notyet') },
            {
              do: [
                ...say('bed.ask'),
                {
                  choice: [
                    { text: 'bed.sleep', then: [{ end: true }] },
                    { text: 'bed.stay', then: say('bed.stayed') },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'underbed',
          name: 'hs.underbed',
          at: [39.5, 74, 54.5, 8],
          rules: [
            { if: { not: 'item:flashlight' }, do: say('ub.dark') },
            { if: { not: 'item:key' }, do: [...say('ub.take'), { give: 'key' }] },
            { do: say('ub.after') },
          ],
        },
      ],
    },
    {
      id: 'desk',
      name: 'scene.desk',
      art: 'desk.svg',
      exits: [
        { to: 'bed', side: 'left' },
        { to: 'door', side: 'right' },
      ],
      hotspots: [
        {
          id: 'tv',
          name: 'hs.tv',
          at: [20, 28, 26, 31],
          rules: [
            { if: 'solved:vcr', do: say('tv.after') },
            { if: 'item:tape', do: [...say('tv.insert'), { puzzle: 'vcr' }] },
            { do: say('tv.idle') },
          ],
        },
        { id: 'calendar', name: 'hs.calendar', at: [53.5, 16.5, 13, 22.5], rules: [{ do: say('cal.look') }] },
        {
          id: 'drawer',
          name: 'hs.drawer',
          at: [50, 61, 23, 12],
          rules: [{ if: 'solved:drawer', do: say('dr.empty') }, { do: [{ puzzle: 'drawer' }] }],
        },
        {
          id: 'shelf',
          name: 'hs.shelf',
          at: [79, 14, 12, 16],
          rules: [
            { if: { not: 'item:photo' }, do: [...say('sh.take'), { give: 'photo' }] },
            { do: say('sh.after') },
          ],
        },
      ],
    },
    {
      id: 'door',
      name: 'scene.door',
      art: 'door.svg',
      exits: [{ to: 'desk', side: 'left' }],
      hotspots: [
        {
          id: 'coat',
          name: 'hs.coat',
          at: [13.5, 21, 14, 45],
          rules: [
            { if: { not: 'item:idcard' }, do: [...say('coat.take'), { give: 'idcard' }] },
            { do: say('coat.after') },
          ],
        },
        {
          id: 'door',
          name: 'hs.door',
          at: [36.5, 15, 24.5, 65],
          rules: [
            { if: 'flag:door_locked', do: say('door.locked') },
            { if: 'item:key', do: [{ sfx: 'lock' }, ...say('door.lock'), { set: 'door_locked' }] },
            { do: say('door.nokey') },
          ],
        },
        {
          id: 'closet',
          name: 'hs.closet',
          at: [67, 12.5, 30, 67.5],
          rules: [
            { if: { not: 'item:flashlight' }, do: say('cl.dark') },
            { if: { not: 'item:tape' }, do: [...say('cl.take'), { give: 'tape' }] },
            { do: say('cl.after') },
          ],
        },
      ],
    },
  ],

  puzzles: [
    {
      id: 'drawer',
      name: 'pz.drawer',
      prompt: 'pz.drawer.p',
      kind: 'code',
      answer: '1408',
      penalty: 30,
      solved: [{ sfx: 'lock' }, ...say('dr.open'), { give: 'diary' }, ...say('dr.read')],
    },
    {
      id: 'vcr',
      name: 'pz.vcr',
      prompt: 'pz.vcr.p',
      kind: 'code',
      answer: '2319',
      penalty: 30,
      solved: [{ sfx: 'sting' }, ...say('vcr.1', 'vcr.2', 'vcr.3')],
    },
  ],

  deadlines: [{ id: 'door', at: at(3, 0), unless: 'flag:door_locked', notice: 'dl.door', warn: 240 }],

  endings: {
    good: { title: 'end.good.t', lines: ['end.good.1', 'end.good.2', 'end.good.3', 'end.good.4'] },
    normal: { title: 'end.normal.t', lines: ['end.normal.1', 'end.normal.2', 'end.normal.3'] },
    bad: { title: 'end.bad.t', lines: ['end.bad.1', 'end.bad.2', 'end.bad.3'] },
    gameover: { title: 'end.over.t', lines: ['end.over.1', 'end.over.2'] },
  },

  text,
};

export default game;
