// Tape 06: Ajumma. Pure data; see systems/new-game.md for the format and CLAUDE.md for the brief.
// Five nights without a clock, one bag a night. Each night: the room (one trace to put away), the corridor
// (something that is not there, timed; then the real woman and her one question), an obstacle on the way
// down, the lot. The questions are `talk` puzzles: one try, counted by a `solve` step, never shown as right or wrong.
import type { Cond, Ending, Game, Hotspot, Option, Pick, ReportPart, Rule, Step } from '../../src/engine/types';
import { text } from './text';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const aunt = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.aunt' }));
const cop = (...ids: string[]): Step[] => ids.map((id) => ({ say: id, who: 'who.cop' }));
const both = (...all: Cond[]): Cond => ({ all });
const no = (cond: Cond): Cond => ({ not: cond });
const NIGHTS = [1, 2, 3, 4, 5];
const night = (n: number): Cond => `night:${n}`;
const from = (n: number): Cond => ({ any: NIGHTS.filter((d) => d >= n).map(night) });
const look = (id: string): Rule[] => [{ do: say(id) }];
const cg = (name: string): Step => ({ cg: `${name}.webp` });
const bare: Step = { cg: null };
const spot = (id: string, at: Hotspot['at'], rules: Rule[], show?: Cond): Hotspot => ({ id, name: `hs.${id}`, at, rules, show });
const opt = (text: string, then: Step[], cond?: Cond): Option => ({ text, then, if: cond });
/** A timed choice: when the bar is empty, `late` plays (he stood there staring). */
const timed = (within: number, choice: Option[], late: Step[]): Step => ({ choice, within, late });

const NEW: Cond = 'flag:new'; // he said he had just moved in and lives alone
const OLD: Cond = 'flag:old'; // he said he has been here a while, with his girlfriend
const BAG: Cond = 'flag:bag'; // tonight's bag is in his hand

// ---- game over, both kinds ---------------------------------------------------------
/** The one from his head, close up: the same still with its eyes rolling, for as long as it is on screen. */
const rolling = (name: string, every: number): Step => ({ cg: `${name}.webp`, frames: [`${name}-l.webp`, `${name}.webp`, `${name}-r.webp`], every, loop: true });
const lostMind: Step[] = [rolling('over-mind', 520), ...say('mind.1', 'mind.2'), { end: 'gameover', over: 'mind' }];
const seenByCop: Step[] = [cg('over-cop'), ...say('seen.cop.1', 'seen.cop.2'), { end: 'gameover', over: 'cop' }];
const seenByAunt: Step[] = [cg('over-aunt'), ...say('seen.aunt.1', 'seen.aunt.2'), { end: 'gameover', over: 'aunt' }];

/** Something that is not there. Looking away is right; walking up to it ends the tape. `again` gives one more, shorter chance after staring. */
const vision = (away: [string, string], near: string, again?: string): Step => {
  const right = opt(away[0], [bare, ...say(away[1])]);
  const wrong = opt(near, lostMind);
  return again
    ? timed(7, [right, opt('opt.look', [...say(again), timed(4, [right, wrong], lostMind)])], [...say(again), timed(4, [right, wrong], lostMind)])
    : timed(6, [right, wrong], lostMind);
};

// ---- her five questions: one try each, nothing on screen says which answer passed ----
const pass = (id: string, cond?: Cond): Step => (cond ? { when: cond, then: [{ solve: id }] } : { solve: id });
const q1: Step = {
  choice: [
    opt('q1.new', [...say('q1.new.r'), { set: 'new' }, pass('q1')]),
    opt('q1.old', [...say('q1.old.r'), { set: 'old' }, pass('q1')]),
    opt('q1.nod', say('q1.nod.r')),
  ],
};
const q2: Step = {
  choice: [
    // Alone only stands for the man who is new, and only with her slippers out of sight (or explained).
    opt('q2.alone', [...say('q2.alone.r'), { when: no(OLD), then: [{ set: 'new' }, pass('q2', 'item:slippers')] }]),
    opt('q2.alone2', [...say('q2.alone2.r'), { when: no(OLD), then: [{ set: 'new' }, pass('q2')] }], no('item:slippers')),
    opt('q2.with', [...say('q2.with.r'), { when: no(NEW), then: [{ set: 'old' }, pass('q2')] }]),
    opt('q2.pass', say('q2.pass.r')),
  ],
};
const q3: Step = { choice: [opt('q3.fell', [...say('q3.fell.r'), pass('q3')]), opt('q3.out', [...say('q3.out.r'), pass('q3', NEW)]), opt('q3.none', say('q3.none.r'))] };
// She watched him from her window: only the truth about the hill agrees with what she saw.
const q4: Step = { choice: [opt('q4.hill', [...say('q4.hill.r'), pass('q4')]), opt('q4.work', say('q4.work.r')), opt('q4.bin', say('q4.bin.r'))] };
const q5: Step = { choice: [opt('q5.wash', [...say('q5.wash.r'), pass('q5', no(NEW))]), opt('q5.which', [...say('q5.which.r'), pass('q5', NEW)]), opt('q5.mute', say('q5.mute.r'))] };

