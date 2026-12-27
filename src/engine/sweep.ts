// Puzzle `sweep` (tape 14): turn a searchlight across a dark picture, from left to right, and never back. The light is held with
// the buttons, dragged, or moved with the arrow keys. Up to `at` it simply will not go back; past it something is heard behind
// the light. Turning back to it shows `back` where the light had shown nothing. Once is a warning, the second time runs `fail`.
import { h } from '../dom';
import { asset } from '../games';
import { gt, t } from '../i18n';
import { play } from './audio';
import type { Game, Puzzle } from './types';

type Sweep = Extract<Puzzle, { kind: 'sweep' }>;

const PAST = 21; // how far beyond `at` the light must be before the thing can be there
const CLOSE = 12; // the light is on it
const END = 93;

/** Returns what stops its timer. */
export function showSweep(game: Game, puzzle: Sweep, box: HTMLElement, message: HTMLElement, leave: HTMLElement, paused: () => boolean, solve: () => void, lose: () => void): () => void {
  let x = 7;
  let far = x; // the furthest the light has been
  let push = 0;
  let there = false; // it stands there now
  let sights = 0;
  let still = 0; // the light sticks for a moment when it is seen
  let done = 0;
  let drag: { x: number; from: number } | null = null;
  const lit = h('img', { class: 'sweep-lit', decoding: 'sync', alt: '', draggable: 'false', src: asset(game, puzzle.art) });
  const back = asset(game, puzzle.back);
  const view = h('div', { class: 'sweep-view', tabindex: '0', role: 'application', 'aria-label': `${gt(game, puzzle.name)}. ${t('sweep.keys')}` }, h('img', { class: 'sweep-dark', decoding: 'sync', alt: '', draggable: 'false', src: asset(game, puzzle.art) }), lit);
  const bar = h('i', { class: 'hold-fill' });
  view.style.setProperty('--at', `${puzzle.at}%`);
  const draw = () => {
    view.style.setProperty('--x', `${x}%`);
    bar.style.width = `${Math.min(100, (far / END) * 100)}%`;
  };
  const say = (id: string) => (message.textContent = gt(game, id));
  const move = (to: number) => {
    if (paused() || still > 0 || done) return;
    const next = Math.min(END, Math.max(7, to));
    if (next < x && !there) {
      if (far - next > 0.5) say(puzzle.stop);
      return;
    }
    x = next;
    far = Math.max(far, x);
    if (!there && far >= puzzle.at + PAST) {
      there = true;
      lit.src = back;
      play('drip');
      say(puzzle.lure);
    }
    if (there && x <= puzzle.at + CLOSE && x < far) {
      sights += 1;
      x = puzzle.at; // the light jumps the last bit, and the picture with it
      view.classList.add('sweep-seen');
      play('sting');
      still = 1900;
      push = 0;
      drag = null;
      say(puzzle.seen);
    } else if (x >= END) {
      done = 1;
      play('lock');
      window.setTimeout(solve, 500);
    }
    draw();
  };
  const timer = window.setInterval(() => {
    if (paused()) return;
    if (still > 0) {
      if ((still -= 50) > 0) return;
      if (sights >= 2) return lose();
      view.classList.remove('sweep-seen');
      // It let go of the lamp once: the light stands beyond it again, and the way on is to the right.
      x = puzzle.at + CLOSE + 4;
      return draw();
    }
    if (push) move(x + push * 0.75);
  }, 50);
  view.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    view.focus({ preventScroll: true });
    view.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, from: x };
  });
  // The lamp is heavy: it follows the hand, but never faster than it turns by the buttons.
  view.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const to = drag.from + ((e.clientX - drag.x) / view.clientWidth) * 100;
    if (Math.abs(to - x) > 0.4) move(x + Math.sign(to - x) * Math.min(1.2, Math.abs(to - x)));
  });
  for (const name of ['pointerup', 'pointercancel'] as const) view.addEventListener(name, () => (drag = null));
  view.addEventListener('keydown', (e) => {
    const way = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!way) return;
    e.preventDefault();
    move(x + way * 1.5);
  });
  const turn = (way: -1 | 1) => {
    const b = h('button', { class: 'key scope-turn', type: 'button', 'aria-label': t(way < 0 ? 'scope.turnleft' : 'scope.turnright') }, way < 0 ? '◀' : '▶');
    b.addEventListener('pointerdown', (e) => (b.setPointerCapture(e.pointerId), (push = way)));
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(name, () => (push = 0));
    b.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), move(x + way * 1.5)));
    return b;
  };
  message.textContent = gt(game, puzzle.prompt);
  box.replaceChildren(view, h('div', { class: 'full-foot' }, message, h('div', { class: 'tune-meter', 'aria-hidden': 'true' }, bar), h('div', { class: 'sweep-turns' }, turn(-1), leave, turn(1))));
  draw();
  view.focus({ preventScroll: true });
  return () => clearInterval(timer);
}
