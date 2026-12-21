// Back of the box: synopsis and facts for one tape, before the player starts.
import { h } from '../dom';
import { endingCard, endingIds, formatClock, keyItems, runPuzzles } from '../engine/core';
import { asset, findGame } from '../games';
import { gt, t } from '../i18n';
import { loadProgress, loadSave } from '../prefs';
import { siteFooter, siteHeader } from './chrome';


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
  const order = endingIds(game);
  const endings = order.map((id) => {
    const found = progress.endings.includes(id);
    const kind = id.split(':').pop() as 'good' | 'normal' | 'bad' | 'gameover';
    return h('li', { class: found ? 'found' : '' }, h('span', {}, t(game.oneEnding && kind === 'good' ? 'end.only' : `end.${kind}`)), h('b', {}, found ? gt(game, endingCard(game, id).title) : t('brief.locked')));
  });
  const routes = game.routes;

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
              fact(t('brief.level'), t(`level.${game.difficulty ?? 'easy'}`)),
              routes && fact(gt(game, routes.label), `${progress.cleared.filter((r) => routes.ids.includes(r)).length}/${routes.ids.length}`),
              keyItems(game).length > 0 && fact(t('brief.items'), String(keyItems(game).length)),
              fact(t('brief.puzzles'), String(runPuzzles(game).length)),
              fact(t('brief.notes'), gt(game, game.notes)),
            ),
            h('h2', {}, t('brief.howto')),
            h('ol', { class: 'howto' }, h('li', {}, t(game.items.length ? 'brief.how1' : 'brief.how1look')), h('li', {}, t(game.difficulty === 'story' ? 'brief.how2story' : game.oneEnding ? 'brief.how2quiet' : game.clock ? 'brief.how2' : game.stalker ? 'brief.how2days' : game.timed ? 'brief.how2timed' : 'brief.how2free')), h('li', {}, t(game.oneEnding ? 'brief.how3one' : 'brief.how3'))),
            h('h2', {}, t('brief.endings'), ` ${progress.endings.filter((e) => order.includes(e)).length}/${order.length}`),
            h('ul', { class: 'endings' }, ...endings),
          ),
        ),
      ),
      siteFooter(),
    ),
  );
}