// ---- leaving the room, night by night ----------------------------------------------
const corridorAt: Step = { when: 'item:slippers', then: [cg('corridor')], else: [cg('corridor-s')] };
const out: Record<number, Step[]> = {
  1: [{ go: 'corridor' }, ...say('c1.1'), cg('cg-shadow'), ...say('c1.2'), vision(['opt.walk', 'c1.walk'], 'opt.go', 'c1.again'), { sfx: 'door' }, cg('cg-ask1'), ...say('c1.3'), ...aunt('q1'), q1, bare, ...say('c1.after')],
  2: [{ go: 'corridor' }, ...say('c2.1')],
  3: [{ go: 'corridor' }, ...say('c3.1')],
  4: [{ go: 'corridor' }, ...say('c4.1'), cg('cg-windows'), ...say('c4.2'), vision(['opt.walk', 'c4.walk'], 'opt.wave', 'c4.again')],
};
/** Night 3 opens at the peephole, before any bag: the knock, the eye, then the real woman in her nightclothes. */
const peephole: Step[] = [
  rolling('cg-peep', 900), ...say('p3.1'), vision(['opt.away', 'p3.away'], 'opt.stare'),
  cg('cg-kimchi'), ...say('p3.2'), { sfx: 'door' }, cg('cg-ask3'), ...say('p3.3'), ...aunt('q3.0'), ...say('p3.4'), ...aunt('q3.1', 'q3.2'), q3,
  bare, ...say('p3.5'), { set: 'peeped' },
];
/** Night 5: she is sitting in the room when he comes in from the balcony; then the corridor is only a corridor. */
const lastNight: Step[] = [
  { go: 'room' }, cg('cg-room-aunt'), ...say('r5.1'),
  timed(6, [opt('opt.leave', []), opt('opt.around', lostMind)], lostMind),
  bare, { go: 'corridor' }, ...say('r5.leave'), { sfx: 'door' }, cg('cg-ask5'), ...say('c5.1'), ...aunt('q5'), q5, bare, ...say('c5.2'),
];

// ---- the stairs, night by night ------------------------------------------------------
const down: Record<number, Step[]> = {
  1: [...say('s1.down'), { go: 'front' }],
  2: [
    cg('cg-landing'), ...say('s2.1'), vision(['opt.away', 's2.away'], 'opt.down', 's2.again'),
    cg('cg-ask2'), ...say('s2.2'), ...aunt('q2.1'), { when: no('item:slippers'), then: aunt('q2.shoes') }, ...aunt('q2.2'), q2,
    bare, ...say('s2.3'), { go: 'front' },
  ],
  3: [...say('s3.down'), { go: 'front' }],
  4: [
    cg('cg-stairs4'), ...say('s4.1'), ...aunt('q4.1', 'q4.2'), q4,
    cg('cg-beam'), ...say('s4.2', 's4.3'), timed(5, [opt('opt.hide', say('s4.hide')), opt('opt.freeze', seenByCop)], seenByCop),
    bare, { go: 'front' }, ...say('s4.4'),
  ],
  5: [
    ...say('s5.1', 's5.2'),
    timed(5, [opt('opt.stop', [cg('cg-stairs5'), ...say('s5.3'), ...aunt('s5.aunt'), ...say('s5.4'), bare]), opt('opt.hurry', seenByAunt)], seenByAunt),
    { set: 'hid' }, { puzzle: 'tie' },
  ],
};

