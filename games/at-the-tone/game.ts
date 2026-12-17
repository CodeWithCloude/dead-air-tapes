// Tape 02: At the Tone. Pure data; see systems/new-game.md for the format and CLAUDE.md for the brief.
// The two one o'clocks are the engine's nights: night 1 is the first hour, night 2 the second.
import type { Cond, Game, Hotspot, Option, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const by = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who }));
/** The co-worker, in three poses: smiling, holding his cup, side-on. */
const him = by('who.him');
const himCup = by('who.himCup');
const himSide = by('who.himSide');
const line = by('who.line');
const uncle = by('who.uncle');
const caller = by('who.caller');
const outside = by('who.out');
const at = (h: number, m: number) => h * 3600 + m * 60;

const hour1: Cond = 'night:1';
const hour2: Cond = 'night:2';
const both = (...all: Cond[]): Cond => ({ all });
const no = (cond: Cond): Cond => ({ not: cond });
/** A thing that is only looked at: one line for each hour. */
const look = (first: string, second = first): Rule[] => (first === second ? [{ do: say(first) }] : [{ if: hour2, do: say(second) }, { do: say(first) }]);

// ---- asking him ------------------------------------------------------------
// He never gives a wrong hint. The one thing he avoids is the minute 1:51.
const hints: Option[] = [
  { text: 'ask.cabinet', if: no('solved:cabinet'), then: [...himCup('hint.cabinet.1'), ...say('hint.cabinet.2')] },
  { text: 'ask.calls', if: both(hour2, 'solved:cabinet', no('solved:calls')), then: himCup('hint.calls.1') },
  { text: 'ask.photo', if: no('solved:photo'), then: [...himSide('hint.photo.1'), ...say('hint.photo.2')] },
  { text: 'ask.booth', if: both(hour2, no('solved:booth')), then: [...himSide('hint.booth.1'), ...say('hint.booth.2')] },
  { text: 'ask.drawer', if: both('solved:booth', no('solved:drawer')), then: [...say('hint.drawer.1'), ...himCup('hint.drawer.2'), ...say('hint.drawer.3')] },
];

const menu1: Step = {
  choice: [
    ...hints,
    { text: 'ask.chat', if: no('flag:chat1'), then: [{ set: 'chat1' }, ...him('chat.1a'), ...say('chat.1b')] },
    { text: 'ask.chat', if: both('flag:chat1', no('flag:chat2')), then: [{ set: 'chat2' }, ...himCup('chat.2a'), ...say('chat.2b')] },
    { text: 'ask.chat', if: both('flag:chat2', no('flag:chat3')), then: [{ set: 'chat3' }, ...himSide('chat.3a'), ...say('chat.3b'), ...him('chat.3c')] },
    { text: 'ask.chat', if: 'flag:chat3', then: say('chat.4') },
    { text: 'ask.none', then: say('sit.quiet') },
  ],
};
const menu2: Step = { choice: [...hints, { text: 'ask.time', then: say('time.1', 'time.2') }, { text: 'ask.none', then: say('none.h2') }] };

/** After the call in the booth he is in every room before the player is. */
const follow = (room: string, box: Hotspot['at'], art: string, show: Cond = 'flag:call'): Hotspot => ({
  id: 'himlate',
  name: 'hs.him',
  at: box,
  art,
  show,
  rules: [{ do: [...say(`late.${room}`), ...himCup('him.open'), menu2] }],
});

const locker: Rule[] = [{ if: no('item:handset'), do: [...say('locker.find'), { give: 'handset' }] }, { do: say('locker.after') }];

// ---- the big beats ---------------------------------------------------------
const sitDown: Step[] = [
  ...say('sit.1'),
  ...him('sit.2'),
  ...say('sit.3'),
  { sfx: 'ring' },
  ...say('sit.4', 'un.1'),
  ...uncle('un.2', 'un.3'),
  ...say('un.4'),
  {
    choice: [
      { text: 'un.warn', then: [{ set: 'warned' }, ...uncle('un.warn.1'), ...say('un.warn.2')] },
      { text: 'un.chance', then: [{ set: 'chance' }, ...uncle('un.chance.1'), ...say('un.chance.2')] },
    ],
  },
  ...himSide('un.5'),
  ...say('un.6'),
  { set: 'called' },
];

