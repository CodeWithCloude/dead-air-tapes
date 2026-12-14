// Typewriter that never re-wraps: the whole line is laid out once and letters are
// revealed in place. Thai is split by grapheme so vowels and tone marks stay with
// their consonant.
import { reducedMotion } from '../dom';
import { prefs, type TextSpeed } from '../prefs';

const CPS: Record<TextSpeed, number> = { slow: 28, fast: 70, instant: Infinity };
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

export interface Typing {
  readonly done: boolean;
  finish(): void;
  cancel(): void;
}

export function type(el: HTMLElement, text: string, onDone?: () => void): Typing {
  const cps = reducedMotion() ? Infinity : CPS[prefs.textSpeed];
  el.textContent = '';
  // Screen readers get the line at once; the letter spans are visual only.
  el.setAttribute('aria-label', text);
  const spans: HTMLSpanElement[] = [];
  for (const { segment } of segmenter.segment(text)) {
    const span = document.createElement('span');
    span.textContent = segment;
    span.setAttribute('aria-hidden', 'true');
    span.className = 'tw-hidden';
    spans.push(span);
  }
  el.append(...spans);

  let shown = 0;
  let done = false;
  let frame = 0;
  let last = performance.now();

  const reveal = (count: number) => {
    for (; shown < Math.min(count, spans.length); shown++) spans[shown].className = '';
  };
  const complete = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(frame);
    reveal(spans.length);
    onDone?.();
  };

  if (cps === Infinity) {
    complete();
  } else {
    let progress = 0;
    const tick = (now: number) => {
      progress += ((now - last) / 1000) * cps;
      last = now;
      reveal(Math.floor(progress));
      if (shown >= spans.length) complete();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  return {
    get done() {
      return done;
    },
    finish: complete,
    cancel() {
      done = true;
      cancelAnimationFrame(frame);
    },
  };
}
