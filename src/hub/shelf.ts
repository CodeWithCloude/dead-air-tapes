// Home page: the shelf of tapes.
import { h } from '../dom';
import { asset, BLANK_SLOTS, games } from '../games';
import { gt, t } from '../i18n';
import { loadProgress, loadSave } from '../prefs';
import { endingIds } from '../engine/core';
import type { Game } from '../engine/types';
import { siteFooter, siteHeader } from './chrome';

const pad = (n: number) => String(n).padStart(2, '0');

function tapeCard(game: Game): HTMLElement {
  const all = endingIds(game);
  const ENDINGS = all.length;
  const found = loadProgress(game.id).endings.filter((e) => all.includes(e)).length;
  const paused = loadSave(game.id, game.rev) !== null;
  const marks = Array.from({ length: ENDINGS }, (_, i) => h('i', { class: i < found ? 'on' : '' }));
  return h(
    'li',
    {},
    h(
      'a',
      { class: 'tape', href: `#/tape/${game.id}` },
      h(
        'div',
        { class: 'sleeve' },
        h('img', { src: asset(game, game.cover), alt: '', loading: 'lazy' }),
        h('span', { class: 'sleeve-no' }, t('card.tape', { n: pad(game.tapeNo) })),
        paused && h('span', { class: 'sleeve-flag' }, t('card.resume')),
      ),
      h(
        'div',
        { class: 'label' },
        h('h3', {}, gt(game, game.title)),
        h('p', { class: 'label-tag' }, gt(game, game.tagline)),
        h(
          'p',
          { class: 'label-meta' },
          h('span', {}, t('card.minutes', { n: game.minutes })),
          h('span', { class: `level level-${game.difficulty ?? 'easy'}` }, t(`level.${game.difficulty ?? 'easy'}`)),
          h('span', { class: 'marks', role: 'img', 'aria-label': t('card.endings', { found, total: ENDINGS }) }, ...marks),
        ),
        h('span', { class: 'label-open' }, t('card.open'), ' →'),
      ),
    ),
  );
}

function blankCard(no: number): HTMLElement {
  return h(
    'li',
    { class: 'tape tape-blank', 'aria-label': t('site.blankNote', { n: pad(no) }) },
    h('div', { class: 'sleeve' }, h('span', { class: 'sleeve-no' }, t('card.tape', { n: pad(no) }))),
    h('div', { class: 'label' }, h('p', { class: 'label-tag' }, t('site.blank'))),
  );
}

export function mountShelf(root: HTMLElement) {
  const next = games.length ? games[games.length - 1].tapeNo + 1 : 1;
  const blanks = Array.from({ length: BLANK_SLOTS }, (_, i) => blankCard(next + i));
  root.replaceChildren(
    h(
      'div',
      { class: 'site' },
      siteHeader(),
      h(
        'main',
        {},
        h('section', { class: 'intro' }, h('h1', {}, 'Dead Air Tapes'), h('p', {}, t('site.lede'))),
        h(
          'section',
          { class: 'shelf', 'aria-labelledby': 'shelf-title' },
          h('div', { class: 'shelf-head' }, h('h2', { id: 'shelf-title' }, t('site.shelf')), h('p', {}, t('site.count', { n: games.length }))),
          h('ul', { class: 'shelf-row' }, ...games.map(tapeCard), ...blanks),
        ),
      ),
      siteFooter(),
    ),
  );
}
