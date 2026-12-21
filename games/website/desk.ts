// Tape 10: the computer. Icons, web pages and the two conversations. Rules of the format: systems/engine.md, "The computer".
import type { Cond, Desk, Option, Step } from '../../src/engine/types';

const say = (...ids: string[]): Step[] => ids.map((id) => ({ say: id }));
const it = (...ids: string[]): Step[] => ids.map((id) => ({ chat: id, who: 'who.it' }));
const me = (...ids: string[]): Step[] => ids.map((id) => ({ chat: id, who: 'who.me' }));
const opt = (text: string, then: Step[]): Option => ({ text, then });
const night = (n: number): Cond => `night:${n}`;
const open = (page: string): Step[] => [{ desk: page }];

/** Every answer is kept in the chat; a lie also sets a flag, and the house is built from those. */
export const chatNight1: Step[] = [
  { sfx: 'alert' },
  { chatbox: true },
  ...it('c.1'), ...me('c.2'), ...it('c.3'), ...me('c.4'), ...it('c.5'), ...me('c.6'), ...it('c.7'),
  { choice: [opt('c.q1.true', me('c.10t')), opt('c.q1.lie', [...me('c.10l'), { set: 'bro' }])] },
  ...it('c.11'),
  { choice: [opt('c.q2.true', me('c.12t')), opt('c.q2.lie', [...me('c.12l'), { set: 'awake' }])] },
  ...it('c.15'), ...me('c.16'), ...it('c.17'), ...me('c.18'), ...it('c.13'),
  { choice: [opt('c.q3.true', me('c.14t')), opt('c.q3.lie', [...me('c.14l'), { set: 'nohide' }])] },
  { when: 'flag:bro', then: it('c.20l') },
  ...it('c.20t', 'c.19'),
  ...say('c.typed'),
  { crash: 'freeze' },
  { chatbox: false },
  { crash: 'off' },
  { crash: 'boot' },
  { desk: 'desktop' },
  { set: 'crossed' },
  ...say('pc.after'),
];

/** The last thing on the tape: the first lines of night 1 again, from the other side. */
export const chatLast: Step[] = [{ chatbox: 'new' }, ...me('c.1n'), { chat: 'c.2', who: 'who.new' }, ...me('c.3')];

