// The tape player: draws one game and runs its script. All rules live in core.ts;
// this file only stages them (scene, caption, choices, keypad, clock, endings).
import { h, icon } from '../dom';
import { asset } from '../games';
import { gt, lang, setLang, t } from '../i18n';
import { clearSave, loadProgress, loadSave, prefs, saveProgress, setPref, writeSave, type TextSpeed } from '../prefs';
import { hush, play, setBedLevel, setMusic, speak, startBed, stopBed, useSounds } from './audio';
import { applyInstant, branch, byNight, clockStands, forcedSteps, formatClock, keyItems, missedDeadline, newState, openOptions, pickRule, rewind, sceneArt, shuffled, sleep, tally, test, verdict, visibleHotspots } from './core';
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

  const url = ([file, volume]: [string, number]): [string, number] => [asset(game, file), volume];
  useSounds(game.audio ? { bed: game.audio.bed?.map(url), sfx: Object.fromEntries(Object.entries(game.audio.sfx ?? {}).map(([k, v]) => [k, url(v)])) } : null);

  /** Says a line aloud if the game has it recorded; `key` is "who|textId". */
  const voice = (key: string): Promise<void> => {
    const line = game.audio?.voice?.[key];
    if (!line || skip) return (hush(), Promise.resolve());
    return speak(asset(game, `${line[0]}-${lang()}.mp3`), line[1]);
  };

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
  const cg = h('img', { class: 'cg', alt: '', draggable: 'false', hidden: true });
  const sprite = h('img', { class: 'sprite', alt: '', draggable: 'false', hidden: true });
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
    cg,
    sprite,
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

  const toggle = (key: 'play.auto' | 'play.skip', on: () => void) =>
    h('button', { class: 'deck-btn', type: 'button', 'aria-pressed': 'false', onclick: on }, t(key));
  const autoBtn = toggle('play.auto', () => setAuto(!auto));
  const skipBtn = toggle('play.skip', () => setSkip(!skip));
  const deck = h(
    'header',
    { class: 'deck' },
    h('button', { class: 'deck-btn deck-menu', type: 'button', onclick: () => openMenu() }, '❚❚ ', t('play.menu')),
    h('p', { class: 'deck-title' }, h('span', {}, t('card.tape', { n: pad(game.tapeNo) })), gt(game, game.title)),
    h('div', { class: 'deck-tools' }, h('button', { class: 'deck-btn', type: 'button', onclick: openLog }, t('play.log')), autoBtn, skipBtn),
  );

  const slots = h('ul', { class: 'tray-slots' });
  const detail = h('p', { class: 'tray-detail', 'aria-live': 'polite' });
  const tray = h('footer', { class: 'tray' }, h('p', { class: 'tray-label' }, t('play.tray')), slots, detail);

  const menu = h('dialog', { class: 'sheet' });
  const logSheet = h('dialog', { class: 'sheet sheet-log' });
  const el = h('main', { class: 'player' }, deck, stage, tray, menu, logSheet);
  root.replaceChildren(el);
  if (game.theme) for (const [part, colour] of Object.entries(game.theme)) stage.style.setProperty(`--vn-${part}`, colour);

  // ---- drawing -----------------------------------------------------------
  const scene = () => game.scenes.find((s) => s.id === state.scene)!;
  const hasLight = () => !game.light || state.items.includes(game.light);
  stage.classList.toggle('bright', !game.light);
  const nightLabel = () => {
    const own = game.nights?.labels?.[state.night - 1];
    return own ? gt(game, own) : t('play.night', { n: state.night });
  };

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
    cg.hidden = !state.cg;
    stage.classList.toggle('has-cg', !!state.cg);
    if (state.cg) {
      const picture = asset(game, state.cg);
      if (cg.getAttribute('src') !== picture) cg.src = picture;
    }
    const src = asset(game, sceneArt(sc, state));
    if (art.getAttribute('src') !== src) art.src = src;
    setMusic(sc.music ? asset(game, byNight(sc.music, state)) : null, game.audio?.music);
    setBedLevel(sc.bed ?? 1);
    stage.classList.toggle('lit', hasLight());
    osdPlace.textContent = gt(game, sc.name);
    const buttons = visibleHotspots(game, state).map((spot) => {
      const [x, y, w, hgt] = spot.at;
      const name = gt(game, spot.name);
      const picture = spot.art ? h('img', { class: 'hotspot-art', alt: '', draggable: 'false', src: asset(game, byNight(spot.art, state)) }) : null;
      return h(
        'button',
        {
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
        },
        picture,
      );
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
            onclick: () => (detail.textContent = `${gt(game, item.name)}: ${gt(game, byNight(item.desc, state))}`),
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

  const clockRuns = () => mode === 'explore' && !menu.open && !logSheet.open;

  osdClock.hidden = !game.clock;

  function drawClock() {
    if (game.clock) osdClock.textContent = formatClock(state.clock);
    osdState.textContent = game.nights && mode !== 'end' ? nightLabel() : '';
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

  // ---- script ------------------------------------------------------------
  const save = () => mode !== 'end' && writeSave(game.id, state);

  function run(steps: Step[]) {
    if (mode !== 'explore') return;
    state.queue.unshift(...steps);
    pump();
  }

  /** Fetches the pictures of the script ahead, choices and puzzles included, so none of them comes up late. */
  const fetched = new Map<string, HTMLImageElement>();
  function fetchAhead(steps: Step[]) {
    for (const step of steps) {
      if ('choice' in step) step.choice.forEach((o) => fetchAhead(o.then));
      if ('when' in step) [step.then, step.else ?? []].forEach(fetchAhead);
      const puzzle = 'puzzle' in step ? game.puzzles.find((p) => p.id === step.puzzle) : undefined;
      const file = 'cg' in step ? step.cg : puzzle?.kind === 'pieces' ? puzzle.art : null;
      if (!file || fetched.has(file)) continue;
      const image = new Image();
      image.src = asset(game, file);
      fetched.set(file, image);
    }
  }

  /** Runs the queue until something needs the player: a line, a choice, a puzzle or the end. */
  function pump() {
    clearTimeout(lineTimer);
    typing?.cancel();
    typing = null;
    hush();
    fetchAhead(state.queue);
    let step: Step | undefined;
    while ((step = state.queue[0])) {
      if ('say' in step) return showLine(step);
      if ('choice' in step) return showChoice(step);
      if ('when' in step) {
        state.queue.splice(0, 1, ...branch(step, state));
        continue;
      }
      if ('end' in step) return finish(step.end === 'gameover' ? 'gameover' : verdict(game, state));
      if ('sleep' in step) {
        if (!sleep(game, state)) return finish('gameover');
        play('static');
        showToast(nightLabel());
        sprite.hidden = true;
        continue; // the queue is now the next night's opening
      }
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
        if ('cg' in step && step.clear) sprite.hidden = true;
        applyInstant(step, state);
      }
      state.queue.shift();
    }
    setSkip(false);
    sprite.hidden = true;
    state.cg = null;
    stage.classList.remove('talking');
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
    // The speaker stands in front of the scene; narration in between leaves them there, dimmed.
    const pose = step.who && game.cast?.[step.who];
    if (pose) {
      const src = asset(game, byNight(pose, state));
      if (sprite.getAttribute('src') !== src) sprite.src = src;
      sprite.hidden = false;
    }
    sprite.classList.toggle('aside', !pose);
    stage.classList.toggle('talking', !sprite.hidden);
    who.textContent = speaker;
    who.hidden = !speaker;
    caption.classList.toggle('caption-broadcast', !!step.who);
    const spoken = voice(entry);
    const shown = step;
    typing = type(line, text, () => {
      caption.classList.add('ready');
      if (skip) lineTimer = window.setTimeout(advance, 90);
      else if (auto) lineTimer = window.setTimeout(() => void spoken.then(() => auto && state.queue[0] === shown && advance()), 1100 + text.length * 55);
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
    const buttons = openOptions(step.choice, state).map((option) =>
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
    puzzleBox.dataset.kind = puzzle.kind;
    const message = h('p', { class: 'puzzle-msg', role: 'status' });
    const head = [h('p', { class: 'puzzle-name' }, gt(game, puzzle.name)), h('p', { class: 'puzzle-prompt' }, gt(game, puzzle.prompt))];
    const leave = h('button', { class: 'puzzle-leave', type: 'button', onclick: leavePuzzle }, t('puzzle.leave'));
    if (puzzle.kind === 'pieces') return showPieces(puzzle, head, message, leave);
    if (puzzle.kind === 'order') return showOrder(puzzle, head, message, leave);
    const cells = h('p', { class: 'code', 'aria-live': 'polite' });
    const key = (label: string, fn: () => void, cls = '') => h('button', { class: `key ${cls}`, type: 'button', onclick: fn }, label);
    const pad = h('div', { class: 'keys' });
    for (const d of '123456789') pad.append(key(d, () => press(d)));
    pad.append(key('⌫', () => press('back'), 'key-wide'), key('0', () => press('0')), key('OK', () => press('enter'), 'key-wide'));
    (pad.children[9] as HTMLElement).setAttribute('aria-label', t('puzzle.clear'));
    (pad.children[11] as HTMLElement).setAttribute('aria-label', t('puzzle.enter'));
    puzzleBox.replaceChildren(...head, cells, pad, message, leave);
    drawCode();
    if (keyboard) (pad.children[0] as HTMLElement).focus();
  }

  function solve(puzzle: Puzzle) {
    state.solved.push(puzzle.id);
    state.queue.shift();
    state.queue.unshift(...structuredClone(puzzle.solved));
    activePuzzle = null;
    pump();
  }

  function wrong(remark?: string) {
    play('wrong');
    puzzleBox.classList.remove('shake');
    void puzzleBox.offsetWidth;
    puzzleBox.classList.add('shake');
    puzzleBox.querySelector('.puzzle-msg')!.textContent = remark ? gt(game, remark) : t('puzzle.wrong');
    drawClock();
  }

  /** Tiles of one picture; pick two to swap. Whole picture = solved. */
  function showPieces(puzzle: Extract<Puzzle, { kind: 'pieces' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    const count = puzzle.cols * puzzle.rows;
    const order = shuffled(count, puzzle.id.length + count);
    const src = asset(game, puzzle.art);
    let picked = -1;
    const grid = h('div', { class: 'pieces', style: `grid-template-columns:repeat(${puzzle.cols},1fr)` });
    const draw = (focus = -1) => {
      grid.replaceChildren(
        ...order.map((piece, slot) => {
          const x = puzzle.cols > 1 ? ((piece % puzzle.cols) / (puzzle.cols - 1)) * 100 : 0;
          const y = puzzle.rows > 1 ? (Math.floor(piece / puzzle.cols) / (puzzle.rows - 1)) * 100 : 0;
          return h('button', {
            class: 'piece',
            type: 'button',
            'aria-label': t('puzzle.piece', { n: piece + 1, slot: slot + 1 }),
            'aria-pressed': String(slot === picked),
            style: `background-image:url("${src}");background-size:${puzzle.cols * 100}% ${puzzle.rows * 100}%;background-position:${x}% ${y}%`,
            onclick: () => tap(slot),
          });
        }),
      );
      if (focus >= 0 && keyboard) (grid.children[focus] as HTMLElement).focus();
    };
    const tap = (slot: number) => {
      play('click');
      if (picked < 0) picked = slot;
      else {
        [order[picked], order[slot]] = [order[slot], order[picked]];
        picked = -1;
        if (order.every((v, i) => v === i)) return solve(puzzle);
      }
      draw(slot);
    };
    message.textContent = '';
    puzzleBox.replaceChildren(...head, grid, h('p', { class: 'puzzle-hint' }, t('puzzle.swap')), message, leave);
    draw(0);
  }

  /** Text cards to put in order with the arrows, then confirm. */
  function showOrder(puzzle: Extract<Puzzle, { kind: 'order' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    const order = shuffled(puzzle.cards.length, puzzle.id.length + puzzle.cards.length);
    const list = h('ol', { class: 'cards' });
    const draw = (focus?: [number, 'up' | 'down']) => {
      list.replaceChildren(
        ...order.map((card, row) =>
          h(
            'li',
            { class: 'card-row' },
            h('p', {}, gt(game, puzzle.cards[card])),
            h('button', { class: 'key', type: 'button', 'data-move': 'up', disabled: row === 0, 'aria-label': t('puzzle.up'), onclick: () => move(row, -1) }, '▲'),
            h('button', { class: 'key', type: 'button', 'data-move': 'down', disabled: row === order.length - 1, 'aria-label': t('puzzle.down'), onclick: () => move(row, 1) }, '▼'),
          ),
        ),
      );
      if (focus && keyboard) {
        const row = list.children[focus[0]];
        (row.querySelector<HTMLButtonElement>(`[data-move="${focus[1]}"]:not(:disabled)`) ?? row.querySelector<HTMLButtonElement>('button:not(:disabled)'))?.focus();
      }
    };
    const move = (row: number, by: number) => {
      play('click');
      [order[row], order[row + by]] = [order[row + by], order[row]];
      draw([row + by, by < 0 ? 'up' : 'down']);
    };
    const ok = h('button', { class: 'key key-ok', type: 'button', onclick: () => (order.every((v, i) => v === i) ? solve(puzzle) : wrong()) }, t('puzzle.enter'));
    puzzleBox.replaceChildren(...head, list, ok, message, leave);
    draw();
    if (keyboard) list.querySelector<HTMLElement>('button:not(:disabled)')?.focus();
  }

  function drawCode() {
    const cells = puzzleBox.querySelector('.code');
    if (!cells || activePuzzle?.kind !== 'code') return;
    cells.textContent = typed.padEnd(activePuzzle.answer.length, '–').split('').join(' ');
  }

  function press(what: string) {
    const puzzle = activePuzzle;
    if (mode !== 'puzzle' || puzzle?.kind !== 'code') return;
    if (what === 'back') typed = typed.slice(0, -1);
    else if (what === 'enter') {
      if (typed.length < puzzle.answer.length) return;
      if (typed === puzzle.answer) return solve(puzzle);
      const remark = puzzle.near?.[typed];
      typed = '';
      wrong(remark);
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
    sprite.hidden = true;
    const again = kind === 'gameover' && rewind(state);
    if (again) writeSave(game.id, state); // ejecting here keeps the place too
    else clearSave(game.id);
    if (!progress.endings.includes(kind)) progress.endings.push(kind);
    saveProgress(game.id, { endings: progress.endings, seen: [...seen] });
    play(kind === 'good' || kind === 'normal' ? 'static' : 'sting');

    const data = game.endings[kind];
    const lines = h('div', { class: 'ending-lines' });
    const after = h(
      'div',
      { class: 'ending-after', hidden: true },
      h('p', { class: 'ending-tally' }, game.clock ? t('end.tally', { ...stats, time: stoppedAt }) : t('end.tallyFree', stats)),
      h(
        'div',
        { class: 'ending-actions' },
        again && h('button', { class: 'btn btn-primary', type: 'button', onclick: resume }, '◀ ', game.retry ? gt(game, game.retry) : t('end.retry')),
        h('button', { class: again ? 'btn' : 'btn btn-primary', type: 'button', onclick: restart }, '◀◀ ', t('end.again')),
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
      const id = data.lines[index++];
      const spoken = voice(`|${id}`);
      typing = type(p, gt(game, id), () => (lineTimer = window.setTimeout(() => void spoken.then(next), 900)));
    };
    lineTimer = window.setTimeout(next, 1200);
  }

  function restart() {
    clearSave(game.id);
    state = newState(game);
    resume();
  }

  /** Plays on from `state`, whatever was on screen. */
  function resume() {
    clearTimeout(lineTimer);
    typing?.cancel();
    hush();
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
        else (stopBed(), hush());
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
    if (!game.clock || !clockRuns() || document.hidden || clockStands(game, state)) return;
    state.clock += dt * game.clock.scale;
    drawClock();
    if (missedDeadline(game, state)) return finish('gameover');
    if (state.clock >= game.clock.end) {
      if (!game.nights) return finish(verdict(game, state));
      // Time is up: the night closes itself, whatever was open.
      activePuzzle = null;
      state.queue = [...forcedSteps(game, state), { sleep: true }];
      return pump();
    }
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
    typing?.cancel();
    hush();
    setMusic(null);
    stopBed();
    useSounds(null);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('pointerdown', onPointer);
  };
}

const pad = (n: number) => String(n).padStart(2, '0');
