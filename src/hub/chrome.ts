// Header and footer shared by the shelf and the back-of-box page.
import { h } from '../dom';
import { lang, setLang, t } from '../i18n';
import type { Lang } from '../engine/types';

export function siteHeader(): HTMLElement {
  const option = (code: Lang, label: string) =>
    h('button', { type: 'button', 'aria-pressed': String(lang() === code), lang: code, onclick: () => setLang(code) }, label);
  return h(
    'header',
    { class: 'site-head' },
    h('a', { class: 'wordmark', href: '#/' }, h('span', { class: 'rec', 'aria-hidden': 'true' }), 'Dead Air Tapes'),
    h('div', { class: 'seg', role: 'group', 'aria-label': t('site.lang') }, option('en', 'EN'), option('th', 'ไทย')),
  );
}

export const siteFooter = () => h('footer', { class: 'site-foot' }, h('p', {}, t('site.foot')));
