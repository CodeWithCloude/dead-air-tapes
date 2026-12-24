// Puzzle `spot` (tape 10): two pictures of one room; tap what is not the same in both. A wrong tap costs nothing, and
// after two of them a ring shows where to look. Arrow keys move a cross on the pictures, Enter marks.
import { h } from '../dom';
import { asset } from '../games';
import { gt, t } from '../i18n';
import { play } from './audio';
import type { Game, Puzzle } from './types';

type Spot = Extract<Puzzle, { kind: 'spot' }>;

export function showSpot(game: Game, puzzle: Spot, box: HTMLElement, head: HTMLElement[], message: HTMLElement, leave: HTMLElement, found: Set<number>, solve: () => void) {
  let misses = 0;
  let cross: [number, number] = [50, 50];
  const count = h('p', { class: 'spot-count', 'aria-live': 'polite' });
  const sides = puzzle.art.map((file, side) => {
    const label = gt(game, puzzle.labels[side]);
    const pic = h('div', { class: 'spot-pic', tabindex: '0', role: 'application', 'aria-label': `${label}. ${t('spot.keys')}` }, h('img', { decoding: 'sync', alt: '', draggable: 'false', src: asset(game, file) }), h('i', { class: 'spot-cross' }));
    return { pic, figure: h('figure', { class: 'spot-side' }, pic, h('figcaption', {}, label)) };
  });
  const boxes = (i: number) => [puzzle.diffs[i].at, ...(puzzle.diffs[i].also ? [puzzle.diffs[i].also] : [])];
  const rings = (i: number, kind: string) => boxes(i).map(([x, y, w, hgt]) => h('i', { class: `spot-ring ${kind}`, style: `left:${x}%;top:${y}%;width:${w}%;height:${hgt}%` }));
  const draw = () => {
    count.textContent = t('spot.count', { n: found.size, total: puzzle.diffs.length });
    const hint = misses >= 2 ? puzzle.diffs.findIndex((_, i) => !found.has(i)) : -1;
    for (const { pic } of sides) {
      pic.querySelectorAll('.spot-ring').forEach((r) => r.remove());
      pic.append(...[...found].flatMap((i) => rings(i, 'spot-found')), ...(hint >= 0 ? rings(hint, 'spot-hint') : []));
      pic.querySelector<HTMLElement>('.spot-cross')!.style.cssText = `left:${cross[0]}%;top:${cross[1]}%`;
    }
  };
  const mark = (x: number, y: number, pic: HTMLElement) => {
    if (found.size === puzzle.diffs.length) return;
    // A small thing is still a finger wide.
    const padX = (14 / pic.clientWidth) * 100;
    const padY = (14 / pic.clientHeight) * 100;
    const hits = puzzle.diffs.flatMap((_, i) => (boxes(i).some(([l, u, w, hgt]) => x >= l - padX && x <= l + w + padX && y >= u - padY && y <= u + hgt + padY) ? [i] : []));
    const hit = hits.find((i) => !found.has(i));
    if (hit === undefined) {
      if (hits.length) return void (message.textContent = t('spot.again'));
      misses += 1;
      play('wrong');
      message.textContent = t(misses >= 2 ? 'spot.hint' : 'spot.miss');
      return draw();
    }
    misses = 0;
    found.add(hit);
    play('pick');
    message.textContent = gt(game, puzzle.diffs[hit].note);
    draw();
    if (found.size === puzzle.diffs.length) finish();
  };
  /** All found: the last remark stays up until the player goes on. */
  const finish = () => {
    const next = h('button', { class: 'key key-ok', type: 'button', onclick: solve }, puzzle.done ? gt(game, puzzle.done) : t('spot.done'));
    leave.replaceWith(next);
    next.focus({ preventScroll: true });
  };
  for (const { pic } of sides) {
    pic.addEventListener('click', (e) => {
      const r = pic.getBoundingClientRect();
      mark(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100, pic);
    });
    pic.addEventListener('keydown', (e) => {
      const step = ({ ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] } as Record<string, [number, number]>)[e.key];
      if (step) {
        cross = [Math.min(99, Math.max(1, cross[0] + step[0])), Math.min(99, Math.max(1, cross[1] + step[1]))];
        draw();
      } else if (e.key === 'Enter' || e.key === ' ') mark(cross[0], cross[1], pic);
      else return;
      e.preventDefault();
    });
  }
  box.replaceChildren(...head, count, message, h('div', { class: 'spot-pair' }, ...sides.map((s) => s.figure)), leave);
  draw();
  if (found.size === puzzle.diffs.length) finish();
  else sides[1].pic.focus({ preventScroll: true });
}
