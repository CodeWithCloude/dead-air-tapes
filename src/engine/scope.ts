// Puzzle `scope` (tape 14): a telescope over one wide picture. Drag it, or use the arrow keys or the two buttons; what is
// kept in the middle for a moment is found, and may change the picture. It cannot be lost: after a while it says which way to look.
import { h } from '../dom';
import { asset } from '../games';
import { gt, t } from '../i18n';
import { play } from './audio';
import type { Game, Puzzle } from './types';

type Scope = Extract<Puzzle, { kind: 'scope' }>;

/** Picture height against the round view. The view is as wide as it is high, the picture is 4:3. */
export const ZOOM = 2.4;
const HALF: [number, number] = [50 / (ZOOM * (4 / 3)), 50 / ZOOM];
/** How far the middle of the view can go, in percent of the picture; `npm run check` keeps every find inside. */
export const REACH: [number, number, number, number] = [HALF[0], HALF[1], 100 - HALF[0], 100 - HALF[1]];
const NEAR = 6;
const KEEP = 1300;
const HELP = 14000;

/** Returns what stops its timer. */
export function showScope(game: Game, puzzle: Scope, box: HTMLElement, head: HTMLElement[], message: HTMLElement, leave: HTMLElement, found: Set<number>, paused: () => boolean, solve: () => void): () => void {
  let at: [number, number] = [REACH[0], 50]; // from the left end, so nothing is found before the player has moved
  let kept = 0;
  let idle = 0;
  let drag: { x: number; y: number; from: [number, number] } | null = null;
  let push = 0; // a button held down: -1 left, 1 right
  const art = () => puzzle.finds.reduce((file, f, i) => (found.has(i) && f.art ? f.art : file), puzzle.art);
  const picture = h('img', { decoding: 'sync', alt: '', draggable: 'false', src: asset(game, art()) });
  const view = h('div', { class: 'scope-view', tabindex: '0', role: 'application', 'aria-label': `${gt(game, puzzle.name)}. ${t('scope.keys')}` }, picture);
  const count = h('p', { class: 'spot-count', 'aria-live': 'polite' });
  const bar = h('i', { class: 'hold-fill' });
  const draw = () => {
    picture.style.left = `${50 - at[0] * ZOOM * (4 / 3)}%`;
    picture.style.top = `${50 - at[1] * ZOOM}%`;
    bar.style.width = `${Math.min(100, (kept / KEEP) * 100)}%`;
    count.textContent = t('spot.count', { n: found.size, total: puzzle.finds.length });
  };
  const move = (x: number, y: number) => {
    at = [Math.min(REACH[2], Math.max(REACH[0], x)), Math.min(REACH[3], Math.max(REACH[1], y))];
    draw();
  };
  const finish = () => {
    const next = h('button', { class: 'key key-ok', type: 'button', onclick: solve }, t('scope.done'));
    leave.replaceWith(next);
    next.focus({ preventScroll: true });
  };
  const left = () => puzzle.finds.map((f, i) => ({ f, i, dx: f.at[0] - at[0], dy: f.at[1] - at[1] })).filter((one) => !found.has(one.i));
  const timer = window.setInterval(() => {
    if (paused() || found.size === puzzle.finds.length) return;
    if (push) move(at[0] + push * 1.4, at[1]);
    const seen = left().find((one) => Math.abs(one.dx) <= NEAR && Math.abs(one.dy) <= NEAR * (4 / 3));
    if (seen) {
      kept += 50;
      if (kept >= KEEP) {
        kept = idle = 0;
        found.add(seen.i);
        play('pick');
        message.textContent = gt(game, seen.f.note);
        const file = asset(game, art());
        if (picture.getAttribute('src') !== file) picture.src = file;
        if (found.size === puzzle.finds.length) finish();
      }
      return draw();
    }
    if (kept) (kept = 0), draw();
    if ((idle += 50) < HELP) return;
    idle = HELP / 2;
    const next = left()[0];
    message.textContent = t(Math.abs(next.dx) > NEAR ? (next.dx < 0 ? 'scope.left' : 'scope.right') : next.dy < 0 ? 'scope.up' : 'scope.down');
  }, 50);
  view.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    view.focus({ preventScroll: true });
    view.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, from: at };
  });
  view.addEventListener('pointermove', (e) => {
    if (!drag || paused()) return;
    move(drag.from[0] - ((e.clientX - drag.x) / picture.clientWidth) * 100, drag.from[1] - ((e.clientY - drag.y) / picture.clientHeight) * 100);
  });
  for (const name of ['pointerup', 'pointercancel'] as const) view.addEventListener(name, () => (drag = null));
  view.addEventListener('keydown', (e) => {
    const step = ({ ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] } as Record<string, [number, number]>)[e.key];
    if (!step || paused()) return;
    e.preventDefault();
    move(at[0] + step[0], at[1] + step[1]);
  });
  const turn = (way: -1 | 1) => {
    const b = h('button', { class: 'key scope-turn', type: 'button', 'aria-label': t(way < 0 ? 'scope.turnleft' : 'scope.turnright') }, way < 0 ? '◀' : '▶');
    b.addEventListener('pointerdown', (e) => (b.setPointerCapture(e.pointerId), (push = way)));
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(name, () => (push = 0));
    b.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && !paused() && (e.preventDefault(), move(at[0] + way * 3, at[1])));
    return b;
  };
  box.replaceChildren(...head, count, h('div', { class: 'scope-row' }, turn(-1), view, turn(1)), h('div', { class: 'tune-meter', 'aria-hidden': 'true' }, bar), message, leave);
  draw();
  if (found.size === puzzle.finds.length) finish();
  else view.focus({ preventScroll: true });
  return () => clearInterval(timer);
}
