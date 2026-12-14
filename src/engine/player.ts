// The tape player: draws one game and runs its script. All rules live in core.ts;
// this file only stages them (scene, caption, choices, keypad, clock, endings).
import { h, icon } from '../dom';
import { asset } from '../games';
import { gt, lang, setLang, t } from '../i18n';
import { clearSave, loadProgress, loadSave, prefs, saveProgress, setPref, writeSave, type TextSpeed } from '../prefs';
import { play, startBed, stopBed } from './audio';
import { applyInstant, formatClock, keyItems, missedDeadline, newState, pickRule, tally, test, verdict, visibleHotspots } from './core';
import { type, type Typing } from './typewriter';
import type { EndingId, Game, Puzzle, State, Step } from './types';

type Mode = 'explore' | 'say' | 'choice' | 'puzzle' | 'end';
const LOG_LIMIT = 150;
const TICK_MS = 200;

export function mountPlayer(root: HTMLElement, game: Game, fresh: boolean): () => void {
  const progress = loadProgress(game.id);
  const seen = new Set(progress.seen);
  let state: State = (!fresh && loadSave(game.id, game.rev)) || newState(game);
  if (fresh) clearSave(game.id);

  let mode: Mode = 'explore';
  let typing: Typing | null = null;
  let lineTimer = 0;
  let auto = false;
  let skip = false;
  let entry = '';
  let lastHotspot = '';
  let keyboard = false;
  let sinceSave = 0;

  // ---- frame -------------------------------------------------------------
  const art = h('img', { class: 'art', alt: '', draggable: 'false' });
  const hotspots = h('div', { class: 'hotspots' });
  const dark = h('div', { class: 'dark' });
  const osdState = h('span', { class: 'osd osd-tl' });
  const osdClock = h('span', { class: 'osd osd-tr', role: 'timer', 'aria-live': 'off' });
  const osdPlace = h('span', { class: 'osd osd-bl' });
  const notice = h('p', { class: 'notice', role: 'status', hidden: true });
  const toast = h('p', { class: 'toast', role: 'status' });
  const who = h('p', { class: 'caption-who' });
  const line = h('p', { class: 'caption-text' });
  const caption = h('div', { class: 'caption', hidden: true }, who, line, h('span', { class: 'caption-next', 'aria-hidden': 'true' }, '▼'));
  const choices = h('div', { class: 'choices', hidden: true });
  const puzzleBox = h('div', { class: 'puzzle', hidden: true });
  const ending = h('div', { class: 'ending', hidden: true });
  const stage = h(
    'div',
    { class: 'stage' },
    art,
    dark,
    hotspots,
    h('div', { class: 'fx fx-noise' }),
    h('div', { class: 'fx fx-scan' }),
    h('div', { class: 'fx fx-vignette' }),
    osdState,
    osdClock,
    osdPlace,
    notice,
    toast,
    caption,
    choices,
    puzzleBox,
    ending,
  );

  const toggle = (key: 'play.auto' | 'play.skip' | 'play.scan', on: () => void, title?: string) =>
    h('button', { class: 'deck-btn', type: 'button', 'aria-pressed': 'false', title, onclick: on }, t(key));
  const autoBtn = toggle('play.auto', () => setAuto(!auto));
  const skipBtn = toggle('play.skip', () => setSkip(!skip));
  const scanBtn = toggle('play.scan', scan, t('play.scanHint'));
  const deck = h(
    'header',
    { class: 'deck' },
    h('button', { class: 'deck-btn deck-menu', type: 'button', onclick: () => openMenu() }, '❚❚ ', t('play.menu')),
    h('p', { class: 'deck-title' }, h('span', {}, t('card.tape', { n: pad(game.tapeNo) })), gt(game, game.title)),
    h('div', { class: 'deck-tools' }, h('button', { class: 'deck-btn', type: 'button', onclick: openLog }, t('play.log')), autoBtn, skipBtn, scanBtn),
  );

  const slots = h('ul', { class: 'tray-slots' });
  const detail = h('p', { class: 'tray-detail', 'aria-live': 'polite' });
  const tray = h('footer', { class: 'tray' }, h('p', { class: 'tray-label' }, t('play.tray')), slots, detail);

  const menu = h('dialog', { class: 'sheet' });
  const logSheet = h('dialog', { class: 'sheet sheet-log' });
  const el = h('main', { class: 'player' }, deck, stage, tray, menu, logSheet);
  root.replaceChildren(el);

  // ---- drawing -----------------------------------------------------------
  const scene = () => game.scenes.find((s) => s.id === state.scene)!;
  const hasLight = () => !game.light || state.items.includes(game.light);

  function setMode(next: Mode) {
    mode = next;
    stage.dataset.mode = next;
    hotspots.inert = next !== 'explore';
    caption.hidden = next !== 'say';
    choices.hidden = next !== 'choice';
    puzzleBox.hidden = next !== 'puzzle';
    deck.querySelector<HTMLElement>('.deck-tools')!.inert = next === 'end';
    drawClock();
  }

  function drawScene() {
    const sc = scene();
    const src = asset(game, sc.art);
    if (art.getAttribute('src') !== src) art.src = src;
    stage.classList.toggle('lit', hasLight());
    osdPlace.textContent = gt(game, sc.name);
    const buttons = visibleHotspots(game, state).map((spot) => {
      const [x, y, w, hgt] = spot.at;
      const name = gt(game, spot.name);
      return h('button', {
        class: 'hotspot',
        type: 'button',
        'aria-label': name,
        'data-id': spot.id,
        style: `left:${x}%;top:${y}%;width:${w}%;height:${hgt}%`,
        onpointerenter: () => (osdPlace.textContent = name),
        onpointerleave: () => (osdPlace.textContent = gt(game, sc.name)),
        onfocus: () => (osdPlace.textContent = name),
        onblur: () => (osdPlace.textContent = gt(game, sc.name)),
        onclick: () => {
          lastHotspot = spot.id;
          play('click');
          run(pickRule(spot, state));
        },
      });
    });
    const exits = sc.exits.map((exit) => {
      const name = gt(game, game.scenes.find((s) => s.id === exit.to)!.name);
      return h(
        'button',
        { class: `exit exit-${exit.side}`, type: 'button', 'aria-label': t('play.goto', { name }), title: t('play.goto', { name }), onclick: () => run([{ go: exit.to }]) },
        exit.side === 'left' ? '◀' : '▶',
      );
    });
    hotspots.replaceChildren(...buttons, ...exits);
    if (keyboard && mode === 'explore' && lastHotspot) {
      hotspots.querySelector<HTMLElement>(`[data-id="${lastHotspot}"]`)?.focus();
    }
  }

  function drawTray() {
    const keys = keyItems(game);
    const held = game.items.filter((i) => state.items.includes(i.id));
    const cells = held.map((item) =>
      h(
        'li',
        {},
        h(
          'button',
          {
            class: 'slot',
            type: 'button',
            'aria-label': gt(game, item.name),
            title: gt(game, item.name),
            onclick: () => (detail.textContent = `${gt(game, item.name)}: ${gt(game, item.desc)}`),
          },
          icon(item.icon),
        ),
      ),
    );
    const missing = Math.max(0, keys.length - held.filter((i) => i.key).length);
    for (let i = 0; i < missing; i++) cells.push(h('li', {}, h('span', { class: 'slot slot-empty' })));
    slots.replaceChildren(...cells);
    if (!held.length) detail.textContent = t('play.empty');
    else if (detail.textContent === t('play.empty')) detail.textContent = '';
  }

  const clockRuns = () => (mode === 'explore' || mode === 'puzzle') && !menu.open && !logSheet.open;

  function drawClock() {
    osdClock.textContent = formatClock(state.clock);
    osdState.textContent = mode === 'end' ? '■ STOP' : clockRuns() ? '▶ PLAY' : '❚❚ PAUSE';
    const pending = game.deadlines.find((d) => state.clock >= d.at - d.warn && state.clock < d.at && !test(d.unless, state));
    notice.hidden = !pending || mode === 'end';
    if (pending) {
      notice.textContent = `${gt(game, pending.notice)}  −${formatClock(pending.at - state.clock).slice(3)}`;
      if (!state.warned.includes(pending.id)) {
        state.warned.push(pending.id);
        play('static');
      }
    }
  }

  let toastTimer = 0;
  function showToast(message: string) {
    toast.textContent = message;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('on'), 2600);
  }

  let scanTimer = 0;
  function scan() {
    stage.classList.add('scanning');
    play('static');
    clearTimeout(scanTimer);
    scanTimer = window.setTimeout(() => stage.classList.remove('scanning'), 1800);
  }

  // ---- script ------------------------------------------------------------
  const save = () => mode !== 'end' && writeSave(game.id, state);

  function run(steps: Step[]) {
    if (mode !== 'explore') return;
    state.queue.unshift(...steps);
    pump();
  }

  /** Runs the queue until something needs the player: a line, a choice, a puzzle or the end. */
  function pump() {
    clearTimeout(lineTimer);
    typing?.cancel();
    typing = null;
    let step: Step | undefined;
    while ((step = state.queue[0])) {
      if ('say' in step) return showLine(step);
      if ('choice' in step) return showChoice(step);
      if ('end' in step) return finish(verdict(game, state));
      if ('puzzle' in step) {
        const id = step.puzzle;
        if (!state.solved.includes(id)) return showPuzzle(game.puzzles.find((p) => p.id === id)!);
      } else {
        if ('give' in step && !state.items.includes(step.give)) {
          const given = step.give;
          const item = game.items.find((i) => i.id === given)!;
          showToast(t('play.took', { name: gt(game, item.name) }));
          play('pick');
        }
        if ('sfx' in step) play(step.sfx);
        applyInstant(step, state);
      }
      state.queue.shift();
    }
    setSkip(false);
    setMode('explore');
    drawScene();
    drawTray();
    save();
  }

  function showLine(step: Extract<Step, { say: string }>) {
    setMode('say');
    drawScene();
    drawTray();
    save();
    const speaker = step.who ? gt(game, step.who) : '';
    const text = gt(game, step.say);
    entry = `${step.who ?? ''}|${step.say}`;
    if (state.log.at(-1) !== entry) {
      state.log.push(entry);
      if (state.log.length > LOG_LIMIT) state.log.shift();
    }
    const wasSeen = seen.has(step.say);
    if (!wasSeen) {
      seen.add(step.say);
      saveProgress(game.id, { ...progress, seen: [...seen] });
      setSkip(false); // skip only ever runs through text that was read before
    }
    who.textContent = speaker;
    who.hidden = !speaker;
    caption.classList.toggle('caption-broadcast', !!step.who);
    typing = type(line, text, () => {
      caption.classList.add('ready');
      if (skip) lineTimer = window.setTimeout(advance, 90);
      else if (auto) lineTimer = window.setTimeout(advance, 1100 + text.length * 55);
    });
    caption.classList.toggle('ready', typing.done);
    if (skip) typing.finish();
  }

  function advance() {
    if (mode !== 'say') return;
    if (typing && !typing.done) return typing.finish();
    state.queue.shift();
    pump();
  }

  function showChoice(step: Extract<Step, { choice: unknown }>) {
    setSkip(false);
    setMode('choice');
    save();
    const buttons = step.choice.map((option) =>
      h(
        'button',
        {
          class: 'choice',
          type: 'button',
          onclick: () => {
            play('click');
            state.queue.shift();
            state.queue.unshift(...structuredClone(option.then));
            pump();
          },
        },
        gt(game, option.text),
      ),
    );
    choices.replaceChildren(...buttons);
    if (keyboard) buttons[0]?.focus();
  }

  let typed = '';
  let activePuzzle: Puzzle | null = null;
  function showPuzzle(puzzle: Puzzle) {
    setSkip(false);
    activePuzzle = puzzle;
    typed = '';
    setMode('puzzle');
    save();
    const cells = h('p', { class: 'code', 'aria-live': 'polite' });
    const message = h('p', { class: 'puzzle-msg', role: 'status' });
    const key = (label: string, fn: () => void, cls = '') => h('button', { class: `key ${cls}`, type: 'button', onclick: fn }, label);
    const pad = h('div', { class: 'keys' });
    for (const d of '123456789') pad.append(key(d, () => press(d)));
    pad.append(key('⌫', () => press('back'), 'key-wide'), key('0', () => press('0')), key('OK', () => press('enter'), 'key-wide'));
    (pad.children[9] as HTMLElement).setAttribute('aria-label', t('puzzle.clear'));
    (pad.children[11] as HTMLElement).setAttribute('aria-label', t('puzzle.enter'));
    puzzleBox.replaceChildren(
      h('p', { class: 'puzzle-name' }, gt(game, puzzle.name)),
      h('p', { class: 'puzzle-prompt' }, gt(game, puzzle.prompt)),
      cells,
      pad,
      message,
      h('button', { class: 'puzzle-leave', type: 'button', onclick: leavePuzzle }, t('puzzle.leave')),
    );
    drawCode();
    if (keyboard) (pad.children[0] as HTMLElement).focus();
  }

  function drawCode() {
    const cells = puzzleBox.querySelector('.code');
    if (!cells || !activePuzzle) return;
    cells.textContent = typed.padEnd(activePuzzle.answer.length, '–').split('').join(' ');
  }

  function press(what: string) {
    const puzzle = activePuzzle;
    if (mode !== 'puzzle' || !puzzle) return;
    if (what === 'back') typed = typed.slice(0, -1);
    else if (what === 'enter') {
      if (typed.length < puzzle.answer.length) return;
      if (typed === puzzle.answer) {
        state.solved.push(puzzle.id);
        state.queue.shift();
        state.queue.unshift(...structuredClone(puzzle.solved));
        activePuzzle = null;
        return pump();
      }
      typed = '';
      state.clock += puzzle.penalty;
      play('wrong');
      puzzleBox.classList.remove('shake');
      void puzzleBox.offsetWidth;
      puzzleBox.classList.add('shake');
      puzzleBox.querySelector('.puzzle-msg')!.textContent = t('puzzle.wrong', { n: puzzle.penalty });
      drawClock();
    } else if (typed.length < puzzle.answer.length) {
      typed += what;
      play('click');
    }
    drawCode();
  }

  function leavePuzzle() {
    if (mode !== 'puzzle') return;
    activePuzzle = null;
    state.queue.shift();
    pump();
  }

  // ---- endings -----------------------------------------------------------
  function finish(kind: EndingId) {
    const stats = tally(game, state);
    const stoppedAt = formatClock(state.clock).slice(0, 5);
    setMode('end');
    clearSave(game.id);
    if (!progress.endings.includes(kind)) progress.endings.push(kind);
    saveProgress(game.id, { endings: progress.endings, seen: [...seen] });
    play(kind === 'good' || kind === 'normal' ? 'static' : 'sting');

    const data = game.endings[kind];
    const lines = h('div', { class: 'ending-lines' });
    const after = h(
      'div',
      { class: 'ending-after', hidden: true },
      h('p', { class: 'ending-tally' }, t('end.tally', { ...stats, time: stoppedAt })),
      h(
        'div',
        { class: 'ending-actions' },
        h('button', { class: 'btn btn-primary', type: 'button', onclick: restart }, '◀◀ ', t('end.again')),
        h('a', { class: 'btn', href: `#/tape/${game.id}` }, '⏏ ', t('end.eject')),
      ),
    );
    ending.dataset.kind = kind;
    ending.replaceChildren(h('p', { class: 'ending-kind' }, t(`end.${kind}`)), h('h2', { class: 'ending-title' }, gt(game, data.title)), lines, after);
    ending.hidden = false;

    let index = 0;
    const next = () => {
      if (mode !== 'end') return;
      if (index >= data.lines.length) {
        after.hidden = false;
        if (keyboard) after.querySelector<HTMLElement>('button')?.focus();
        return;
      }
      const p = h('p');
      lines.append(p);
      typing = type(p, gt(game, data.lines[index++]), () => (lineTimer = window.setTimeout(next, 900)));
    };
    lineTimer = window.setTimeout(next, 1200);
  }

  function restart() {
    clearTimeout(lineTimer);
    typing?.cancel();
    clearSave(game.id);
    state = newState(game);
    ending.hidden = true;
    lastHotspot = '';
    detail.textContent = '';
    menu.close();
    pump();
  }

  // ---- reader tools ------------------------------------------------------
  function setAuto(on: boolean) {
    auto = on;
    autoBtn.setAttribute('aria-pressed', String(on));
    if (on && mode === 'say' && typing?.done) lineTimer = window.setTimeout(advance, 600);
    if (!on && !skip) clearTimeout(lineTimer);
  }

  function setSkip(on: boolean) {
    if (skip === on) return;
    skip = on;
    skipBtn.setAttribute('aria-pressed', String(on));
    if (on && mode === 'say') {
      // The line on screen was just marked read, so skip starts by moving past it.
      clearTimeout(lineTimer);
      if (typing && !typing.done) typing.finish(); // its done-callback schedules the advance
      else lineTimer = window.setTimeout(advance, 90);
    }
  }

  function openLog() {
    const rows = state.log.map((row) => {
      const [speaker, id] = row.split('|');
      return h('li', {}, speaker ? h('b', {}, gt(game, speaker)) : null, gt(game, id));
    });
    logSheet.replaceChildren(
      h('h2', {}, t('play.log')),
      rows.length ? h('ol', { class: 'log' }, ...rows) : h('p', {}, t('play.logEmpty')),
      h('button', { class: 'btn', type: 'button', onclick: () => logSheet.close() }, t('play.close')),
    );
    logSheet.showModal();
    logSheet.querySelector('.log')?.lastElementChild?.scrollIntoView();
    drawClock();
  }

  function openMenu() {
    const group = <T extends string>(label: string, options: [T, string][], current: T, pick: (value: T) => void) =>
      h(
        'div',
        { class: 'field', role: 'group', 'aria-label': label },
        h('span', { class: 'field-label' }, label),
        h(
          'div',
          { class: 'seg' },
          ...options.map(([value, text]) =>
            h('button', { type: 'button', 'aria-pressed': String(value === current), onclick: () => (pick(value), openMenu()) }, text),
          ),
        ),
      );
    menu.replaceChildren(
      h('h2', {}, t('play.paused')),
      h('button', { class: 'btn btn-primary', type: 'button', onclick: () => menu.close() }, '▶ ', t('play.resume')),
      group<TextSpeed>(t('play.textSpeed'), [['slow', t('play.slow')], ['fast', t('play.fast')], ['instant', t('play.instant')]], prefs.textSpeed, (v) => setPref('textSpeed', v)),
      group(t('play.sound'), [['on', t('play.on')], ['off', t('play.off')]], prefs.sound ? 'on' : 'off', (v) => {
        setPref('sound', v === 'on');
        if (prefs.sound) startBed();
        else stopBed();
      }),
      group(t('site.lang'), [['en', 'English'], ['th', 'ไทย']], lang(), (v) => (save(), setLang(v))),
      h('button', { class: 'btn', type: 'button', onclick: restart }, '◀◀ ', t('play.restart')),
      h('a', { class: 'btn', href: `#/tape/${game.id}` }, '⏏ ', t('play.quit')),
    );
    if (!menu.open) menu.showModal();
    drawClock();
  }

  // ---- input and time ----------------------------------------------------
  const onStageClick = (e: MouseEvent) => {
    startBed();
    if ((e.target as Element).closest('button, a, .puzzle')) return;
    if (mode === 'say') advance();
    else if (mode === 'end' && typing && !typing.done) typing.finish();
  };
  const onMove = (e: PointerEvent) => {
    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--mx', `${((e.clientX - box.left) / box.width) * 100}%`);
    stage.style.setProperty('--my', `${((e.clientY - box.top) / box.height) * 100}%`);
  };
  const onKey = (e: KeyboardEvent) => {
    keyboard = true;
    if (menu.open || logSheet.open) return;
    const onButton = (e.target as Element).closest?.('button, a');
    if (e.key === 'Escape') {
      if (mode === 'puzzle') leavePuzzle();
      else if (mode !== 'end') openMenu();
    } else if (mode === 'say' && (e.key === ' ' || e.key === 'Enter') && !onButton) {
      e.preventDefault();
      advance();
    } else if (mode === 'puzzle') {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('back');
      else if (e.key === 'Enter' && !onButton) press('enter');
    } else if (mode === 'explore') {
      const side = e.key === 'ArrowLeft' ? 'left' : e.key === 'ArrowRight' ? 'right' : null;
      const exit = side && scene().exits.find((x) => x.side === side);
      if (exit) run([{ go: exit.to }]);
      else if (e.key.toLowerCase() === 'h') scan();
    }
  };
  const onPointer = () => (keyboard = false);
  const onSheetClose = () => drawClock();

  stage.addEventListener('click', onStageClick);
  stage.addEventListener('pointermove', onMove);
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', onPointer);
  menu.addEventListener('close', onSheetClose);
  logSheet.addEventListener('close', onSheetClose);

  let last = performance.now();
  const ticker = window.setInterval(() => {
    const now = performance.now();
    const dt = Math.min(1, (now - last) / 1000);
    last = now;
    if (!clockRuns() || document.hidden) return;
    state.clock += dt * game.clock.scale;
    drawClock();
    if (missedDeadline(game, state)) return finish('gameover');
    if (state.clock >= game.clock.end) return finish(verdict(game, state));
    if ((sinceSave += dt) > 5) {
      sinceSave = 0;
      save();
    }
  }, TICK_MS);

  pump();

  return () => {
    save();
    clearInterval(ticker);
    clearTimeout(lineTimer);
    clearTimeout(toastTimer);
    clearTimeout(scanTimer);
    typing?.cancel();
    stopBed();
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('pointerdown', onPointer);
  };
}

const pad = (n: number) => String(n).padStart(2, '0');
