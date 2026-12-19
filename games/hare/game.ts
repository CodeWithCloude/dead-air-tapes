// Tape 07: The Hare and the Tortoise. Pure data; see systems/new-game.md for the format and CLAUDE.md for the brief.
// Four parts, one engine night each, no clock: the race, the loop back to the oak (three times), the ring of
// spectators (a clap-along of timed choices), and the slow run beside the tortoise. The world goes from a
// 1930s-style cartoon, to the same cartoon faded and trembling, to photographs.
// Key items are the hare's own things, each one easy to lose; every puzzle has a rougher way past it.
import type { Cond, Game, Hotspot, Option, Pick, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const by = (who: string) => (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: `who.${who}` }));
const hare = by('hare');
const owl = by('owl');
const frog = by('frog');
const boar = by('boar');
const squirrel = by('squirrel');
const no = (cond: Cond): Cond => ({ not: cond });
const both = (...all: Cond[]): Cond => ({ all });
const night = (n: number): Cond => `night:${n}`;
const cg = (name: string): Step => ({ cg: `${name}.webp` });
const bare: Step = { cg: null };
const look = (id: string): Rule[] => [{ do: say(id) }];
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond, art?: Pick): Hotspot => ({ id, name: `hs.${id}`, at, rules, show, art });
const opt = (text: string, then: Step[], cond?: Cond): Option => ({ text, then, if: cond });
const timed = (within: number, choice: Option[], late: Step[]): Step => ({ choice, within, late });

// Where the hare is in the loop of part 2: left the oak once, back the second time, back the third time.
const LEFT: Cond = 'flag:left';
const LOOP2: Cond = 'flag:loop2';
const LOOP3: Cond = 'flag:loop3';
const SUNG: Cond = 'flag:sung';

// ---- the two ways to lose -------------------------------------------------------------
/** Running on ahead of the tortoise: the oak again, someone asleep under it, and the bright tune from the start. */
const ahead: Step[] = [...say('ahead.1'), cg('cg-sleep'), { sfx: 'chime' }, ...say('ahead.2', 'ahead.3'), { end: 'gameover' }];
/** Hands stopping in the middle of the song. */
const stopped: Step[] = [{ sfx: 'sting' }, cg('over-clap'), ...say('stop.1', 'stop.2'), { end: 'gameover' }];

// ---- part 1 ------------------------------------------------------------------------------
const race: Step[] = [{ cg: 'cg-flag.webp', drawn: true }, ...owl('owl.go'), ...say('race.1', 'race.2'), bare, { go: 'stream' }, ...say('stream.in')];
const toOak: Step[] = [{ go: 'oak' }, ...say('oak.in')];
const nap: Step[] = [
  ...say('nap.1'), ...hare('nap.hare'), ...say('nap.2'),
  { cg: 'cg-sleep.webp', clear: true }, ...say('nap.3'),
  cg('cg-come'), ...say('come.1', 'come.2', 'come.3'),
  { sleep: true },
];

// ---- part 2 ------------------------------------------------------------------------------
const loop2: Step[] = [{ set: 'loop2' }, { go: 'oak' }, ...say('loop2.1', 'loop2.2')];
const intoBush: Step[] = [{ go: 'bush' }, ...say('bush.in')];
const loop3: Step[] = [{ set: 'loop3' }, { go: 'oak' }, cg('cg-oak3'), ...say('loop3.1', 'loop3.2'), bare, ...hare('loop3.hare'), ...say('loop3.3')];