// ---- the lot: the bag goes in, the night ends -----------------------------------------
const dump: Record<number, Step[]> = {
  1: [cg('cg-dump'), ...say('d1.1', 'd1.2'), corridorAt, ...say('d1.3')],
  2: [cg('cg-dump'), ...say('d2.1'), cg('alley'), ...say('d2.2')],
  3: [cg('cg-dump'), ...say('d3.1'), cg('building'), ...say('d3.2')],
  4: [cg('cg-dump'), ...say('d4.1'), cg('lot-exc'), ...say('d4.2')],
  5: [cg('cg-dump'), ...say('d5.1'), cg('lot-exc'), ...say('d5.2')],
};
const wake: Step[][] = [
  [{ mark: true }, ...say('w2.1'), cg('bath'), ...say('w2.2')],
  [{ mark: true }, ...say('w3.1'), { sfx: 'knock' }, ...say('w3.2')],
  [{ mark: true }, ...say('w4.1', 'w4.2')],
  [{ mark: true }, ...say('w5.1')],
];

// ---- traces: one a night, each from its night on until it is put away ------------------
/** Look at it closely, then put it away or leave it. Put away, it is gone from the room; left, it is an exhibit in the file. */
const trace = (id: string, key: string, since: number, picture: string, before: string, after: string): Rule[] => [
  { if: `item:${id}`, do: say(after) },
  { if: from(since), do: [cg(picture), ...say(`${key}.1`), { choice: [opt(`${key}.take`, [...say(`${key}.take.1`), { give: id }]), opt(`${key}.leave`, say(`${key}.leave.1`))] }] },
  { do: say(before) },
];

// ---- the file every ending but game over is -------------------------------------------
type Kind = 'good' | 'normal' | 'bad';
const TRACES = ['slippers', 'brush', 'pager', 'receipt', 'keys'];
const answered = (n: number): ReportPart[] =>
  n === 3 || n === 4
    ? [{ kind: 'p', text: `rp.q${n}.ok`, if: `solved:q${n}` }, { kind: 'p', text: `rp.q${n}.no`, if: no(`solved:q${n}`) }]
    : [{ kind: 'p', text: `rp.q${n}.new`, if: both(`solved:q${n}`, NEW) }, { kind: 'p', text: `rp.q${n}.old`, if: both(`solved:q${n}`, no(NEW)) }, { kind: 'p', text: `rp.q${n}.no`, if: no(`solved:q${n}`) }];
const file = (kind: Kind): ReportPart[] => [
  { kind: 'clip', label: `rp.clip.${kind === 'bad' ? 'dec' : 'apr'}.h`, text: `rp.clip.${kind === 'bad' ? 'dec' : 'apr'}.t`, art: 'rep-lot.webp' },
  { kind: 'head', text: 'rp.file' },
  { kind: 'photo', art: 'rep-her.webp', text: 'rp.victim.cap' },
  { kind: 'p', text: 'rp.victim.1' },
  { kind: 'p', text: 'rp.victim.2' },
  { kind: 'p', text: 'rp.victim.3' },
  { kind: 'photo', art: 'rep-id.webp', text: 'rp.suspect.cap' },
  { kind: 'head', text: 'rp.h.items' },
  ...TRACES.flatMap((id): ReportPart[] => [
    { kind: 'item', label: `rp.l.${id}`, text: `rp.i.${id}.gone`, if: `item:${id}` },
    { kind: 'item', label: `rp.l.${id}`, text: `rp.i.${id}.found`, art: `ex-${id}.webp`, if: no(`item:${id}`) },
  ]),
  { kind: 'head', text: 'rp.h.aunt' },
  { kind: 'photo', art: 'rep-aunt.webp', text: 'rp.aunt.cap' },
  { kind: 'p', text: 'rp.aunt.0' },
  { kind: 'p', text: 'rp.aunt.1' },
  ...NIGHTS.flatMap(answered),
  { kind: 'photo', art: 'rep-landlord.webp', text: kind === 'bad' ? 'rp.land.cap.bad' : 'rp.land.cap.gone' },
  { kind: 'p', text: `rp.end.${kind}` },
  { kind: 'stamp', text: `rp.stamp.${kind}` },
];
const ending = (kind: Kind): Ending => ({ title: `end.${kind}`, lines: [`end.${kind}.1`, `end.${kind}.2`], report: file(kind) });

