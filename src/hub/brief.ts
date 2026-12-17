// Back of the box: synopsis and facts for one tape, before the player starts.
import { h } from '../dom';
import { formatClock, keyItems } from '../engine/core';
import type { EndingId } from '../engine/types';
import { asset, findGame } from '../games';
import { gt, t } from '../i18n';
import { loadProgress, loadSave } from '../prefs';
import { siteFooter, siteHeader } from './chrome';

const ORDER: EndingId[] = ['good', 'normal', 'bad', 'gameover'];

export function mountBrief(root: HTMLElement, id: string) {
  const game = findGame(id);
  if (!game) {
    root.replaceChildren(
      h('div', { class: 'site' }, siteHeader(), h('main', { class: 'missing' }, h('p', {}, t('brief.missing')), h('a', { class: 'btn', href: '#/' }, '← ', t('brief.back')))),
    );
    return;
  }
  const progress = loadProgress(game.id);
  const save = loadSave(game.id, game.rev);
  const fact = (label: string, value: string) => h('div', {}, h('dt', {}, label), h('dd', {}, value));
  const endings = ORDER.map((kind) => {
    const found = progress.endings.includes(kind);
    return h('li', { class: found ? 'found' : '' }, h('span', {}, t(`end.${kind}`)), h('b', {}, found ? gt(game, game.endings[kind].title) : t('brief.locked')));
  });

  root.replaceChildren(
    h(
      'div',
      { class: 'site' },
      siteHeader(),
      h(
        'main',
        { class: 'brief' },
        h('a', { class: 'back', href: '#/' }, '← ', t('brief.back')),
        h(
          'div',
          { class: 'brief-grid' },
          h('div', { class: 'sleeve sleeve-big' }, h('img', { src: asset(game, game.cover), alt: '' }), h('span', { class: 'sleeve-no' }, t('card.tape', { n: String(game.tapeNo).padStart(2, '0') }))),
          h(
            'article',
            { class: 'box-back' },
            h('h1', {}, gt(game, game.title)),
            h('p', { class: 'box-tag' }, gt(game, game.tagline)),
            h('h2', {}, t('brief.synopsis')),
            h('p', { class: 'box-synopsis' }, gt(game, game.synopsis)),
            h(
              'div',
              { class: 'box-actions' },
              h('a', { class: 'btn btn-primary', href: `#/play/${game.id}` }, '▶ ', save ? (game.clock ? t('brief.continue', { time: formatClock(save.clock).slice(0, 5) }) : t('brief.resume')) : t('brief.start')),
              save && h('a', { class: 'btn', href: `#/play/${game.id}/new` }, t('brief.restart')),
            ),
            h('h2', {}, t('brief.facts')),
            h(
              'dl',
              { class: 'facts' },
              fact(t('brief.length'), t('card.minutes', { n: game.minutes })),
              fact(t('brief.items'), String(keyItems(game).length)),
              fact(t('brief.puzzles'), String(game.puzzles.length)),
              fact(t('brief.notes'), gt(game, game.notes)),
            ),
            h('h2', {}, t('brief.howto')),
            h('ol', { class: 'howto' }, h('li', {}, t('brief.how1')), h('li', {}, t(game.clock ? 'brief.how2' : 'brief.how2free')), h('li', {}, t('brief.how3'))),
            h('h2', {}, t('brief.endings'), ` ${progress.endings.length}/${ORDER.length}`),
            h('ul', { class: 'endings' }, ...endings),
          ),
        ),
      ),
      siteFooter(),
    ),
  );
}