// ---- part 3: the ring ----------------------------------------------------------------------
/** One clap. Too late is a miss, and the third miss stops the hands for him; lowering them is the same. */
const miss: Step[] = [
  {
    when: 'flag:miss2',
    then: stopped,
    else: [{ when: 'flag:miss1', then: [{ set: 'miss2' }, ...say('miss.2')], else: [{ set: 'miss1' }, ...say('miss.1')] }],
  },
];
const beat = (n: number, picture?: string): Step[] => [
  ...(picture ? [cg(picture)] : []),
  ...say(`clap.${n}`),
  timed(3, [opt('opt.clap', [{ sfx: 'knock' }]), opt('opt.lower', stopped)], miss),
];
const clapping: Step[] = [
  ...say('clap.in'),
  ...beat(1, 'cg-clap1'), ...beat(2), ...beat(3, 'cg-clap2'), ...beat(4), ...beat(5, 'cg-clap3'), ...beat(6),
  ...say('clap.end'), { sfx: 'sting' }, cg('cg-turn'), ...say('turn.1', 'turn.2'), bare, { set: 'sung' }, ...say('turn.3'),
];
const songChoice: Step = { choice: [opt('opt.sing', [{ puzzle: 'song' }]), opt('opt.hum', [...say('hum.1'), ...clapping])] };
const ritual: Step[] = [
  ...say('rit.1'), { cg: 'cg-hand.webp', drawn: true }, ...owl('rit.owl'), ...say('rit.2', 'rit.3'), bare,
  { set: 'inring' }, ...say('rit.4'), songChoice,
];
const ask: Step[] = [...say('ask.1', 'ask.2'), ...hare('ask.hare1', 'ask.hare2'), cg('cg-ask'), ...say('ask.3', 'ask.4'), { sleep: true }];

// ---- part 4 ------------------------------------------------------------------------------
const goOn = (slow: Step[]): Step => ({ choice: [opt('opt.slow', slow), opt('opt.ahead', ahead)] });
const crossing: Step = {
  choice: [opt('opt.planks', [{ puzzle: 'planks' }]), opt('opt.wade', [...say('wade.1', 'wade.2'), { go: 'finish' }, ...say('fin.in')]), opt('opt.ahead', ahead)],
};
const last: Step[] = [
  ...say('fin.1'),
  { choice: [opt('opt.wait', [...say('fin.2'), cg('cg-shell'), ...say('fin.3', 'fin.4', 'fin.5'), { end: true }]), opt('opt.first', ahead)] },
];

const wake: Step[][] = [
  [{ go: 'oak' }, { mark: true }, ...say('w2.1'), ...hare('w2.hare'), ...say('w2.2'), cg('cg-tracks'), ...say('w2.3'), bare],
  [{ go: 'ring' }, { mark: true }, cg('cg-ring'), ...say('w3.1', 'w3.2'), cg('cg-center'), ...say('w3.3'), bare, ...say('w3.4')],
  [{ go: 'hill' }, { mark: true }, cg('cg-run'), ...say('w4.1', 'w4.2'), bare, { when: 'item:carrot', then: say('w4.root') }, ...say('w4.3')],
];

// ---- pictures and music that follow the loop ----------------------------------------------
const oakArt: Pick = [
  { if: night(1), file: 'oak-1.webp' },
  { if: LOOP3, file: 'oak-2c.webp' },
  { if: LOOP2, file: 'oak-2b.webp' },
  { if: 'item:hat', file: 'oak-2a-nohat.webp' },
  { file: 'oak-2a.webp' },
];
const worn: Pick = [{ if: night(1), file: 'm-bright.ogg' }, { if: LOOP3, file: 'm-worn3.ogg' }, { if: LOOP2, file: 'm-worn2.ogg' }, { if: night(2), file: 'm-worn1.ogg' }, { file: 'm-wind.ogg' }];