export const desk: Desk = {
  name: 'pc.name',
  chat: { title: 'pc.chat', me: 'who.me' },
  boot: ['boot.1', 'boot.2', 'boot.3', 'boot.4'],
  icons: [
    {
      id: 'net',
      name: 'pc.net',
      icon: 'M12 3a9 9 0 1 0 0.1 0z M3 12h18 M12 3c-6 5-6 13 0 18 M12 3c6 5 6 13 0 18',
      rules: [
        { if: night(5), do: open('live1') },
        { if: 'flag:crossed', do: [{ sfx: 'modem' }, ...open('error')] },
        { if: 'flag:dialled', do: open('board') },
        { do: [{ sfx: 'modem' }, { set: 'dialled' }, ...open('board'), ...say('pc.dial')] },
      ],
    },
    { id: 'photos', name: 'pc.photos', icon: 'M4 7h4l2-3h4l2 3h4v12H4z M12 10a3 3 0 1 0 0.1 0z', show: { not: { any: [night(4), night(5)] } }, rules: [{ do: open('photos') }] },
    { id: 'log', name: 'pc.log', icon: 'M5 3h10l4 4v14H5z M9 11h7 M9 14h7 M9 17h4', show: night(4), rules: [{ do: [...open('log'), { give: 'log' }] }] },
  ],
  leave: { do: [{ desk: null }] },
  pages: [
    {
      id: 'photos',
      title: 'pg.photos',
      look: 'plain',
      blocks: [
        { kind: 'img', art: 'cg-mom.webp', alt: 'pg.photos.mom' },
        { kind: 'small', text: 'pg.photos.mom' },
        { kind: 'img', art: 'cg-dad.webp', alt: 'pg.photos.dad' },
        { kind: 'small', text: 'pg.photos.dad' },
        { kind: 'img', art: 'cg-lily.webp', alt: 'pg.photos.lily' },
        { kind: 'small', text: 'pg.photos.lily' },
      ],
    },
    {
      id: 'board',
      title: 'pg.board',
      url: 'nightdesk.example/board/unexplained',
      look: 'plain',
      blocks: [
        { kind: 'h', text: 'pg.board.h' },
        { kind: 'p', text: 'pg.board.1' },
        { kind: 'p', text: 'pg.board.2' },
        { kind: 'p', text: 'pg.board.3' },
        { kind: 'link', text: 'pg.board.go', do: open('home') },
      ],
    },
    {
      id: 'home',
      title: 'pg.home',
      url: 'openhouse.example/',
      look: 'cult',
      blocks: [
        { kind: 'h', text: 'pg.home.h' },
        { kind: 'rule' },
        { kind: 'p', text: 'pg.home.p' },
        { kind: 'link', text: 'pg.home.know', do: open('know') },
        { kind: 'link', text: 'pg.home.first', do: open('first') },
        { kind: 'link', text: 'pg.home.gate', do: [{ puzzle: 'gate1' }] },
        { kind: 'rule' },
        { kind: 'small', text: 'pg.home.count' },
      ],
    },
    {
      id: 'know',
      title: 'pg.know',
      url: 'openhouse.example/know',
      look: 'cult',
      blocks: [
        { kind: 'h', text: 'pg.know' },
        { kind: 'p', text: 'pg.know.1' },
        { kind: 'p', text: 'pg.know.2' },
        { kind: 'p', text: 'pg.know.3' },
        { kind: 'p', text: 'pg.know.4' },
        { kind: 'p', text: 'pg.know.5' },
      ],
    },
    {
      id: 'first',
      title: 'pg.first',
      url: 'openhouse.example/first',
      look: 'cult',
      blocks: [
        { kind: 'h', text: 'pg.first' },
        { kind: 'p', text: 'pg.first.1' },
        { kind: 'p', text: 'pg.first.2' },
        { kind: 'p', text: 'pg.first.3' },
        { kind: 'link', text: 'pg.home.gate', do: [{ puzzle: 'gate1' }] },
      ],
    },
    {
      id: 'members',
      title: 'pg.in',
      url: 'openhouse.example/members',
      look: 'cult',
      blocks: [
        { kind: 'h', text: 'pg.in.h' },
        { kind: 'small', text: 'pg.in.count' },
        { kind: 'rule' },
        { kind: 'p', text: 'pg.in.1' },
        { kind: 'p', text: 'pg.in.2' },
        { kind: 'p', text: 'pg.in.3' },
      ],
    },
    {
      id: 'error',
      title: 'pg.err',
      url: 'openhouse.example/',
      look: 'plain',
      blocks: [
        { kind: 'h', text: 'pg.err.h' },
        { kind: 'p', text: 'pg.err.p' },
        { kind: 'link', text: 'pg.err.again', do: [...say('pg.err.no'), { set: 'tried' }] },
        { kind: 'link', text: 'pg.err.copy', do: open('copy') },
      ],
    },
    {
      id: 'copy',
      title: 'pg.copy',
      look: 'cult',
      blocks: [
        { kind: 'small', text: 'pg.copy.small' },
        { kind: 'h', text: 'pg.home.h' },
        { kind: 'rule' },
        { kind: 'link', text: 'pg.home.know', do: [...say('pg.copy.say'), { set: 'copied' }] },
        { kind: 'p', text: 'pg.know.1' },
        { kind: 'p', text: 'pg.know.2' },
        { kind: 'p', text: 'pg.know.3' },
        { kind: 'p', text: 'pg.know.4' },
        { kind: 'p', text: 'pg.know.5' },
        { kind: 'rule' },
        { kind: 'small', text: 'pg.home.count' },
      ],
    },
    {
      id: 'log',
      title: 'pg.log',
      look: 'log',
      blocks: [
        { kind: 'small', text: 'pg.log.small' },
        { kind: 'log' }, // game.ts adds the link that closes the file: what comes up the stairs belongs to the night
      ],
    },
    {
      id: 'live1',
      title: 'pg.live',
      url: 'openhouse.example/room',
      look: 'cult',
      blocks: [
        { kind: 'img', art: 'real-1.webp', alt: 'pg.live.alt1' },
        { kind: 'link', text: 'pg.live.next', do: open('live2') },
      ],
    },
    {
      id: 'live2',
      title: 'pg.live',
      url: 'openhouse.example/room',
      look: 'cult',
      blocks: [
        { kind: 'img', art: 'real-2.webp', alt: 'pg.live.alt2' },
        { kind: 'link', text: 'pg.live.back', do: open('live1') },
        {
          kind: 'link',
          text: 'pg.live.gate',
          do: [{ when: { all: ['flag:door', 'flag:window', 'flag:people'] }, then: [{ puzzle: 'gate2' }], else: say('e5.need') }],
        },
      ],
    },
    {
      id: 'live3',
      title: 'pg.live',
      url: 'openhouse.example/room',
      look: 'cult',
      blocks: [{ kind: 'img', art: 'real-3.webp', alt: 'pg.live.alt3' }],
    },
    {
      id: 'end213',
      title: 'pg.end',
      url: 'openhouse.example/',
      look: 'cult',
      blocks: [{ kind: 'h', text: 'pg.end.h' }, { kind: 'rule' }, { kind: 'big', text: 'pg.end.213' }],
    },
    {
      id: 'end214',
      title: 'pg.end',
      url: 'openhouse.example/',
      look: 'cult',
      blocks: [{ kind: 'h', text: 'pg.end.h' }, { kind: 'rule' }, { kind: 'big', text: 'pg.end.214' }, { kind: 'p', text: 'pg.end.row' }],
    },
  ],
};