/** The balcony with the bags that are left: five on Monday, one fewer each night, one fewer again once tonight's is in his hand. */
const balcony: Pick = [...NIGHTS.flatMap((n) => [{ if: both(night(n), BAG), file: `balcony-${5 - n}.webp` }, { if: night(n), file: `balcony-${6 - n}.webp` }]), { file: 'balcony-0.webp' }];

const upTo3: Cond = { any: [1, 2, 3].map(night) };
const PIT: Rule[] = [...[1, 2, 3, 4].map((n): Rule => ({ if: night(n), do: [...dump[n], { unset: 'bag' }, { sleep: true }] })), { do: [...dump[5], { end: true }] }];

const game: Game = {
  id: 'ajumma',
  rev: 1,
  tapeNo: 6,
  minutes: 45,
  difficulty: 'normal',
  timed: true,
  cuts: true,
  title: 'title',
  tagline: 'tagline',
  synopsis: 'synopsis',
  notes: 'notes',
  retry: 'retry',
  cover: 'cover.webp',
  start: 'room',
  intro: [{ mark: true }, ...say('in.1'), cg('balcony-5'), ...say('in.2'), cg('corridor-s'), ...say('in.3'), cg('balcony-5'), ...say('in.4')],
  nights: { count: 5, forced: [], wake, labels: NIGHTS.map((n) => `night.${n}`) },
  theme: { box: 'rgba(14, 12, 10, 0.9)', edge: '#7a6f5a', plate: '#d8cdb0', ink: '#1a160e', text: '#ece6d4' },

  // The tray lists the traces he has put away; the five of them are the key items.
  items: [
    { id: 'slippers', name: 'item.slippers', desc: 'item.slippers.d', key: true, icon: 'M3 15c0-3 3-5 6-5h8a4 4 0 0 1 4 4v1z M9 10c1-3 5-3 6 0' },
    { id: 'brush', name: 'item.brush', desc: 'item.brush.d', key: true, icon: 'M4 20l9-9 M13 11l5-5 3 3-5 5z M15 5l1-1 M17 7l1-1' },
    { id: 'pager', name: 'item.pager', desc: 'item.pager.d', key: true, icon: 'M4 7h16v10H4z M7 10h7v3H7z M17 10v.1 M17 13v.1' },
    { id: 'receipt', name: 'item.receipt', desc: 'item.receipt.d', key: true, icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6' },
    { id: 'keys', name: 'item.keys', desc: 'item.keys.d', key: true, icon: 'M8 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M10 10l8 8 M15 15l2-2 M17 17l2-2' },
  ],

  scenes: [
    {
      id: 'room',
      name: 'scene.room',
      art: [{ if: 'item:keys', file: 'room-k1.webp' }, { file: 'room.webp' }],
      exits: [
        { to: 'bath', side: 'left' },
        { to: 'balcony', side: 'right' },
      ],
      hotspots: [
        spot('door', [10, 57, 15, 14], [
          { if: both(night(3), no('flag:peeped')), do: peephole },
          { if: no(BAG), do: say('door.nobag') },
          ...[1, 2, 3, 4].map((n): Rule => ({ if: night(n), do: out[n] })),
          { do: say('door.nobag') },
        ]),
        spot('jacket', [11, 36, 13, 20], [
          { if: 'item:receipt', do: say('jacket.done') },
          { if: from(4), do: [cg('tr-receipt'), ...say('rc.1'), { choice: [opt('rc.burn', [cg('bath'), ...say('rc.burn.1'), { give: 'receipt' }]), opt('rc.back', say('rc.back.1'))] }] },
          { do: say('jacket.look') },
        ]),
        spot('keys', [26, 35, 6, 10], trace('keys', 'ky', 5, 'tr-keys', 'keys.look', 'keys.gone')),
        spot('kitchen', [29, 45, 15, 33], [{ if: 'flag:peeped', do: say('kitchen.box') }, { do: say('kitchen.look') }]),
        spot('table', [47, 68, 17, 14], look('table.look')),
        spot('bedding', [63, 63, 18, 20], look('bedding.look')),
        spot('drawer', [81, 73, 15, 16], [
          { if: 'item:pager', do: say('drawer.dead') },
          {
            if: from(3),
            do: [cg('tr-pager'), ...say('pg.1'), { choice: [opt('pg.read', say('pg.read.1')), opt('pg.kill', [...say('pg.kill.1'), { give: 'pager' }]), opt('pg.leave', say('pg.leave.1'))] }],
          },
          { do: say('drawer.look') },
        ]),
      ],
    },
    {
      id: 'bath',
      name: 'scene.bath',
      art: [{ if: 'item:brush', file: 'bath-one.webp' }, { file: 'bath.webp' }],
      exits: [{ to: 'room', side: 'right' }],
      hotspots: [
        spot('cup', [50, 47, 7, 12], trace('brush', 'br', 2, 'tr-brush', 'cup.look', 'cup.one')),
        spot('mirror', [53, 15, 14, 29], look('mirror.look')),
        spot('sink', [45, 59, 22, 10], look('sink.look')),
        spot('basin', [32, 76, 19, 15], look('basin.look')),
      ],
    },
    {
      id: 'balcony',
      name: 'scene.balcony',
      art: balcony,
      exits: [{ to: 'room', side: 'left' }],
      hotspots: [
        spot('bags', [27, 45, 18, 43], [
          { if: BAG, do: say('bags.rest') },
          ...[1, 2, 3, 4].map((n): Rule => ({ if: night(n), do: [...say(`bag.take.${n}`), { set: 'bag' }] })),
          { do: [...say('bag.take.5'), { set: 'bag' }, ...lastNight] },
        ]),
        spot('jars', [38, 45, 14, 16], look('jars.look')),
        spot('rack', [51, 40, 9, 22], look('rack.look')),
        spot('bwindow', [60, 5, 40, 50], look('bwindow.look')),
      ],
    },
    {
      id: 'corridor',
      name: 'scene.corridor',
      art: [{ if: 'item:slippers', file: 'corridor.webp' }, { file: 'corridor-s.webp' }],
      exits: [],
      hotspots: [
        spot('slippers', [34, 77, 9, 8], [{ do: [cg('tr-slippers'), ...say('sl.1'), { choice: [opt('sl.take', [...say('sl.take.1'), { give: 'slippers' }]), opt('sl.leave', say('sl.leave.1'))] }] }], no('item:slippers')),
        spot('mydoor', [17.5, 16, 8.5, 58], look('mydoor.look')),
        spot('door301', [74, 16, 8, 72], [{ if: from(3), do: say('door301.late') }, { do: say('door301.look') }]),
        spot('cwindow', [44, 33, 12, 17], [{ if: night(4), do: say('cwindow.4') }, { do: say('cwindow.look') }]),
        spot('bulb', [47, 5, 7, 9], [{ if: night(5), do: say('bulb.5') }, { do: say('bulb.look') }]),
        spot('stairs', [48, 53, 19, 18], [
          { if: both(night(5), 'flag:hid', no('solved:tie')), do: [...say('tie.back'), { puzzle: 'tie' }] },
          ...NIGHTS.map((n): Rule => ({ if: night(n), do: down[n] })),
          { do: say('mydoor.look') },
        ]),
      ],
    },
    {
      id: 'front',
      name: 'scene.front',
      art: [{ if: both(night(4), no('solved:fuse')), file: 'front-dark.webp' }, { file: 'front.webp' }],
      exits: [],
      hotspots: [
        spot('gate', [32, 31, 36, 54], [
          { if: both(night(1), no('solved:gate')), do: [...say('gate.locked'), { puzzle: 'gate' }] },
          { if: both(night(3), no('solved:mail')), do: say('gate.mail') },
          { if: both(night(4), no('solved:fuse')), do: say('gate.dark') },
          { do: [...say('gate.out'), { go: 'alley' }] },
        ]),
        spot('plaque', [43, 17, 14, 10], [{ do: [cg('cg-plaque'), ...say('plaque.look')] }]),
        spot('mail', [8, 36, 18, 24], [
          { if: 'solved:mail', do: say('mail.empty') },
          { if: night(3), do: [...say('mail.see'), { puzzle: 'mail' }] },
          { do: say('mail.look') },
        ]),
        spot('fuse', [76, 20, 12, 17], [{ if: both(night(4), no('solved:fuse')), do: [...say('fuse.see'), { puzzle: 'fuse' }] }, { do: say('fuse.look') }]),
        spot('notices', [73, 38, 15, 18], [{ if: night(1), do: say('notice.1') }, { do: say('notice.look') }]),
        spot('pillar', [80, 60, 10, 39], [{ if: night(4), do: say('pillar.4') }, { do: say('pillar.look') }]),
      ],
    },
    {
      id: 'alley',
      name: 'scene.alley',
      art: 'alley.webp',
      exits: [],
      hotspots: [
        spot('shop', [53, 38, 12, 22], look('shop.look')),
        spot('bench', [44, 60, 13, 9], look('bench.look')),
        spot('side', [27, 35, 13, 40], look('side.look')),
        spot('bluegate', [12, 33, 10, 36], look('bluegate.look')),
        spot('up', [65, 40, 12, 24], [
          { if: night(1), do: [...say('up.1'), { go: 'lot' }] },
          { if: no('solved:route'), do: [...say('up.blocked'), { puzzle: 'route' }] },
          { do: [...say('up.go'), { go: 'lot' }] },
        ]),
      ],
    },
    {
      id: 'lot',
      name: 'scene.lot',
      art: [{ if: from(4), file: 'lot-exc.webp' }, { file: 'lot.webp' }],
      exits: [],
      hotspots: [
        spot('pit', [22, 72, 28, 26], PIT, upTo3),
        spot('pit4', [44, 62, 24, 27], PIT, from(4)),
        spot('piles', [50, 62, 45, 30], look('piles.look'), upTo3),
        spot('city', [40, 24, 55, 10], look('city.look')),
        spot('digger', [8, 20, 33, 34], look('digger.look'), from(4)),
      ],
    },
  ],

  puzzles: [
    { id: 'gate', kind: 'code', name: 'gate.name', prompt: 'gate.prompt', answer: '1983', solved: [{ sfx: 'lock' }, ...say('gate.done')] },
    { id: 'route', kind: 'order', name: 'route.name', prompt: 'route.prompt', art: 'map.webp', cards: ['route.c1', 'route.c2', 'route.c3', 'route.c4', 'route.c5'], solved: [...say('route.done'), { go: 'lot' }] },
    { id: 'mail', kind: 'code', name: 'mail.name', prompt: 'mail.prompt', answer: '486', near: { '488': 'mail.near' }, solved: [{ sfx: 'lock' }, ...say('mail.done')] },
    { id: 'fuse', kind: 'order', name: 'fuse.name', prompt: 'fuse.prompt', cards: ['fuse.c1', 'fuse.c2', 'fuse.c3', 'fuse.c4', 'fuse.c5', 'fuse.c6'], solved: [{ sfx: 'lock' }, ...say('fuse.done'), cg('cg-patrol'), ...cop('cop.1'), ...say('cop.r'), ...cop('cop.2'), bare, ...say('cop.gone')] },
    { id: 'tie', kind: 'order', name: 'tie.name', prompt: 'tie.prompt', cards: ['tie.c1', 'tie.c2', 'tie.c3', 'tie.c4', 'tie.c5'], solved: [...say('tie.done'), { go: 'front' }] },
    ...NIGHTS.map((n) => ({ id: `q${n}`, kind: 'talk' as const, name: 'who.aunt', prompt: n === 1 ? 'q1' : n === 5 ? 'q5' : `q${n}.2`, solved: [] })),
  ],
  deadlines: [],

  overs: {
    mind: { art: 'over-mind.webp', lines: ['over.mind', 'end.over.1', 'end.over.2'] },
    cop: { art: 'over-cop.webp', lines: ['over.cop', 'end.over.1', 'end.over.2'] },
    aunt: { art: 'over-aunt.webp', lines: ['over.aunt', 'end.over.1', 'end.over.2'] },
  },
  endings: {
    good: ending('good'),
    normal: ending('normal'),
    bad: ending('bad'),
    gameover: { title: 'end.over', lines: ['end.over.1', 'end.over.2'] },
  },
  text,
};

export default game;