const turnBack: Step[] = [...say('turn.1', 'turn.2', 'turn.3'), ...line('line.100'), ...say('turn.4'), ...him('turn.5')];

const ladderTest: Step = {
  choice: [
    { text: 'test.phone', then: [...himCup('test.phone.1'), ...say('test.phone.2')] },
    { text: 'test.face', then: [...him('test.face.1'), ...say('test.face.2')] },
    { text: 'test.none', then: [...say('test.none.1'), ...himCup('test.none.2'), ...say('test.none.3')] },
  ],
};

const boothCall = (ask: string): Step[] => [
  ...say('script.1'),
  { sfx: 'ring' },
  ...say('script.2'),
  ...caller('script.3'),
  ...say(ask),
  ...caller('script.5'),
  ...say('script.6'),
  { set: 'call' },
  { sfx: 'knock' },
  ...say('script.7'),
];

const door: Step = { cg: 'cg-door.webp' };
const firstKnock: Step[] = [door, { sfx: 'knock' }, ...say('knock.1'), ...outside('knock.2'), ...say('knock.3'), ...himCup('knock.4'), ...say('knock.5', 'knock.6'), { set: 'knocked' }];
const nextKnock: Step[] = [door, { sfx: 'knock' }, ...say('knock.again')];
const standBetween: Step[] = [
  ...say('knock.between'),
  {
    choice: [
      { text: 'knock.go', then: [{ end: true }] },
      { text: 'knock.wait', then: say('knock.wait.1') },
    ],
  },
];