const game: Game = {
  id: 'hare',
  rev: 1,
  tapeNo: 7,
  minutes: 35,
  difficulty: 'normal',
  timed: true,
  cuts: true,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  cover: 'cover.webp',
  start: 'start',
  intro: [{ mark: true }, cg('cg-sing'), ...say('in.1'), { say: 'in.song', who: 'who.choir' }, ...say('in.2'), bare, ...say('in.3')],
  nights: { count: 4, forced: [], wake, labels: ['part.1', 'part.2', 'part.3', 'part.4'] },
  theme: { box: 'rgba(28, 22, 14, 0.9)', edge: '#b9a57a', plate: '#efe4c6', ink: '#2a1f10', text: '#f3ead4' },
  cast: {
    'who.hare': ['hare-1.webp', 'hare-2.webp', 'hare-2.webp', 'hare-3.webp'],
    'who.owl': ['owl-1.webp', 'owl-1.webp', 'owl-2.webp', 'owl-2.webp'],
    'who.frog': 'frog-1.webp',
    'who.boar': 'boar-1.webp',
    'who.squirrel': 'squirrel-1.webp',
  },
  audio: {
    bed: [],
    music: 0.5,
    sfx: { knock: ['clap.ogg', 0.8], sting: ['sting.ogg', 0.95], chime: ['bright-hit.ogg', 0.7] },
    voice: { 'who.choir|in.song': ['song', 0.9] },
  },

  items: [
    {
      id: 'carrot',
      name: 'item.carrot',
      desc: ['item.carrot.d', 'item.carrot.d', 'item.carrot.d', 'item.carrot.d4'],
      key: true,
      icon: 'M6 18l9-9 M15 9l3-3c1 1 1 3 0 4l-3 3 M15 9c-1-1-1-3 0-4l3-1',
    },
    { id: 'hat', name: 'item.hat', desc: 'item.hat.d', key: true, icon: 'M3 15h18 M7 15c0-4 2-6 5-6s5 2 5 6 M7 13h10' },
    { id: 'watch', name: 'item.watch', desc: 'item.watch.d', key: true, icon: 'M12 6a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M12 13V9 M12 13l-3 2 M11 3h2 M12 3v3' },
    { id: 'scarf', name: 'item.scarf', desc: 'item.scarf.d', key: true, icon: 'M4 7c5 3 11 3 16 0 M8 9l-2 10 3-2 1 3 2-10' },
    { id: 'glove', name: 'item.glove', desc: 'item.glove.d', key: true, icon: 'M7 21v-8l-2-3 2-1 2 2V5h2v6V4h2v7V5h2v8l2-2 1 1-3 6v3z' },
  ],

  scenes: [
    {
      id: 'start',
      name: 'scene.start',
      art: 'start-1.webp',
      music: 'm-bright.ogg',
      exits: [],
      hotspots: [
        spot('owl', [58, 44, 17.4, 34], [{ do: [...owl('owl.1'), { choice: [opt('opt.ready', race), opt('opt.notyet', owl('owl.wait'))] }] }], undefined, 'owl-1.webp'),
        spot('frog', [4, 50, 17, 30], [{ do: [...frog('frog.1'), ...hare('frog.hare')] }], undefined, 'frog-1.webp'),
        spot('boar', [21, 38, 19.5, 40], [{ do: [cg('cg-banner'), ...boar('boar.1'), ...say('banner.look'), bare] }], undefined, 'boar-1.webp'),
        spot('tortoise', [40, 66, 17, 18], [{ if: 'flag:bragged', do: say('tor.again') }, { do: [...hare('tor.brag'), ...say('tor.none'), { set: 'bragged' }] }], undefined, 'tortoise-1.webp'),
        spot('map', [79, 45, 18, 32], [{ do: [cg('map'), ...say('map.look'), bare] }]),
        spot('line', [4, 85, 92, 7], look('line.look')),
        spot('tent', [58, 14, 22, 28], look('tent.look')),
      ],
    },
    {
      id: 'stream',
      name: 'scene.stream',
      art: [
        { if: night(1), file: 'stream-1.webp' },
        { if: night(4), file: 'stream-4.webp' },
        { if: 'item:watch', file: 'stream-2-nowatch.webp' },
        { file: 'stream-2.webp' },
      ],
      music: worn,
      exits: [],
      hotspots: [
        // part 1: a squirrel with a carrot, and stones that are not all stones
        spot('squirrel', [24, 16, 17, 24], [
          { if: 'flag:met', do: say('sq.after') },
          { do: [...squirrel('sq.1'), ...hare('sq.hare'), { choice: [opt('opt.keep', [...say('sq.keep'), { give: 'carrot' }, { set: 'met' }]), opt('opt.eat', [...say('sq.eat'), { set: 'met' }])] }] },
        ], night(1), 'squirrel-1.webp'),
        spot('stones', [30, 50, 38, 45], [
          { if: night(1), do: [...say('stones.look'), { choice: [opt('opt.hop', [{ puzzle: 'stones' }]), opt('opt.leap', [...say('leap.1'), ...frog('leap.frog'), ...say('leap.2'), ...toOak])] }] },
          { if: night(2), do: say('stones.2') },
          { do: say('stones.4') },
        ], no(night(4))),
        spot('leaves', [68, 74, 30, 22], [{ if: night(1), do: say('leaves.1') }, { do: say('leaves.2') }], no(night(4))),
        // part 2, the first time round
        spot('watch', [50, 71, 11, 12], [{ do: [cg('cg-watch'), ...say('watch.1', 'watch.2'), { give: 'watch' }, bare] }], both(night(2), no('item:watch'))),
        spot('sign', [12, 62, 16, 22], [
          { do: [...say('sign.look'), { choice: [opt('opt.map', [{ puzzle: 'signs' }]), opt('opt.sign', [...say('sign.follow'), ...loop2])] }] },
        ], night(2)),
        // part 4: still water, a rotten bridge
        spot('water', [0, 52, 38, 30], [{ do: [cg('cg-reflect'), ...say('refl.1', 'refl.2'), bare, ...say('refl.3')] }], night(4)),
        spot('bridge', [18, 30, 50, 26], [{ do: [...say('bridge.look'), crossing] }], night(4)),
        spot('tortoise4', [55, 53, 25, 20], look('s4.tortoise'), night(4)),
      ],
    },
    {
      id: 'oak',
      name: 'scene.oak',
      art: oakArt,
      music: worn,
      exits: [],
      hotspots: [
        // part 1
        spot('view', [60, 40, 38, 36], look('oak1.view'), night(1)),
        spot('shade', [10, 70, 48, 24], [{ do: nap }], night(1)),
        spot('tree', [16, 6, 44, 62], [
          { if: night(1), do: say('oak1.tree') },
          { if: LOOP3, do: say('oak3.tree') },
          { if: LOOP2, do: say('oak2.tree') },
          { do: say('oak.tree') },
        ]),
        // part 2, waking up
        spot('hat', [53, 76, 13, 12], [{ do: [...say('hat.1'), { give: 'hat' }] }], both(night(2), no(LEFT), no('item:hat'))),
        spot('branch', [6, 40, 16, 20], look('branch.empty'), both(night(2), no(LOOP2))),
        spot('tracks', [62, 86, 26, 14], [{ do: [...say('tracks.1'), { set: 'left' }, { go: 'stream' }, ...say('loop1.1', 'loop1.2')] }], both(night(2), no(LOOP2))),
        // the second time round
        spot('ribbons', [10, 8, 52, 34], look('ribbons.2'), both(LOOP2, no(LOOP3))),
        spot('brim', [52, 76, 14, 12], [{ if: 'item:hat', do: say('brim.mine') }, { do: say('brim.none') }], both(LOOP2, no(LOOP3))),
        spot('off', [0, 70, 32, 30], [
          { do: [...say('off.look'), { choice: [opt('opt.trace', [{ puzzle: 'tracks' }]), opt('opt.push', [...say('push.1'), ...intoBush])] }] },
        ], both(LOOP2, no(LOOP3))),
        // the third time round
        spot('shadow', [30, 70, 50, 26], look('shadow.3'), LOOP3),
        spot('song', [70, 22, 28, 40], [{ do: [...say('song.1'), ...hare('song.hare'), ...say('song.2'), { sleep: true }] }], LOOP3),
      ],
    },
    {
      id: 'bush',
      name: 'scene.bush',
      art: [{ if: 'item:scarf', file: 'bush-2-noscarf.webp' }, { file: 'bush-2.webp' }],
      music: 'm-worn2.ogg',
      exits: [],
      hotspots: [
        spot('scarf', [70, 42, 10, 28], [{ do: [...say('scarf.1', 'scarf.2'), { give: 'scarf' }] }], no('item:scarf')),
        spot('faces', [0, 20, 32, 50], look('faces.look')),
        spot('path', [36, 55, 30, 45], [{ do: [...say('bush.out'), ...loop3] }]),
      ],
    },
    {
      id: 'ring',
      name: 'scene.ring',
      art: [{ if: both(SUNG, 'item:glove'), file: 'ring-3-noglove.webp' }, { if: SUNG, file: 'ring-3.webp' }, { file: 'ring-2.webp' }],
      // The ring sings the old song slowly, with words, in the reader's language, until the tortoise turns.
      music: [{ if: SUNG, file: 'm-wind.ogg' }, { file: 'm-ritual-{lang}.ogg' }],
      exits: [],
      hotspots: [
        spot('gap', [30, 76, 30, 22], [{ if: 'flag:inring', do: [...say('rit.again'), songChoice] }, { do: ritual }], no(SUNG)),
        spot('centre', [40, 56, 20, 22], [{ if: SUNG, do: ask }, { do: say('ring.tortoise') }]),
        spot('glove', [53, 82, 12, 12], [{ do: [...say('glove.1', 'glove.2'), { give: 'glove' }] }], both(SUNG, no('item:glove'))),
        spot('circle', [4, 30, 30, 46], [{ if: SUNG, do: say('ring.circle3') }, { do: say('ring.circle') }]),
        spot('back', [62, 2, 38, 26], [{ if: SUNG, do: say('ring.back3') }, { do: say('ring.back') }]),
      ],
    },
    {
      id: 'hill',
      name: 'scene.hill',
      art: 'hill-4.webp',
      music: 'm-wind.ogg',
      exits: [],
      hotspots: [
        spot('tortoise', [50, 52, 36, 34], look('hill.tortoise')),
        spot('oak4', [30, 0, 44, 20], look('hill.oak')),
        spot('grass', [70, 12, 30, 36], look('hill.grass')),
        spot('path', [8, 40, 34, 52], [{ do: [...say('hill.path'), goOn([...say('hill.go'), { go: 'stream' }, ...say('s4.in')])] }]),
      ],
    },
    {
      id: 'finish',
      name: 'scene.finish',
      art: 'finish-4.webp',
      music: 'm-wind.ogg',
      exits: [],
      hotspots: [
        spot('banner', [24, 12, 50, 36], look('fin.banner')),
        spot('tortoise', [62, 67, 26, 22], look('fin.tortoise')),
        spot('line', [4, 62, 56, 18], [{ do: last }]),
      ],
    },
  ],

  puzzles: [
    {
      id: 'stones',
      kind: 'code',
      name: 'stones.name',
      prompt: 'stones.prompt',
      art: 'stones.webp',
      answer: '12457',
      near: { '12345': 'stones.near.frog', '12456': 'stones.near.six' },
      solved: [...say('stones.done'), ...toOak],
    },
    {
      id: 'signs',
      kind: 'order',
      name: 'signs.name',
      prompt: 'signs.prompt',
      art: 'map.webp',
      cards: ['signs.c1', 'signs.c2', 'signs.c3', 'signs.c4', 'signs.c5'],
      solved: [...say('signs.done', 'signs.bridge'), ...loop2],
    },
    { id: 'tracks', kind: 'pieces', name: 'tracks.name', prompt: 'tracks.prompt', art: 'cg-tracks.webp', cols: 3, rows: 3, solved: [...say('tracks.done'), ...intoBush] },
    {
      id: 'song',
      kind: 'order',
      name: 'song.name',
      prompt: 'song.prompt',
      art: 'cg-banner.webp',
      cards: ['song.c1', 'song.c2', 'song.c3', 'song.c4'],
      solved: [...say('song.done'), ...clapping],
    },
    {
      id: 'planks',
      kind: 'code',
      name: 'planks.name',
      prompt: 'planks.prompt',
      art: 'planks.webp',
      answer: '135',
      near: { '123': 'planks.near.rot', '246': 'planks.near.rot' },
      solved: [...say('planks.done', 'planks.over'), { go: 'finish' }, ...say('fin.in')],
    },
  ],
  deadlines: [],
  endings: {
    good: { title: 'end.good', lines: ['end.good.1', 'end.good.2', 'end.good.3'], art: 'end-good.webp' },
    normal: { title: 'end.normal', lines: ['end.normal.1', 'end.normal.2'], art: 'end-normal.webp' },
    bad: { title: 'end.bad', lines: ['end.bad.1', 'end.bad.2'], art: 'end-bad.webp' },
    gameover: { title: 'end.over', lines: ['end.over.1'] },
  },
  text,
};

export default game;
