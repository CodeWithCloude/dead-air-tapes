// The computer screen of a tape that has one (tape 10): a 2003-looking desktop of our own, windows with pages, a chat
// window and a crash. Pages are data (`Game.desk`) drawn as real text; the rules (what can be clicked now) are in core.ts.
import { h, icon } from '../dom';
import { asset } from '../games';
import { gt, t } from '../i18n';
import { play } from './audio';
import { byNight, deskPage, pickRule, test } from './core';
import type { Crash, Game, State, Step } from './types';

export interface DeskView {
  el: HTMLElement;
  /** Draws what `state` says is on the screen. `live` makes it clickable; `focus` moves the keyboard to it. */
  draw(state: State, live: boolean, focus: boolean): void;
  /** Types the newest chat line. */
  type(state: State, done: () => void, instant: boolean): { done: boolean; finish(): void; cancel(): void };
  crash(kind: Crash, done: () => void): { finish(): void; cancel(): void };
}

export function mountDesk(game: Game, run: (steps: Step[]) => void): DeskView {
  const data = game.desk!;
  const icons = h('div', { class: 'desk-icons' });
  const windowBox = h('div', { class: 'desk-window', hidden: true });
  const chatList = h('div', { class: 'desk-chat-lines', role: 'log', 'aria-live': 'polite' });
  const chatInput = h('p', { class: 'desk-chat-input' });
  const chatBox = h('div', { class: 'desk-chat', hidden: true }, h('p', { class: 'desk-title' }, h('span', {}, gt(game, data.chat.title))), chatList, chatInput);
  const task = h('span', { class: 'desk-task' });
  const leave = h('button', { class: 'desk-leave', type: 'button', onclick: () => act(data.leave.do) }, t('desk.leave'));
  const bar = h('div', { class: 'desk-bar' }, task, leave);
  const over = h('div', { class: 'desk-crash', hidden: true });
  const el = h('div', { class: 'desk', hidden: true }, h('div', { class: 'desk-top' }, icons, windowBox, chatBox), bar, over);
  // The window gets shorter when answers come up under it; the last line has to stay in view.
  const bottom = () => (chatList.scrollTop = chatList.scrollHeight);
  new ResizeObserver(bottom).observe(chatList);
  // Again on the next frame: a quick reader makes it grow and shrink within one, which the observer never sees.
  const toEnd = () => {
    bottom();
    requestAnimationFrame(bottom);
  };
  /** Web pages behind the one on screen, for the Back button. Not saved. */
  let past: string[] = [];
  let page = '';
  let shown = '';
  let now: State;

  const act = (steps: Step[]) => {
    play('click');
    run(structuredClone(steps));
  };
  const isWeb = (id: string) => !!data.pages.find((p) => p.id === id)?.url;

  function lines(state: State): HTMLElement[] {
    return (state.chat ?? []).map((row) => {
      const [who, id] = row.split('|');
      return h('p', { class: who === data.chat.me ? 'mine' : '' }, h('b', {}, `${gt(game, who)}: `), gt(game, id));
    });
  }

  function drawWindow(state: State, same: boolean) {
    const open = deskPage(game, state);
    windowBox.hidden = !open;
    if (!open) return windowBox.replaceChildren();
    const top = same ? (windowBox.querySelector('.desk-page')?.scrollTop ?? 0) : 0;
    const blocks = open.blocks
      .filter((b) => test(b.if, state))
      .map((b): HTMLElement => {
        if (b.kind === 'img') return h('img', { class: 'desk-img', decoding: 'sync', alt: gt(game, b.alt), draggable: 'false', src: asset(game, byNight(b.art, state)) });
        if (b.kind === 'rule') return h('hr');
        if (b.kind === 'log') return h('div', { class: 'desk-log' }, ...lines(state));
        if (b.kind === 'link') return h('button', { class: 'desk-link', type: 'button', onclick: () => act(b.do) }, gt(game, b.text));
        return h('p', { class: `desk-${b.kind}` }, gt(game, b.text));
      });
    const goBack = () => {
      const to = past.pop()!;
      page = ''; // walking back leaves nothing behind to walk back to
      act([{ desk: to }]);
    };
    const body = h('div', { class: `desk-page look-${open.look}`, tabindex: '0', role: 'document', 'aria-label': gt(game, open.title) }, ...blocks);
    windowBox.replaceChildren(
      h('p', { class: 'desk-title' }, h('span', {}, gt(game, open.title)), h('button', { class: 'desk-x', type: 'button', 'aria-label': t('desk.close'), onclick: () => act([{ desk: 'desktop' }]) }, '×')),
      ...(open.url ? [h('p', { class: 'desk-address' }, h('button', { type: 'button', disabled: !past.length, onclick: goBack }, `◀ ${t('desk.back')}`), h('span', {}, open.url))] : []),
      body,
    );
    body.scrollTop = top;
  }

  return {
    el,
    draw(state, live, focus) {
      now = state;
      el.hidden = !state.desk;
      if (!state.desk) {
        past = [];
        page = shown = '';
        return;
      }
      over.hidden = true;
      const same = page === state.desk;
      if (!same) {
        if (!isWeb(state.desk)) past = [];
        else if (isWeb(page)) past.push(page);
        page = state.desk;
      }
      const key = JSON.stringify([page, state.night, state.flags, state.items, state.solved, state.chat?.length, past.length]);
      if (key !== shown) {
        shown = key;
        icons.replaceChildren(
          ...data.icons
            .filter((i) => test(i.show, state))
            .map((i) => h('button', { class: 'desk-icon', type: 'button', onclick: () => act(pickRule(i, now)) }, icon(i.icon, 30), h('span', {}, gt(game, i.name)))),
        );
        drawWindow(state, same);
        chatList.replaceChildren(...lines(state));
      }
      // Behind a window the icons are out of reach, by mouse and by keyboard.
      icons.inert = !live || !windowBox.hidden;
      windowBox.inert = bar.inert = !live;
      leave.hidden = !test(data.leave.if, state);
      const open = deskPage(game, state);
      task.textContent = gt(game, open ? open.title : data.name);
      chatBox.hidden = !state.chatOpen;
      chatInput.textContent = '';
      toEnd();
      if (focus && live) (windowBox.hidden ? icons.querySelector<HTMLElement>('button') : (windowBox.querySelector<HTMLElement>('.desk-link') ?? windowBox.querySelector<HTMLElement>('.desk-x')))?.focus({ preventScroll: true });
    },

    type(state, done, instant) {
      const [who, id] = state.chat!.at(-1)!.split('|');
      const mine = who === data.chat.me;
      const last = chatList.lastElementChild as HTMLElement;
      const letters = [...gt(game, id)];
      let timer = 0;
      const one = {
        done: false,
        cancel: () => clearInterval(timer),
        finish() {
          if (one.done) return;
          one.done = true;
          clearInterval(timer);
          last.hidden = false;
          chatInput.textContent = '';
          toEnd();
          play(mine ? 'key' : 'alert');
          done();
        },
      };
      if (instant) {
        one.finish();
        return one;
      }
      last.hidden = true;
      // The player's own lines are typed into the box; the other side only shows that it is typing.
      if (!mine) chatInput.textContent = t('desk.typing', { name: gt(game, who) });
      let at = 0;
      timer = window.setInterval(() => {
        at += 1;
        if (mine) {
          chatInput.textContent = letters.slice(0, at * 2).join('');
          if (at % 2) play('key');
        }
        if (mine ? at * 2 >= letters.length : at >= Math.min(30, 10 + letters.length / 4)) one.finish();
      }, 55);
      return one;
    },

    crash(kind, done) {
      const timers: number[] = [];
      let finished = false;
      const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
      const stop = () => {
        finished = true;
        timers.forEach(clearTimeout);
        el.querySelectorAll('.desk-ghost').forEach((ghost) => ghost.remove());
      };
      const finish = () => {
        if (finished) return;
        stop();
        done();
      };
      if (kind === 'freeze') {
        // The window leaves copies of itself behind, as a hung machine does.
        const from = chatBox.hidden ? windowBox : chatBox;
        for (let i = 1; i <= 7; i++)
          later(500 + i * 170, () => {
            const ghost = from.cloneNode(true) as HTMLElement;
            ghost.classList.add('desk-ghost');
            ghost.inert = true;
            ghost.style.transform = `translate(${i * -2.2}cqw, ${i * 1.6}cqw)`;
            from.after(ghost);
            ghost.querySelectorAll('.desk-chat-lines').forEach((lines) => (lines.scrollTop = lines.scrollHeight));
            play('click');
          });
        later(3000, finish);
      } else if (kind === 'wait') later(3200, finish);
      else if (kind === 'off') {
        over.replaceChildren(h('i', { class: 'desk-line' }));
        over.hidden = false;
        play('power');
        later(2400, finish);
      } else {
        const text = h('div', { class: 'desk-boot' });
        over.replaceChildren(text);
        over.hidden = false;
        play('boot');
        data.boot.forEach((id, i) => later(500 + i * 620, () => text.append(h('p', {}, gt(game, id)))));
        const rows = 500 + data.boot.length * 620;
        later(rows, () => text.append(h('div', { class: 'desk-load' }, h('i'))));
        later(rows + 2600, finish);
      }
      return { finish, cancel: stop };
    },
  };
}