const game: Game = {
  id: 'at-the-tone',
  rev: 1,
  tapeNo: 2,
  minutes: 40,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  cover: 'cover.webp',
  start: 'break',
  intro: [
    ...say('in.1'),
    ...him('in.2'),
    ...say('in.3'),
    ...him('in.3b', 'in.3c'),
    ...himCup('in.4'),
    ...say('in.5'),
    ...line('line.100'),
    ...say('in.6', 'in.7'),
    {
      choice: [
        { text: 'in.hello', then: [{ set: 'hello' }, ...say('in.hello.1')] },
        { text: 'in.thanks', then: [{ set: 'thanks' }, ...say('in.thanks.1')] },
        { text: 'in.none', then: say('in.none.1') },
      ],
    },
    ...him('in.8'),
  ],
  // Each hour is 01:00 to 02:00 on screen and 15 minutes for the player.
  clock: { start: at(1, 0), end: at(2, 0), scale: 4 },
  nights: {
    count: 2,
    labels: ['hour.1', 'hour.2'],
    forced: [
      [{ go: 'clock' }, ...turnBack],
      [{ sfx: 'knock' }, ...say('forced.1')],
    ],
    wake: [[...say('wake.1', 'wake.2'), ...him('wake.3'), ...say('wake.4', 'wake.5')]],
  },
  cast: {
    'who.him': ['him-smile-1.webp', 'him-smile-2.webp'],
    'who.himCup': ['him-cup-1.webp', 'him-cup-2.webp'],
    'who.himSide': ['him-side-1.webp', 'him-side-2.webp'],
  },
  audio: {
    // Room sound only, never music: the user's rule for this tape. Each room's own is in `music`.
    bed: [['a-booth-2.ogg', 0.12]],
    music: 0.5,
    // Only what comes down the wire is spoken; the beep is part of the recording.
    voice: {
      'who.line|line.100': ['v-one', 1.6],
      'who.line|jack.2': ['v-minutes', 1.6],
      'who.line|jack.h2b': ['v-still', 1.6],
      'who.line|testphone.h2b': ['v-mixed', 1.6],
      'who.line|calls.3': ['v-me', 1.6],
      'who.caller|un.2': ['v-again', 1.6],
      '|end.good.2': ['v-last', 1.6],
    },
  },
  theme: { box: 'rgba(13, 8, 14, 0.9)', edge: '#9a5a2c', plate: '#c27836', ink: '#1a0c08', text: '#f2e2c6' },

  items: [
    { id: 'handset', name: 'item.handset', desc: 'item.handset.d', key: true, icon: 'M5 4h4v5H7v6h2v5H5z M9 12h5l3-3 M14 12l3 3 M17 9h3 M17 15h3' },
    { id: 'card', name: 'item.card', desc: 'item.card.d', key: true, icon: 'M6 3h12v18H6z M9 7h6 M9 11h2 M13 11h2 M9 15h2' },
    { id: 'photo', name: 'item.photo', desc: ['item.photo.d1', 'item.photo.d2'], key: true, icon: 'M3 5h18v14H3z M8 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M6 19c0-3 2-4 4-4s4 1 4 4 M15 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0' },
    { id: 'log', name: 'item.log', desc: 'item.log.d', key: true, icon: 'M5 3h13v18H5z M8 3v18 M11 8h5 M11 12h5 M11 16h3' },
    { id: 'calls', name: 'item.calls', desc: 'item.calls.d', key: true, icon: 'M3 6h18v12H3z M6 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M14 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M8 18l1-2h6l1 2' },
    { id: 'reel', name: 'item.reel', desc: 'item.reel.d', key: true, icon: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0 M10 6h4v2h-4z M6 14h3v3H7z M15 14h3l-1 3h-2z' },
    { id: 'key', name: 'item.key', desc: 'item.key.d', key: true, icon: 'M3 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M11 12h10 M17 12v3 M20 12v2' },
  ],

  scenes: [
    {
      id: 'break',
      name: 'scene.break',
      art: ['break-1.webp', 'break-2.webp'],
      music: ['a-break-1.ogg', 'a-break-2.ogg'],
      still: hour1, // the first hour he keeps the clock off you in here
      exits: [{ to: 'hall', side: 'right' }],
      hotspots: [
        { id: 'wall', name: 'hs.wall', at: [46, 18, 8, 11], rules: look('wall.h1', 'wall.h2') },
        { id: 'hooks', name: 'hs.hooks', at: [2, 26, 12.5, 38], rules: look('hooks.h1', 'hooks.h2') },
        {
          id: 'locker',
          name: 'hs.locker',
          at: [17, 26, 16, 54],
          show: no('flag:call'),
          rules: locker,
        },
        {
          id: 'keybox',
          name: 'hs.keybox',
          at: [62.5, 30.5, 14.5, 15.5],
          rules: [{ if: hour1, do: say('keybox.h1') }, { if: no('item:key'), do: [...say('keybox.find'), { give: 'key' }] }, { do: say('keybox.after') }],
        },
        {
          id: 'phone',
          name: 'hs.phone',
          at: [76.5, 49.5, 8.5, 6.5],
          rules: [
            { if: hour1, do: say('phone.h1') },
            { if: both('flag:warned', no('flag:again')), do: [...say('again.warn.1'), ...himSide('again.warn.2'), ...say('again.warn.3'), { set: 'again' }] },
            { if: both('flag:chance', no('flag:again')), do: [{ sfx: 'ring' }, ...say('again.chance.1'), ...caller('un.2'), ...say('again.chance.2'), ...himSide('un.5'), { set: 'again' }] },
            { do: say('phone.h2') },
          ],
        },
        { id: 'phonebook', name: 'hs.phonebook', at: [81.5, 54, 11.5, 5], rules: look('phonebook.look') },
        {
          id: 'trash',
          name: 'hs.trash',
          at: [86, 71, 11.5, 22.5],
          rules: [
            { if: no('solved:photo'), do: [...say('trash.find'), { puzzle: 'photo' }] },
            { if: hour2, do: [{ cg: 'her-2.webp' }, ...say('trash.h2')] },
            { do: [{ cg: 'her-1.webp' }, ...say('trash.h1')] },
          ],
        },
        {
          id: 'him1',
          name: 'hs.him',
          at: [33, 36, 34, 61],
          art: 'him-sit-1.webp',
          show: hour1,
          rules: [
            { if: both('item:card', no('flag:carded')), do: [...say('card.1'), ...him('card.2'), ...say('card.3'), { set: 'carded' }] },
            { if: both('flag:walked', no('flag:called')), do: sitDown },
            { do: [...him('him.open'), menu1] },
          ],
        },
        {
          id: 'him2',
          name: 'hs.him',
          at: [33, 36, 34, 61],
          art: 'him-sit-2.webp',
          show: both(hour2, no('flag:call')),
          rules: [
            { if: both('flag:hello', no('flag:greeted')), do: [...say('greet.1'), ...him('greet.hello'), ...say('greet.hello.1'), { set: 'greeted' }] },
            { if: both('flag:thanks', no('flag:greeted')), do: [...say('greet.1'), ...him('greet.thanks'), ...say('greet.thanks.1'), { set: 'greeted' }] },
            { if: no('flag:greeted'), do: [...say('greet.1', 'greet.none.1'), { set: 'greeted' }] },
            { if: no('flag:tested'), do: [...say('test.1'), ladderTest, { set: 'tested' }] },
            { do: [...him('him.open'), menu2] },
          ],
        },
        follow('break', [9.5, 22, 24, 76], 'late-break.webp'),
        // He stands in front of the lockers now; what shows past him still opens.
        { id: 'lockerlate', name: 'hs.locker', at: [28, 26, 6, 52], show: 'flag:call', rules: locker },
        { id: 'cups', name: 'hs.cups', at: [40, 59, 21, 5.5], rules: look('cups.h1', 'cups.h2') },
      ],
    },
    {
      id: 'hall',
      name: 'scene.hall',
      art: ['hall-1.webp', 'hall-2.webp'],
      music: ['a-hall-1.ogg', 'a-hall-2.ogg'],
      exits: [
        { to: 'break', side: 'left' },
        { to: 'switch', side: 'right' },
      ],
      hotspots: [
        {
          id: 'door',
          name: 'hs.door',
          at: [42, 27, 16, 52],
          show: no('flag:call'),
          rules: [
            { if: hour1, do: say('door.h1') },
            // Nothing happens out here until the booth: say where he has not been.
            { if: 'solved:booth', do: say('door.h2', 'door.script') },
            { if: 'item:key', do: say('door.h2', 'door.booth') },
            { do: say('door.h2') },
          ],
        },
        {
          id: 'doorlate',
          name: 'hs.door',
          at: [42, 27, 16, 52],
          art: 'door-late.webp', // his shape behind the glass
          show: 'flag:call',
          rules: [
            { if: both(no('flag:knocked'), 'item:key'), do: [...firstKnock, ...standBetween] },
            { if: no('flag:knocked'), do: [...firstKnock, ...say('knock.nokey')] },
            { if: 'item:key', do: [...nextKnock, ...standBetween] },
            { do: [...nextKnock, ...say('knock.nokey')] },
          ],
        },
        { id: 'lot', name: 'hs.lot', at: [59.5, 27.5, 16.5, 36], rules: look('lot.h1', 'lot.h2') },
        { id: 'poster', name: 'hs.poster', at: [22, 30, 12.5, 24.5], rules: look('poster.look') },
        {
          id: 'rack',
          name: 'hs.rack',
          at: [80, 37, 18, 23],
          rules: [
            { if: no('item:card'), do: [...say('rack.1'), { give: 'card' }, ...say('rack.2', 'rack.3'), { set: 'walked' }] },
            { if: hour2, do: say('rack.h2') },
            { do: say('rack.h1') },
          ],
        },
        {
          id: 'letters',
          name: 'hs.letters',
          at: [4, 55.5, 12, 8],
          rules: [{ if: hour2, do: say('letters.h2', 'letters.2', 'letters.3') }, { do: [...say('letters.1', 'letters.2', 'letters.3'), { set: 'walked' }] }],
        },
        { id: 'cphone', name: 'hs.cphone', at: [16.3, 55, 8, 6.5], rules: look('cphone.h1', 'cphone.h2') },
        follow('hall', [67, 33, 20, 60], 'late-hall.webp', 'flag:knocked'),
      ],
    },
    {
      id: 'switch',
      name: 'scene.switch',
      art: ['switch-1.webp', 'switch-2.webp'],
      music: ['a-switch-1.ogg', 'a-switch-2.ogg'],
      exits: [
        { to: 'hall', side: 'left' },
        { to: 'clock', side: 'right' },
      ],
      hotspots: [
        {
          id: 'racks',
          name: 'hs.racks',
          at: [7.5, 6, 37, 88],
          rules: [{ if: 'flag:call', do: [...say('racks.late.1'), ...himSide('racks.late.2'), ...say('racks.late.3')] }, { if: hour2, do: say('racks.h2') }, { do: [...say('racks.h1'), { set: 'walked' }] }],
        },
        {
          id: 'jack',
          name: 'hs.jack',
          at: [66, 33, 14, 27],
          rules: [
            { if: no('item:handset'), do: say('jack.none') },
            { if: hour2, do: [...say('jack.1'), ...line('jack.2'), ...say('jack.h2'), ...line('jack.h2b')] },
            { do: [...say('jack.1'), ...line('jack.2'), ...say('jack.h1'), { set: 'walked' }] },
          ],
        },
        { id: 'lamps', name: 'hs.lamps', at: [81.5, 20, 15, 13], rules: look('lamps.h1', 'lamps.h2') },
        { id: 'ladder', name: 'hs.ladder', at: [44.5, 13, 15, 70], rules: look('ladder.h1', 'ladder.h2') },
        follow('switch', [52.5, 32, 18, 55], 'late-switch.webp'),
      ],
    },
    {
      id: 'clock',
      name: 'scene.clock',
      art: ['clock-1.webp', 'clock-2.webp'],
      music: ['a-clock-1.ogg', 'a-clock-2.ogg'],
      exits: [
        { to: 'switch', side: 'left' },
        { to: 'board', side: 'right' },
      ],
      hotspots: [
        {
          id: 'cabinet',
          name: 'hs.cabinet',
          at: [9.5, 20, 22, 69],
          rules: [
            { if: 'solved:calls', do: say('cabinet.after') },
            { if: both(hour2, 'solved:cabinet'), do: [...say('cabinet.h2'), { puzzle: 'calls' }] },
            { if: 'solved:cabinet', do: say('cabinet.h1') },
            { do: [{ set: 'walked' }, ...say('cabinet.locked'), { puzzle: 'cabinet' }] },
          ],
        },
        { id: 'scribble', name: 'hs.scribble', at: [35, 36.5, 12, 12.5], rules: look('scribble.look') },
        {
          id: 'bigclock',
          name: 'hs.bigclock',
          at: [41.5, 11, 18, 24],
          rules: [
            { if: hour2, do: say('bigclock.h2') },
            { if: no('flag:called'), do: say('bigclock.early') },
            {
              do: [
                ...say('bigclock.ask'),
                {
                  choice: [
                    { text: 'bigclock.stay', then: [...turnBack, { sleep: true }] },
                    { text: 'bigclock.go', then: say('bigclock.left') },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'testphone',
          name: 'hs.testphone',
          at: [74, 35, 11, 21],
          rules: [{ if: hour2, do: [...say('testphone.h2a'), ...line('testphone.h2b'), ...say('testphone.h2c')] }, { do: say('testphone.h1') }],
        },
        follow('clock', [41.5, 28, 19, 68], 'late-clock.webp'),
      ],
    },
    {
      id: 'board',
      name: 'scene.board',
      art: ['board-1.webp', 'board-2.webp'],
      music: ['a-board-1.ogg', 'a-board-2.ogg'],
      exits: [{ to: 'clock', side: 'left' }],
      hotspots: [
        { id: 'panel', name: 'hs.panel', at: [9.5, 48, 47.5, 20], rules: look('panel.h1', 'panel.h2') },
        {
          id: 'log',
          name: 'hs.log',
          at: [3.5, 66.5, 14, 7.5],
          rules: [{ if: no('item:log'), do: [...say('log.1'), { give: 'log' }, ...say('log.2', 'log.3', 'log.4'), { set: 'walked' }] }, { do: say('log.after') }],
        },
        { id: 'headsets', name: 'hs.headsets', at: [21, 36, 35.5, 12], rules: look('headsets.look') },
        { id: 'sign', name: 'hs.sign', at: [58.5, 35.5, 10.5, 18], rules: look('sign.look') },
        {
          id: 'boothdoor',
          name: 'hs.boothdoor',
          at: [73, 27, 20, 50],
          rules: [
            { if: 'solved:booth', do: [{ go: 'booth' }] },
            { if: hour2, do: [...say('boothdoor.h2'), { puzzle: 'booth' }] },
            { do: say('boothdoor.h1') },
          ],
        },
        follow('board', [41, 34, 18, 54], 'late-board.webp'),
      ],
    },
    {
      id: 'booth',
      name: 'scene.booth',
      art: 'booth-2.webp', // only ever seen in the second hour
      music: 'a-booth-2.ogg',
      bed: 0, // the padding keeps the relays out
      exits: [{ to: 'board', side: 'left' }],
      hotspots: [
        {
          id: 'script',
          name: 'hs.script',
          at: [38.5, 58, 12, 8],
          rules: [{ if: 'flag:call', do: say('script.after') }, { if: 'item:calls', do: boothCall('script.4b') }, { do: boothCall('script.4') }],
        },
        {
          id: 'drawer',
          name: 'hs.drawer',
          at: [40, 67, 19, 6.5],
          rules: [{ if: 'solved:drawer', do: say('drawer.after') }, { do: [...say('drawer.look'), { puzzle: 'drawer' }] }],
        },
        { id: 'mic', name: 'hs.mic', at: [50, 45, 7, 18.5], rules: look('mic.look') },
        { id: 'boothphone', name: 'hs.phone', at: [8.5, 19, 13, 47], rules: look('boothphone.look') },
        { id: 'chair', name: 'hs.chair', at: [45, 73.5, 25, 26], rules: look('chair.look') },
        follow('booth', [72, 15, 23, 85], 'late-booth.webp'),
      ],
    },
  ],

  puzzles: [
    {
      id: 'cabinet',
      name: 'pz.cabinet',
      prompt: 'pz.cabinet.p',
      kind: 'code',
      answer: '0143',
      solved: [{ sfx: 'lock' }, ...say('cabinet.open')],
    },
    {
      id: 'photo',
      name: 'pz.photo',
      prompt: 'pz.photo.p',
      kind: 'pieces',
      art: 'photo-1.webp',
      cols: 3,
      rows: 2,
      solved: [{ cg: 'photo-1.webp' }, ...say('photo.1'), { give: 'photo' }, ...say('photo.2')],
    },
    {
      id: 'calls',
      name: 'pz.calls',
      prompt: 'pz.calls.p',
      kind: 'order',
      cards: ['card.c1', 'card.c2', 'card.c3', 'card.c4'],
      solved: [...say('calls.1', 'calls.2'), ...line('calls.3'), ...say('calls.4', 'calls.5', 'calls.6'), { give: 'calls' }],
    },
    {
      id: 'booth',
      name: 'pz.booth',
      prompt: 'pz.booth.p',
      kind: 'code',
      answer: '2247',
      solved: [{ sfx: 'lock' }, { go: 'booth' }, ...say('booth.1')],
    },
    {
      id: 'drawer',
      name: 'pz.drawer',
      prompt: 'pz.drawer.p',
      kind: 'code',
      answer: '0151',
      solved: [{ sfx: 'lock' }, ...say('drawer.1'), { give: 'reel' }, ...say('drawer.2')],
    },
  ],

  deadlines: [],

  endings: {
    good: { title: 'end.good.t', lines: ['end.good.1', 'end.good.2', 'end.good.3', 'end.good.4', 'end.good.5'] },
    normal: { title: 'end.normal.t', lines: ['end.normal.1', 'end.normal.2', 'end.normal.3', 'end.normal.4'] },
    bad: { title: 'end.bad.t', lines: ['end.bad.1', 'end.bad.2', 'end.bad.3', 'end.bad.4'] },
    gameover: { title: 'end.over.t', lines: ['end.over.1', 'end.over.2', 'end.over.3'] },
  },

  text,
};

export default game;
