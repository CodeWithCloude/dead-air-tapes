// Home page: the shelf of tapes.
import { h } from '../dom';
import { asset, games, tapeLabel } from '../games';
import { gt, t } from '../i18n';
import { loadProgress, loadSave } from '../prefs';
import { endingIds } from '../engine/core';
import type { Game } from '../engine/types';
import { siteFooter, siteHeader } from './chrome';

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
        h('span', { class: 'sleeve-no' }, tapeLabel(game)),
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

function shelfPart(id: string, title: string, tapes: Game[], line: string): HTMLElement {
  return h(
    'section',
    { class: 'shelf', 'aria-labelledby': id },
    h('div', { class: 'shelf-head' }, h('h2', { id }, title), h('p', {}, line)),
    h('ul', { class: 'shelf-row' }, ...tapes.map(tapeCard)),
  );
}

export function mountShelf(root: HTMLElement) {
  const main = games.filter((g) => !g.extra);
  const extra = games.filter((g) => g.extra).sort((a, b) => a.extra! - b.extra!);
  root.replaceChildren(
    h(
      'div',
      { class: 'site' },
      siteHeader(),
      h(
        'main',
        {},
        h('section', { class: 'intro' }, h('h1', {}, 'Dead Air Tapes'), h('p', {}, t('site.lede'))),
        shelfPart('shelf-title', t('site.shelf'), main, t('site.count', { n: main.length })),
        extra.length > 0 && shelfPart('extra-title', t('site.extra'), extra, t('site.extra.line')),
      ),
      siteFooter(),
    ),
  );
}
