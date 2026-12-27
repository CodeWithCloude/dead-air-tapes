// The tape player: draws one game and runs its script. All rules live in core.ts;
// this file only stages them (scene, caption, choices, keypad, clock, endings).
import { h, icon } from '../dom';
import { asset, tapeLabel } from '../games';
import { gt, lang, setLang, t } from '../i18n';
import { clearSave, loadProgress, loadSave, prefs, saveProgress, setPref, writeSave, type TextSpeed } from '../prefs';
import { hush, play, setBedLevel, setMusic, speak, startBed, stopBed, useSounds } from './audio';
import { applyInstant, branch, byNight, clockStands, endingOf, forcedSteps, formatClock, keyItems, missedDeadline, newState, nextRoute, openOptions, pickRule, rewind, sceneArt, shuffled, sleep, stalkChance, tally, test, verdict, visibleHotspots } from './core';
import { mountDesk } from './desk';
import { showSpot } from './spot';
import { showScope } from './scope';
import { showSweep } from './sweep';
import { type, type Typing } from './typewriter';
import type { EndingId, Game, Puzzle, QteKind, State, Step } from './types';

type Mode = 'explore' | 'say' | 'choice' | 'puzzle' | 'qte' | 'cut' | 'chat' | 'end';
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
  /** Seconds left of the stalker's sign, while one is up. Not saved: a reload lets it pass. */
  let sign: number | null = null;
  let rollDue = false;
  /** The picture up now already shows whoever talks (a `drawn` CG). */
  let drawn = false;
  let qte: { key(down: boolean): void; stop(): void } | null = null;
  let choiceTimer = 0;
  let frameTimer = 0;
  let framesOf = '';
  /** Stops the timers of a clapping or walking puzzle. */
  let puzzleStop: (() => void) | null = null;

  // ---- frame -------------------------------------------------------------
  const art = h('img', { decoding: 'sync', class: 'art', alt: '', draggable: 'false' });
  const hotspots = h('div', { class: 'hotspots' });
  const dark = h('div', { class: 'dark' });
  const cg = h('img', { decoding: 'sync', class: 'cg', alt: '', draggable: 'false', hidden: true });
  const sprite = h('img', { decoding: 'sync', class: 'sprite', alt: '', draggable: 'false', hidden: true });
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
  const qteBox = h('div', { class: 'qte', hidden: true });
  const cutCard = h('div', { class: 'cutcard', hidden: true });
  const ending = h('div', { class: 'ending', hidden: true });
  const desk = game.desk ? mountDesk(game, (steps) => run(steps)) : null;
  /** The computer hanging or starting up again; a click or a key gets it over with. */
  let crashing: { finish(): void; cancel(): void } | null = null;
  const stage = h(
    'div',
    { class: 'stage' },
    art,
    dark,
    hotspots,
    ...(desk ? [desk.el] : []),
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
    qteBox,
    cutCard,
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
    h('p', { class: 'deck-title' }, h('span', {}, tapeLabel(game)), gt(game, game.title)),
    h('div', { class: 'deck-tools' }, h('button', { class: 'deck-btn', type: 'button', onclick: openLog }, t('play.log')), autoBtn, skipBtn),
  );

  const slots = h('ul', { class: 'tray-slots' });
  const detail = h('p', { class: 'tray-detail', 'aria-live': 'polite' });
  const tray = h('footer', { class: 'tray' }, h('p', { class: 'tray-label' }, t('play.tray')), slots, detail);
  tray.hidden = !game.items.length;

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
    if (next !== 'puzzle') (puzzleStop?.(), (puzzleStop = null));
    qteBox.hidden = next !== 'qte';
    deck.querySelector<HTMLElement>('.deck-tools')!.inert = next === 'end';
    drawClock();
  }

  /** Changes a picture. Until the new one has loaded nothing is shown: a browser would keep the old one up, under the new scene's spots. */
  function swapPicture(img: HTMLImageElement, src: string) {
    img.src = src;
    img.classList.toggle('art-wait', !img.complete);
    img.onload = img.onerror = () => img.classList.remove('art-wait');
  }

  function drawScene() {
    const sc = scene();
    cg.hidden = !state.cg;
    stage.classList.toggle('has-cg', !!state.cg);
    const strip = state.cg ? [state.cg, ...(state.cgFrames ?? [])].join('|') : '';
    if (strip !== framesOf) {
      // A new event picture: show it, then its further stills one after another, holding on the last.
      framesOf = strip;
      clearInterval(frameTimer);
      if (state.cg) {
        const stills = strip.split('|').map((file) => asset(game, file));
        let at = 0;
        swapPicture(cg, stills[0]);
        if (stills.length > 1) frameTimer = window.setInterval(() => {
          at = state.cgLoop ? (at + 1) % stills.length : at + 1;
          cg.src = stills[at];
          if (!state.cgLoop && at >= stills.length - 1) clearInterval(frameTimer);
        }, state.cgEvery ?? 700);
      }
    }
    const src = asset(game, sceneArt(sc, state));
    const entered = art.getAttribute('src') !== src;
    if (entered) {
      swapPicture(art, src);
      if (game.cuts) {
        // A cut to another room comes up out of black.
        art.classList.remove('art-in');
        void art.offsetWidth;
        art.classList.add('art-in');
      }
    }
    setMusic(sc.music ? asset(game, byNight(sc.music, state).replace('{lang}', lang())) : null, game.audio?.music);
    setBedLevel(sc.bed ?? 1);
    drawDesk(state);
    stage.classList.toggle('lit', hasLight());
    osdPlace.textContent = gt(game, sc.name);
    const buttons = visibleHotspots(game, state).map((spot) => {
      const [x, y, w, hgt] = spot.at;
      const name = gt(game, spot.name);
      const file = spot.art ? asset(game, byNight(spot.art, state)) : '';
      const image = file ? h('img', { decoding: 'sync', class: 'hotspot-art', alt: '', draggable: 'false', src: file }) : null;
      // Lit: the figure, the dark on its far side (cut to its outline) and the shadow on the floor, coming up with the room.
      const picture =
        image && spot.light
          ? h('span', { class: `lit-figure from-${spot.light.from}${entered && game.cuts ? ' art-in' : ''}`, style: `--level:${spot.light.level};--figure:url("${file}")` }, h('i', { class: 'figure-shadow' }), image, h('i', { class: 'figure-shade' }))
          : image;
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
    if (keyboard && mode === 'explore' && lastHotspot && !state.desk) {
      hotspots.querySelector<HTMLElement>(`[data-id="${lastHotspot}"]`)?.focus();
    }
  }

  function drawDesk(s: State) {
    stage.classList.toggle('has-desk', !!s.desk);
    stage.classList.toggle('has-chat', !!s.desk && !!s.chatOpen);
    desk?.draw(s, mode === 'explore', keyboard);
  }

  function drawTray() {
    const keys = keyItems(game, state.route ?? game.routes?.ids[0]);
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

  osdClock.hidden = !game.clock && !game.stalker;
  const stalker = () => (game.stalker ? game.stalker.by[state.route ?? ''] : undefined);

  function drawClock() {
    if (game.clock) osdClock.textContent = formatClock(state.clock);
    else if (game.stalker) osdClock.textContent = state.night >= game.stalker.from && mode !== 'end' ? t('qte.left', { n: Math.max(0, game.stalker.misses - (state.misses ?? 0)) }) : '';
    osdState.textContent = game.nights && mode !== 'end' ? nightLabel() : '';
    if (sign !== null && mode !== 'end') {
      notice.hidden = false;
      notice.classList.add('notice-sign');
      notice.textContent = gt(game, stalker()!.sign);
      return;
    }
    notice.classList.remove('notice-sign');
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
  function fetchPicture(file: string) {
    if (fetched.has(file)) return;
    const image = new Image();
    image.src = asset(game, file);
    fetched.set(file, image);
  }
  /** A scene and whatever stands in it. */
  function fetchScene(id: string, s: State) {
    const next = game.scenes.find((x) => x.id === id)!;
    fetchPicture(sceneArt(next, s));
    next.hotspots.forEach((spot) => spot.art && fetchPicture(byNight(spot.art, s)));
  }
  const fetchStalker = (s: State) => Object.values(stalker()?.kinds ?? {}).forEach((kind) => fetchPicture(byNight(kind.art, s)));
  function fetchAhead(steps: Step[], s: State = state) {
    for (const step of steps) {
      // The hidden count picks the picture of the scene walked into, so it is followed along the way.
      if ('level' in step) s = { ...s, level: Math.max(0, (s.level ?? 0) + step.level) };
      if ('go' in step) fetchScene(step.go, s);
      if ('say' in step && step.who && game.cast?.[step.who]) fetchPicture(byNight(game.cast[step.who], s));
      if ('qte' in step) fetchStalker(s);
      if ('sleep' in step && game.nights && s.night < game.nights.count) {
        const morning = { ...s, night: s.night + 1, scene: game.start };
        fetchScene(game.start, morning);
        fetchAhead(game.nights.wake[morning.night - 2] ?? [], morning);
      }
      if ('end' in step) {
        const cards = step.end === true ? (['good', 'normal', 'bad'] as const).map((kind) => endingOf(game, s, kind).card?.art) : [step.over ? game.overs?.[step.over]?.art : game.endings.gameover.art];
        cards.forEach((file) => file && fetchPicture(file));
      }
      const page = 'desk' in step ? game.desk?.pages.find((p) => p.id === step.desk) : undefined;
      page?.blocks.forEach((b) => b.kind === 'img' && fetchPicture(byNight(b.art, s)));
      if ('choice' in step) step.choice.forEach((o) => fetchAhead(o.then, s));
      if ('choice' in step && step.late) fetchAhead(step.late, s);
      if ('when' in step) [step.then, step.else ?? []].forEach((part) => fetchAhead(part, s));
      const puzzle = 'puzzle' in step ? game.puzzles.find((p) => p.id === step.puzzle) : undefined;
      // What a puzzle leads to as well, so the picture after it is not late.
      if (puzzle) [puzzle.solved, ('fail' in puzzle && puzzle.fail) || []].forEach((part) => fetchAhead(part, s));
      const file = 'cg' in step ? step.cg : puzzle && 'art' in puzzle && typeof puzzle.art === 'string' ? puzzle.art : null;
      for (const one of [file, ...('cg' in step ? (step.frames ?? []) : []), ...(puzzle?.kind === 'walk' || puzzle?.kind === 'hold' || puzzle?.kind === 'spot' ? puzzle.art : puzzle?.kind === 'pose' ? puzzle.rounds.flatMap((r) => r.art) : puzzle?.kind === 'sweep' ? [puzzle.back] : puzzle?.kind === 'scope' ? puzzle.finds.flatMap((f) => f.art ?? []) : [])]) {
        if (one) fetchPicture(one);
      }
    }
  }

  /** Runs the queue until something needs the player: a line, a choice, a puzzle or the end. */
  function pump() {
    clearTimeout(lineTimer);
    clearInterval(choiceTimer);
    cutCard.hidden = true;
    typing?.cancel();
    typing = null;
    crashing?.cancel();
    crashing = null;
    hush();
    fetchAhead(state.queue);
    let step: Step | undefined;
    while ((step = state.queue[0])) {
      if ('say' in step) return showLine(step);
      if ('chat' in step && desk) return showChat(step);
      if ('crash' in step && desk) {
        setMode('cut');
        drawScene();
        save();
        crashing = desk.crash(step.crash, () => {
          state.queue.shift();
          pump();
        });
        return;
      }
      if ('choice' in step) return showChoice(step);
      if ('when' in step) {
        state.queue.splice(0, 1, ...branch(step, state));
        continue;
      }
      if ('end' in step) return finish(step.end === 'gameover' ? 'gameover' : verdict(game, state), step.over);
      if ('qte' in step) {
        if (step.qte !== true) return showQte(step.qte);
        // The kind is drawn first, so the picture and the lines on the way in belong to it.
        const fits = (['tap', 'hold', 'mash'] as const).filter((k) => stalker()!.kinds[k].scenes?.includes(state.scene) ?? true);
        const kind = fits[Math.floor(Math.random() * fits.length)];
        const scene = stalker()!.kinds[kind];
        state.queue.splice(0, 1, { cg: byNight(scene.art, state) }, ...scene.meet.map((id): Step => ({ say: id })), { qte: kind });
        continue;
      }
      if ('route' in step) {
        if (game.routes && !state.route) state.route = nextRoute(game.routes.ids, progress.cleared, progress.lastGood, Math.random());
        state.queue.shift();
        continue;
      }
      if ('sleep' in step) {
        if (!sleep(game, state)) return finish('gameover');
        play('static');
        sprite.hidden = true;
        if (game.cuts) {
          // Black, the new day's label, then the morning.
          setMode('cut');
          drawScene();
          drawTray();
          save();
          cutCard.replaceChildren(h('p', {}, nightLabel()));
          cutCard.hidden = false;
          cutCard.classList.remove('cutcard-out');
          lineTimer = window.setTimeout(() => {
            cutCard.classList.add('cutcard-out');
            lineTimer = window.setTimeout(() => {
              cutCard.hidden = true;
              pump();
            }, 700);
          }, 1900);
          return;
        }
        showToast(nightLabel());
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
        if ('cg' in step) {
          drawn = !!step.drawn && step.cg !== null;
          if (step.clear || drawn) sprite.hidden = true;
        }
        if ('search' in step) rollDue = true;
        if ('go' in step && step.go !== state.scene) {
          // Walking out while its sign is up is how it is avoided; that walk brings no new one.
          rollDue = sign === null;
          sign = null;
          // Whoever spoke stays behind in the scene they spoke in.
          sprite.hidden = true;
          stage.classList.remove('talking');
        }
        applyInstant(step, state);
      }
      state.queue.shift();
    }
    setSkip(false);
    sprite.hidden = true;
    drawn = false;
    state.cg = null;
    state.cgFrames = undefined;
    stage.classList.remove('talking');
    setMode('explore');
    drawScene();
    drawTray();
    // Every way out of here, so the next scene is ready before it is chosen.
    scene().exits.forEach((exit) => fetchScene(exit.to, state));
    visibleHotspots(game, state).forEach((spot) => fetchAhead(pickRule(spot, state)));
    if (stalkChance(game, state) > 0) fetchStalker(state);
    if (rollDue && sign === null && Math.random() < stalkChance(game, state)) {
      sign = (game.stalker!.warn) * pace();
      play('sign');
    }
    rollDue = false;
    drawClock();
    save();
  }

  /** Quick-time events run this much longer for a player who asked for the slow ones. */
  const pace = () => (prefs.qte === 'slow' ? 1.6 : 1);

  /**
   * One of three quick-time events, picked at random: press as the marker crosses the band,
   * hold until the bar is full, or press fast enough to fill it. One button, or Space / Enter.
   */
  function showQte(kind: QteKind) {
    setSkip(false);
    setMode('qte');
    save();
    const k = pace();
    const fill = h('i', { class: 'qte-fill' });
    const band = h('i', { class: 'qte-band' });
    const bar = h('div', { class: 'qte-bar', 'data-kind': kind }, band, fill);
    const button = h('button', { class: 'qte-btn', type: 'button' }, t(`qte.${kind}.btn`));
    const time = h('i', { class: 'qte-time' });
    qteBox.replaceChildren(h('p', { class: 'qte-how' }, t(`qte.${kind}`)), bar, h('div', { class: 'qte-clock' }, time), button);
    if (keyboard) button.focus();

    const READY = 1100 * k; // time to read what to do before anything moves
    const start = performance.now() + READY;
    let frame = 0;
    let over = false;
    let held = false;
    let heldSince = 0;
    let presses = 0;
    const bandAt = 0.2 + Math.random() * 0.5;
    const BAND = 0.2;
    const SWEEP = 1500 * k;
    const PASSES = 3;
    const HOLD_FOR = 3000;
    const HOLD_GRACE = 2200 * k;
    const MASH = 14;
    const MASH_TIME = 4200 * k;
    if (kind === 'tap') band.style.cssText = `left:${bandAt * 100}%;width:${BAND * 100}%`;
    const limit = kind === 'tap' ? SWEEP * PASSES : kind === 'hold' ? HOLD_GRACE + HOLD_FOR : MASH_TIME;

    const done = (won: boolean) => {
      if (over) return;
      over = true;
      cancelAnimationFrame(frame);
      qte = null;
      const lines = stalker()!;
      const scene = lines.kinds[kind];
      const limitHit = !won && (state.misses = (state.misses ?? 0) + 1) >= game.stalker!.misses;
      state.heat = 0;
      play(won ? 'click' : 'wrong');
      state.queue.shift();
      const say = (ids: string[]): Step[] => ids.map((id) => ({ say: id }));
      state.queue.unshift(...(won ? say(scene.won) : limitHit ? [...say(scene.lost), ...say(lines.over), { end: 'gameover', over: lines.card } as Step] : say(scene.lost)));
      pump();
    };
    /** Where the marker is on its way back and forth, 0 to 1. */
    const marker = (now: number) => {
      const turn = (now - start) / SWEEP;
      const part = turn % 1;
      return Math.floor(turn) % 2 ? 1 - part : part;
    };
    const tick = () => {
      const now = performance.now();
      const passed = now - start;
      time.style.width = `${Math.max(0, Math.min(1, 1 - passed / limit)) * 100}%`;
      if (passed >= 0) {
        if (kind === 'tap') fill.style.left = `${marker(now) * 100}%`;
        if (kind === 'hold') {
          const got = held ? now - heldSince : 0;
          fill.style.width = `${Math.min(1, got / HOLD_FOR) * 100}%`;
          if (got >= HOLD_FOR) return done(true);
          if (!held && passed > HOLD_GRACE) return done(false);
        }
        if (kind === 'mash') fill.style.width = `${(presses / MASH) * 100}%`;
        if (kind !== 'hold' && passed >= limit) return done(false);
      }
      frame = requestAnimationFrame(tick);
    };
    const key = (down: boolean) => {
      const now = performance.now();
      if (over || now < start) return;
      if (kind === 'tap' && down) return done(Math.abs(marker(now) - (bandAt + BAND / 2)) <= BAND / 2);
      if (kind === 'mash' && down && ++presses >= MASH) return done(true);
      if (kind === 'hold') {
        if (down && !held) (held = true), (heldSince = now);
        else if (!down && held) return done(now - heldSince >= HOLD_FOR); // let go too soon, unless the bar was full
      }
    };
    button.addEventListener('pointerdown', (e) => (e.preventDefault(), key(true)));
    button.addEventListener('pointerup', () => key(false));
    button.addEventListener('pointercancel', () => key(false));
    button.addEventListener('pointerleave', () => held && key(false));
    button.addEventListener('contextmenu', (e) => e.preventDefault());
    qte = { key, stop: () => ((over = true), cancelAnimationFrame(frame)) };
    frame = requestAnimationFrame(tick);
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
    const pose = !drawn && step.who && game.cast?.[step.who];
    if (pose) {
      const src = asset(game, byNight(pose, state));
      if (sprite.getAttribute('src') !== src) swapPicture(sprite, src);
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

  /** A chat line is typed into the chat window; the next click or key goes on, and only then is it kept (a reload types it again). */
  function showChat(step: Extract<Step, { chat: string }>) {
    setMode('chat');
    entry = `${step.who}|${step.chat}`;
    if (!seen.has(step.chat)) {
      seen.add(step.chat);
      saveProgress(game.id, { ...progress, seen: [...seen] });
      setSkip(false);
    }
    drawScene();
    drawTray();
    save();
    const shown = { ...state, chat: [...(state.chat ?? []), entry] };
    drawDesk(shown);
    const next = () => {
      if (skip) lineTimer = window.setTimeout(advance, 90);
      else if (auto) lineTimer = window.setTimeout(advance, 1100 + gt(game, step.chat).length * 45);
    };
    typing = desk!.type(shown, next, skip || prefs.textSpeed === 'instant');
  }

  function advance() {
    if (mode === 'chat') {
      if (typing && !typing.done) return typing.finish();
      applyInstant(state.queue[0], state);
      if (state.log.at(-1) !== entry) state.log.push(entry);
      if (state.log.length > LOG_LIMIT) state.log.shift();
      state.queue.shift();
      return pump();
    }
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
    if (!step.within) return;
    // A timed choice: the bar runs down while the choice is really on screen; empty means nothing was picked.
    const total = step.within * pace();
    const bar = h('i', { class: 'choice-time' });
    choices.prepend(h('div', { class: 'choice-clock', role: 'timer' }, bar));
    let left = total;
    let then = performance.now();
    choiceTimer = window.setInterval(() => {
      const now = performance.now();
      if (!menu.open && !logSheet.open && !document.hidden) left -= Math.min(0.5, (now - then) / 1000);
      then = now;
      bar.style.width = `${Math.max(0, left / total) * 100}%`;
      if (left > 0) return;
      play('wrong');
      state.queue.shift();
      state.queue.unshift(...structuredClone(step.late ?? []));
      pump();
    }, 50);
  }

  let typed = '';
  let activePuzzle: Puzzle | null = null;
  /** Help that grows with every wrong try (user, 2026-12-19: puzzles tell the story, they must not be hard). Kept per puzzle until the page closes. */
  const help = new Map<string, { misses: number; known: (string | null)[]; order?: number[]; fixed: Set<number> }>();
  const helpOf = (puzzle: Puzzle) => {
    let one = help.get(puzzle.id);
    if (!one) help.set(puzzle.id, (one = { misses: 0, known: puzzle.kind === 'code' ? Array(puzzle.answer.length).fill(null) : [], fixed: new Set() }));
    return one;
  };
  function showPuzzle(puzzle: Puzzle) {
    setSkip(false);
    activePuzzle = puzzle;
    typed = '';
    setMode('puzzle');
    save();
    puzzleBox.dataset.kind = puzzle.kind;
    puzzleBox.classList.remove('puzzle-pictured');
    puzzleBox.classList.toggle('puzzle-full', puzzle.kind === 'sweep' || (puzzle.kind === 'hold' && !!puzzle.full));
    const message = h('p', { class: 'puzzle-msg', role: 'status' });
    const head = [h('p', { class: 'puzzle-name' }, gt(game, puzzle.name)), h('p', { class: 'puzzle-prompt' }, gt(game, puzzle.prompt))];
    const leave = h('button', { class: 'puzzle-leave', type: 'button', onclick: leavePuzzle }, t('puzzle.leave'));
    if (puzzle.kind === 'pieces') return showPieces(puzzle, head, message, leave);
    if (puzzle.kind === 'order') return showOrder(puzzle, head, message, leave);
    if (puzzle.kind === 'clap') return showClap(puzzle, head, message, leave);
    if (puzzle.kind === 'walk') return showWalk(puzzle, head, message, leave);
    if (puzzle.kind === 'tune') return showTune(puzzle, head, message, leave);
    if (puzzle.kind === 'hold') return showHold(puzzle, head, message, leave);
    if (puzzle.kind === 'care') return showCare(puzzle, head, message, leave);
    if (puzzle.kind === 'pose') return showPose(puzzle, head, message, leave);
    if (puzzle.kind === 'scope') return void (puzzleStop = showScope(game, puzzle, puzzleBox, head, message, leave, helpOf(puzzle).fixed, paused, () => solve(puzzle)));
    if (puzzle.kind === 'sweep') return void (puzzleStop = showSweep(game, puzzle, puzzleBox, message, leave, paused, () => solve(puzzle), () => lose(puzzle)));
    if (puzzle.kind === 'spot') return showSpot(game, puzzle, puzzleBox, head, message, leave, helpOf(puzzle).fixed, () => solve(puzzle));
    const cells = h('p', { class: 'code', 'aria-live': 'polite' });
    const key = (label: string, fn: () => void, cls = '') => h('button', { class: `key ${cls}`, type: 'button', onclick: fn }, label);
    const pad = h('div', { class: 'keys' });
    for (const d of '123456789') pad.append(key(d, () => press(d)));
    pad.append(key('⌫', () => press('back'), 'key-wide'), key('0', () => press('0')), key('OK', () => press('enter'), 'key-wide'));
    (pad.children[9] as HTMLElement).setAttribute('aria-label', t('puzzle.clear'));
    (pad.children[11] as HTMLElement).setAttribute('aria-label', t('puzzle.enter'));
    const picture = puzzle.kind === 'code' && puzzle.art ? h('img', { decoding: 'sync', class: 'puzzle-art', alt: '', draggable: 'false', src: asset(game, puzzle.art) }) : null;
    puzzleBox.classList.toggle('puzzle-pictured', !!picture);
    puzzleBox.replaceChildren(...head, ...(picture ? [picture] : []), cells, pad, message, leave);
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

  /** A puzzle that can be lost: its `fail` script takes the place of the puzzle. */
  function lose(puzzle: { fail: Step[] }) {
    state.queue.shift();
    state.queue.unshift(...structuredClone(puzzle.fail));
    activePuzzle = null;
    pump();
  }

  const paused = () => menu.open || logSheet.open || document.hidden;

  /** A rhythm is clapped, then clapped back. Only the gaps between claps are judged, loosely. */
  function showClap(puzzle: Extract<Puzzle, { kind: 'clap' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    let round = 0;
    let misses = 0;
    let listening = true;
    let taps: number[] = [];
    let timers: number[] = [];
    const clear = () => (timers.forEach(clearTimeout), (timers = []));
    puzzleStop = clear;
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const status = h('p', { class: 'clap-state', 'aria-live': 'polite' });
    const beats = h('div', { class: 'clap-beats', 'aria-hidden': 'true' });
    const hands = h('button', { class: 'qte-btn clap-btn', type: 'button' }, t('clap.btn'));
    const again = h('button', { class: 'key key-ok', type: 'button', onclick: () => demo() }, t('clap.again'));
    const dots = () => [...beats.children] as HTMLElement[];
    const demo = () => {
      clear();
      listening = true;
      taps = [];
      hands.disabled = again.disabled = true;
      status.textContent = `${t('clap.round', { n: round + 1, total: puzzle.rounds.length })} · ${t('clap.listen')}`;
      const gaps = puzzle.rounds[round];
      const total = gaps.reduce((a, b) => a + b, 0) || 1;
      let at = 0;
      beats.replaceChildren(...[0, ...gaps].map((gap) => h('i', { style: `left:${((at += gap) / total) * 100}%` })));
      let when = 700;
      [0, ...gaps].forEach((gap, i) => {
        when += gap;
        const clapAt = () => {
          if (paused()) return later(clapAt, 300);
          play(puzzle.sound);
          dots()[i]?.classList.add('lit');
        };
        later(clapAt, when);
      });
      later(() => {
        listening = false;
        hands.disabled = again.disabled = false;
        dots().forEach((d) => d.classList.remove('lit'));
        status.textContent = `${t('clap.round', { n: round + 1, total: puzzle.rounds.length })} · ${t('clap.turn')}`;
        if (keyboard) hands.focus();
      }, when + 600);
    };
    const judge = () => {
      const want = puzzle.rounds[round];
      // Each miss makes the crowd a little more forgiving.
      const loose = 0.35 + 0.1 * misses;
      const ok = want.every((gap, i) => Math.abs(taps[i + 1] - taps[i] - gap) <= Math.max(220, gap * loose));
      hands.disabled = again.disabled = true;
      if (!ok) {
        if (++misses >= 3) return lose(puzzle);
        play('wrong');
        message.textContent = t(misses === 2 ? 'clap.last' : 'clap.miss');
        later(demo, 1400);
        return;
      }
      message.textContent = '';
      if (++round >= puzzle.rounds.length) return solve(puzzle);
      later(demo, 900);
    };
    hands.addEventListener('pointerdown', (e) => (e.preventDefault(), tap()));
    hands.addEventListener('click', (e) => e.detail === 0 && tap()); // Space or Enter
    function tap() {
      if (listening || paused() || hands.disabled) return;
      play(puzzle.sound);
      dots()[taps.length]?.classList.add('lit');
      taps.push(performance.now());
      if (taps.length === puzzle.rounds[round].length + 1) judge();
    }
    puzzleBox.replaceChildren(...head, status, beats, hands, again, message, leave);
    demo();
  }

  /** They walk at their own pace; the player steps behind them. Lagging costs nothing. */
  function showWalk(puzzle: Extract<Puzzle, { kind: 'walk' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    let him = 0;
    let you = 0;
    let warned = false;
    let since = 0;
    const picture = h('img', { decoding: 'sync', class: 'walk-art', alt: '', draggable: 'false' });
    const count = h('p', { class: 'walk-count', 'aria-live': 'polite' });
    const button = h('button', { class: 'qte-btn', type: 'button', onclick: () => step() }, t('walk.btn'));
    const draw = () => {
      const src = asset(game, puzzle.art[Math.min(puzzle.art.length - 1, Math.floor((you / puzzle.steps) * puzzle.art.length))]);
      if (picture.getAttribute('src') !== src) picture.src = src;
      count.replaceChildren(h('span', {}, t('walk.him', { n: him })), h('span', {}, t('walk.you', { n: you })));
    };
    const timer = window.setInterval(() => {
      if (paused() || him >= puzzle.steps || (since += 100) < puzzle.every) return;
      since = 0;
      him++;
      play(puzzle.sound);
      count.classList.remove('walk-beat');
      void count.offsetWidth;
      count.classList.add('walk-beat');
      draw();
    }, 100);
    puzzleStop = () => clearInterval(timer);
    function step() {
      if (paused()) return;
      if (you >= him) {
        if (warned) return lose(puzzle);
        warned = true;
        play('wrong');
        message.textContent = t('walk.ahead');
        return;
      }
      you++;
      message.textContent = '';
      play('click');
      if (you >= puzzle.steps) return solve(puzzle);
      draw();
    }
    puzzleBox.replaceChildren(...head, picture, count, button, message, leave);
    draw();
    if (keyboard) button.focus();
  }

  /** A dial to turn until the station comes through. Static thins out near it; a wrong "Listen" says which way. */
  function showTune(puzzle: Extract<Puzzle, { kind: 'tune' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    const aid = helpOf(puzzle);
    const span = puzzle.to - puzzle.from;
    const start = Math.round(puzzle.from + span * (puzzle.at - puzzle.from > span / 2 ? 0.1 : 0.9));
    const reading = h('p', { class: 'tune-reading', 'aria-live': 'polite' });
    const meter = h('i', { class: 'tune-signal' });
    const dial = h('input', { class: 'tune-dial', type: 'range', min: String(puzzle.from), max: String(puzzle.to), step: '1', value: String(start), 'aria-label': t('tune.dial') }) as HTMLInputElement;
    // Each miss widens what counts as "on the station".
    const near = () => span * (0.012 + 0.008 * Math.min(aid.misses, 4));
    const draw = () => {
      const off = Math.abs(Number(dial.value) - puzzle.at);
      reading.textContent = `${dial.value} kHz`;
      meter.style.width = `${Math.max(4, 100 - (off / (span * 0.25)) * 100)}%`;
      meter.classList.toggle('tune-on', off <= near());
    };
    let since = 0;
    const timer = window.setInterval(() => {
      if (paused()) return;
      const off = Math.abs(Number(dial.value) - puzzle.at);
      // Far off: static every beat; close: now and then; on it: none.
      const gap = off <= near() ? Infinity : off < span * 0.08 ? 1400 : 600;
      if ((since += 200) >= gap) (since = 0), play('static');
    }, 200);
    puzzleStop = () => clearInterval(timer);
    dial.addEventListener('input', draw);
    const listen = h('button', { class: 'key key-ok', type: 'button', onclick: () => {
      const value = Number(dial.value);
      if (Math.abs(value - puzzle.at) <= near()) return solve(puzzle);
      aid.misses++;
      wrong(undefined, value < puzzle.at ? 'tune.higher' : 'tune.lower');
      draw();
    } }, t('tune.listen'));
    const picture = puzzle.art ? h('img', { decoding: 'sync', class: 'puzzle-art', alt: '', draggable: 'false', src: asset(game, puzzle.art) }) : null;
    puzzleBox.classList.toggle('puzzle-pictured', !!picture);
    puzzleBox.replaceChildren(...head, ...(picture ? [picture] : []), reading, h('div', { class: 'tune-meter', 'aria-hidden': 'true' }, meter), dial, listen, message, leave);
    draw();
    if (keyboard) dial.focus();
  }

  /** Hold still until it passes. Letting go once is forgiven. */
  function showHold(puzzle: Extract<Puzzle, { kind: 'hold' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    const ms = puzzle.longer && test(puzzle.longer.if, state) ? puzzle.longer.ms : puzzle.ms;
    let held = 0;
    let down = false;
    let warned = false;
    let since = 0;
    const picture = h('img', { decoding: 'sync', class: 'walk-art', alt: '', draggable: 'false' });
    const bar = h('i', { class: 'hold-fill' });
    const button = h('button', { class: 'qte-btn hold-btn', type: 'button' }, puzzle.button ? gt(game, puzzle.button) : t('hold.btn'));
    const line = puzzle.lines && h('p', { class: 'pose-line', 'aria-live': 'polite' }, '\u00a0');
    const draw = () => {
      const src = asset(game, puzzle.art[Math.min(puzzle.art.length - 1, Math.floor((held / ms) * puzzle.art.length))]);
      if (picture.getAttribute('src') !== src) picture.src = src;
      bar.style.width = `${Math.min(100, (held / ms) * 100)}%`;
      if (!line || !held) return;
      const said = gt(game, puzzle.lines![Math.min(puzzle.lines!.length - 1, Math.floor((held / ms) * puzzle.lines!.length))]);
      if (line.textContent !== said) line.textContent = said;
    };
    const press = (on: boolean) => {
      if (on === down || (on && paused())) return;
      down = on;
      button.classList.toggle('held', on);
      if (paused()) return; // let go under the pause menu: no breath lost, press again to go on
      if (on) return void (message.textContent = '');
      if (held >= ms) return;
      if (warned) return lose(puzzle);
      warned = true;
      play('wrong');
      message.textContent = puzzle.slip ? gt(game, puzzle.slip) : t('hold.let');
    };
    const timer = window.setInterval(() => {
      if (paused() || !down) return;
      held += 100 / pace();
      if ((since += 100) >= 2200) (since = 0), play(puzzle.sound);
      draw();
      if (held >= ms) solve(puzzle);
    }, 100);
    puzzleStop = () => clearInterval(timer);
    button.addEventListener('pointerdown', (e) => (e.preventDefault(), button.setPointerCapture(e.pointerId), press(true)));
    button.addEventListener('pointerup', () => press(false));
    button.addEventListener('pointercancel', () => press(false));
    button.addEventListener('keydown', (e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), !e.repeat && press(true)));
    button.addEventListener('keyup', (e) => (e.key === ' ' || e.key === 'Enter') && press(false));
    const meter = h('div', { class: 'tune-meter', 'aria-hidden': 'true' }, bar);
    if (puzzle.full) {
      if (line) line.textContent = gt(game, puzzle.prompt);
      puzzleBox.replaceChildren(picture, h('div', { class: 'full-foot' }, ...(line ? [line] : []), message, meter, button));
    } else puzzleBox.replaceChildren(...head, picture, ...(line ? [line] : []), meter, button, message, leave);
    draw();
    button.focus({ preventScroll: true }); // Space holds it too, even for a player on the mouse
  }

  /** Hold a look for as long as told, then let go. A quick tap keeps it held until the next tap, for hands that cannot keep pressing. */
  function showPose(puzzle: Extract<Puzzle, { kind: 'pose' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    let round = 0;
    let misses = 0;
    let from = 0; // when the look began; 0 while at rest
    let latched = false;
    let resting = false; // between two rounds
    let next = 0;
    let cue = 0; // when the other one begins, in a round that is led; 0 until it is set
    const slack = () => (misses ? 750 : 500) * pace() + (puzzle.fail ? 0 : misses * 300);
    const led = () => cue > 0 && performance.now() >= cue && performance.now() < cue + puzzle.rounds[round].ms;
    const picture = h('img', { decoding: 'sync', class: 'walk-art', alt: '', draggable: 'false' });
    const line = h('p', { class: 'pose-line', 'aria-live': 'polite' });
    const count = h('p', { class: 'pose-count', 'aria-hidden': 'true' });
    const button = h('button', { class: 'qte-btn hold-btn', type: 'button' }, gt(game, puzzle.button));
    const draw = () => {
      const r = puzzle.rounds[round];
      picture.src = asset(game, r.art[(r.after ? led() : from) ? 1 : 0]);
      line.textContent = gt(game, r.line);
      count.textContent = '\u00a0';
      button.classList.toggle('held', !!from);
    };
    const drop = () => ((from = 0), (latched = false), draw());
    const miss = (why: 'short' | 'long' | 'early' | 'late') => {
      cue = 0;
      if (++misses >= 3 && puzzle.fail) return lose({ fail: puzzle.fail });
      message.textContent = `${gt(game, puzzle.again)} ${t(`pose.${why}`)}`;
    };
    const end = () => {
      const r = puzzle.rounds[round];
      if (r.open) return solve(puzzle);
      const began = r.after ? from - cue : 0;
      const off = performance.now() - (r.after ? cue : from) - r.ms;
      const ok = slack();
      if (r.after && (!cue || began < -ok)) return drop(), miss('early');
      drop();
      if (Math.abs(off) <= ok) {
        cue = 0;
        message.textContent = gt(game, puzzle.good);
        resting = true;
        next = window.setTimeout(() => {
          resting = false;
          if (++round >= puzzle.rounds.length) return solve(puzzle);
          message.textContent = '';
          draw();
        }, 1400);
        return;
      }
      miss(off < 0 ? 'short' : 'long');
    };
    const press = () => {
      if (paused() || resting || round >= puzzle.rounds.length) return;
      if (from) return end(); // the second tap of a latched look
      from = performance.now();
      if (puzzle.rounds[round].after && (!cue || from < cue - slack())) return drop(), miss('early');
      message.textContent = '';
      draw();
    };
    const release = () => {
      if (!from || latched) return;
      if (performance.now() - from < 250) return void (latched = true);
      end();
    };
    const timer = window.setInterval(() => {
      const r = puzzle.rounds[round];
      if (!r) return; // solved, on its way out
      if (r.after && !resting) {
        const now = performance.now();
        if (paused()) cue = 0;
        else if (!cue) cue = now + r.after + (message.textContent ? 1200 : 0); // time to read what went wrong
        else if (!from && now > cue + slack()) miss('late');
        else if (from && now > cue + r.ms + slack()) return drop(), miss('long');
        const art = asset(game, r.art[led() ? 1 : 0]);
        if (picture.getAttribute('src') !== art) picture.src = art;
      }
      if (!from) return;
      if (paused()) return drop(); // under the pause menu nothing counts, not even as a miss
      if (r.open && performance.now() - from >= r.ms) return solve(puzzle);
      if (!r.blind) count.textContent = String(Math.floor((performance.now() - from) / 1000) || '\u00a0');
    }, 50);
    puzzleStop = () => (clearInterval(timer), clearTimeout(next));
    button.addEventListener('pointerdown', (e) => (e.preventDefault(), button.setPointerCapture(e.pointerId), press()));
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', () => from && drop());
    button.addEventListener('keydown', (e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), !e.repeat && press()));
    button.addEventListener('keyup', (e) => (e.key === ' ' || e.key === 'Enter') && release());
    puzzleBox.replaceChildren(...head, picture, line, count, button, message, leave);
    draw();
    button.focus({ preventScroll: true });
  }

  /** Rounds of "what does she need now", each against a short bar. The third miss runs `fail`. */
  function showCare(puzzle: Extract<Puzzle, { kind: 'care' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    let round = 0;
    let misses = 0;
    let left = 0;
    let then = 0;
    const need = h('p', { class: 'care-need', 'aria-live': 'polite' });
    const bar = h('i', { class: 'choice-time' });
    const options = h('div', { class: 'care-options' });
    const next = () => {
      const r = puzzle.rounds[round];
      need.textContent = gt(game, r.need);
      left = puzzle.within * pace();
      then = performance.now();
      const order = shuffled(r.options.length, puzzle.id.length * 7 + round);
      options.replaceChildren(...order.map((i) => h('button', { class: 'choice', type: 'button', onclick: () => pick(i === 0) }, gt(game, r.options[i]))));
      if (keyboard) options.querySelector<HTMLElement>('button')?.focus();
    };
    const pick = (right: boolean) => {
      if (paused()) return;
      if (right) {
        play('click');
        message.textContent = '';
        if (++round >= puzzle.rounds.length) return solve(puzzle);
        return next();
      }
      if (++misses >= 3) return lose(puzzle);
      play('wrong');
      message.textContent = t(misses === 2 ? 'care.last' : 'care.miss');
      next();
    };
    const timer = window.setInterval(() => {
      const now = performance.now();
      if (!paused()) left -= Math.min(0.5, (now - then) / 1000);
      then = now;
      bar.style.width = `${Math.max(0, left / (puzzle.within * pace())) * 100}%`;
      if (left <= 0) pick(false);
    }, 50);
    puzzleStop = () => clearInterval(timer);
    const picture = puzzle.art ? h('img', { decoding: 'sync', class: 'puzzle-art', alt: '', draggable: 'false', src: asset(game, puzzle.art) }) : null;
    puzzleBox.classList.toggle('puzzle-pictured', !!picture);
    puzzleBox.replaceChildren(...head, ...(picture ? [picture] : []), h('div', { class: 'choice-clock', role: 'timer' }, bar), need, options, message, leave);
    next();
  }

  function wrong(remark?: string, aid?: 'puzzle.kept' | 'puzzle.gave' | 'puzzle.keptCards' | 'puzzle.gaveCard' | 'tune.higher' | 'tune.lower') {
    play('wrong');
    puzzleBox.classList.remove('shake');
    void puzzleBox.offsetWidth;
    puzzleBox.classList.add('shake');
    puzzleBox.querySelector('.puzzle-msg')!.textContent = [remark ? gt(game, remark) : t('puzzle.wrong'), aid ? t(aid) : ''].filter(Boolean).join(' ');
    drawClock();
  }

  /** Tiles of one picture; pick two to swap. Whole picture = solved. */
  function showPieces(puzzle: Extract<Puzzle, { kind: 'pieces' }>, head: HTMLElement[], message: HTMLElement, leave: HTMLElement) {
    const count = puzzle.cols * puzzle.rows;
    const order = shuffled(count, puzzle.id.length + count);
    const src = asset(game, puzzle.art);
    let picked = -1;
    const set = (slot: number) => order[slot] === slot;
    const grid = h('div', { class: 'pieces', style: `grid-template-columns:repeat(${puzzle.cols},1fr)` });
    const draw = (focus = -1) => {
      grid.replaceChildren(
        ...order.map((piece, slot) => {
          const x = puzzle.cols > 1 ? ((piece % puzzle.cols) / (puzzle.cols - 1)) * 100 : 0;
          const y = puzzle.rows > 1 ? (Math.floor(piece / puzzle.cols) / (puzzle.rows - 1)) * 100 : 0;
          return h('button', {
            class: set(slot) ? 'piece piece-set' : 'piece',
            type: 'button',
            disabled: set(slot),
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
      if (set(slot)) return;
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
    const aid = helpOf(puzzle);
    const order = (aid.order ??= shuffled(puzzle.cards.length, puzzle.id.length + puzzle.cards.length));
    const fixed = aid.fixed;
    const list = h('ol', { class: 'cards' });
    const step = (row: number, by: number) => {
      let to = row + by;
      while (fixed.has(to)) to += by;
      return to >= 0 && to < order.length ? to : -1;
    };
    const draw = (focus?: [number, 'up' | 'down']) => {
      list.replaceChildren(
        ...order.map((card, row) =>
          h(
            'li',
            { class: fixed.has(row) ? 'card-row card-set' : 'card-row' },
            h('p', {}, gt(game, puzzle.cards[card])),
            h('button', { class: 'key', type: 'button', 'data-move': 'up', disabled: fixed.has(row) || step(row, -1) < 0, 'aria-label': t('puzzle.up'), onclick: () => move(row, -1) }, '▲'),
            h('button', { class: 'key', type: 'button', 'data-move': 'down', disabled: fixed.has(row) || step(row, 1) < 0, 'aria-label': t('puzzle.down'), onclick: () => move(row, 1) }, '▼'),
          ),
        ),
      );
      if (focus && keyboard) {
        const row = list.children[focus[0]];
        (row.querySelector<HTMLButtonElement>(`[data-move="${focus[1]}"]:not(:disabled)`) ?? row.querySelector<HTMLButtonElement>('button:not(:disabled)'))?.focus();
      }
    };
    const move = (row: number, by: number) => {
      const to = step(row, by);
      if (to < 0) return;
      play('click');
      [order[row], order[to]] = [order[to], order[row]];
      draw([to, by < 0 ? 'up' : 'down']);
    };
    const check = () => {
      if (order.every((v, i) => v === i)) return solve(puzzle);
      aid.misses++;
      order.forEach((v, i) => v === i && fixed.add(i));
      let gave = false;
      if (aid.misses >= 2) {
        const slot = order.findIndex((v, i) => v !== i);
        const from = order.indexOf(slot);
        [order[slot], order[from]] = [order[from], order[slot]];
        fixed.add(slot);
        gave = true;
      }
      if (order.every((v, i) => v === i)) return solve(puzzle);
      draw();
      wrong(undefined, gave ? 'puzzle.gaveCard' : fixed.size ? 'puzzle.keptCards' : undefined);
    };
    const ok = h('button', { class: 'key key-ok', type: 'button', onclick: check }, t('puzzle.enter'));
    const picture = puzzle.art ? h('img', { decoding: 'sync', class: 'puzzle-art', alt: '', draggable: 'false', src: asset(game, puzzle.art) }) : null;
    puzzleBox.classList.toggle('puzzle-pictured', !!picture);
    puzzleBox.replaceChildren(...head, ...(picture ? [picture] : []), list, ok, message, leave);
    draw();
    if (keyboard) list.querySelector<HTMLElement>('button:not(:disabled)')?.focus();
  }

  function drawCode() {
    const cells = puzzleBox.querySelector('.code');
    if (!cells || activePuzzle?.kind !== 'code') return;
    const known = helpOf(activePuzzle).known;
    let next = 0;
    cells.textContent = known.map((d) => d ?? typed[next++] ?? '–').join(' ');
  }

  function press(what: string) {
    const puzzle = activePuzzle;
    if (mode !== 'puzzle' || puzzle?.kind !== 'code') return;
    const aid = helpOf(puzzle);
    const free = aid.known.filter((d) => d === null).length;
    if (what === 'back') typed = typed.slice(0, -1);
    else if (what === 'enter') {
      if (typed.length < free) return;
      let next = 0;
      const full = aid.known.map((d) => d ?? typed[next++]).join('');
      if (full === puzzle.answer) return solve(puzzle);
      const remark = puzzle.near?.[full];
      typed = '';
      aid.misses++;
      const before = aid.known.filter(Boolean).length;
      [...full].forEach((d, i) => d === puzzle.answer[i] && (aid.known[i] = d));
      const kept = aid.known.filter(Boolean).length > before;
      let gave = false;
      if (aid.misses >= 2) {
        const i = aid.known.indexOf(null);
        if (i >= 0) (aid.known[i] = puzzle.answer[i]), (gave = true);
      }
      if (aid.known.every((d) => d !== null)) return solve(puzzle);
      wrong(remark, gave ? 'puzzle.gave' : kept ? 'puzzle.kept' : undefined);
    } else if (typed.length < free) {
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
  function finish(kind: EndingId, over?: string) {
    const stats = tally(game, state);
    const stoppedAt = formatClock(state.clock).slice(0, 5);
    setMode('end');
    drawDesk({ ...state, desk: null }); // the card takes the place of the computer screen
    sprite.hidden = true;
    sign = null;
    qte?.stop();
    qte = null;
    const { id: endingId, card: base } = endingOf(game, state, kind);
    // A game over that names how it went wrong shows that picture and says what happened.
    const how = kind === 'gameover' && over ? game.overs?.[over] : undefined;
    const data = how ? { ...base, art: how.art, lines: how.lines, title: how.title ?? base.title } : base;
    if (kind !== 'gameover' && game.routes && state.route) {
      progress.lastGood = kind === 'good';
      if (kind === 'good' && !progress.cleared.includes(state.route)) progress.cleared.push(state.route);
    }
    const again = kind === 'gameover' && rewind(state);
    if (again && game.stalker) {
      // That morning again, with one miss left.
      state.misses = game.stalker.misses - 1;
      if (state.retry) state.retry.misses = state.misses;
    }
    if (again) writeSave(game.id, state); // ejecting here keeps the place too
    else clearSave(game.id);
    if (!progress.endings.includes(endingId)) progress.endings.push(endingId);
    saveProgress(game.id, { ...progress, seen: [...seen] });
    if (!data.video && !data.report) play(kind === 'good' || kind === 'normal' ? 'static' : 'sting');

    const lines = h('div', { class: 'ending-lines' });
    const after = h(
      'div',
      { class: 'ending-after', hidden: true },
      !game.oneEnding && h('p', { class: 'ending-tally' }, game.clock ? t('end.tally', { ...stats, time: stoppedAt }) : t('end.tallyFree', stats)),
      h(
        'div',
        { class: 'ending-actions' },
        again && h('button', { class: 'btn btn-primary', type: 'button', onclick: resume }, '◀ ', game.retry ? gt(game, game.retry) : t('end.retry')),
        h('button', { class: again ? 'btn' : 'btn btn-primary', type: 'button', onclick: restart }, '◀◀ ', t('end.again')),
        h('a', { class: 'btn', href: `#/tape/${game.id}` }, '⏏ ', t('end.eject')),
      ),
    );
    ending.dataset.kind = kind;
    const picture = data.art ? h('img', { class: 'ending-art', alt: '', draggable: 'false', src: asset(game, data.art) }) : null;
    ending.classList.toggle('ending-pictured', !!picture);
    const card: HTMLElement[] = [...(picture ? [picture] : []), h('p', { class: 'ending-kind' }, t(game.oneEnding && kind === 'good' ? 'end.only' : `end.${kind}`)), h('h2', { class: 'ending-title' }, gt(game, data.title)), lines, after];
    ending.hidden = false;
    const showCard = () => {
      ending.classList.remove('ending-tape');
      ending.replaceChildren(...card);
      lineTimer = window.setTimeout(next, 1200);
    };
    if (data.video) {
      // The recording first, captions in the reader's language; then the card says who watched it.
      const subs = data.video.subs;
      const sub = h('p', { class: 'ending-sub' });
      const film = h('video', { class: 'ending-video', src: asset(game, data.video.file), playsinline: true, preload: 'auto' });
      film.muted = !prefs.sound;
      const close = () => {
        if (!film.isConnected) return;
        film.pause();
        if (prefs.sound) startBed();
        showCard();
      };
      film.addEventListener('timeupdate', () => {
        const now = subs.filter(([at]) => at <= film.currentTime).at(-1);
        sub.textContent = now && now[1] ? gt(game, now[1]) : '';
      });
      film.addEventListener('ended', close);
      film.addEventListener('error', close);
      const skipFilm = h('button', { class: 'btn ending-skip', type: 'button', onclick: close }, t('end.skipTape'), ' ▶▶');
      ending.classList.add('ending-tape');
      ending.replaceChildren(film, sub, skipFilm);
      setMusic(null);
      stopBed();
      film.play().catch(() => film.setAttribute('controls', ''));
      if (keyboard) skipFilm.focus();
    }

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
    if (data.report) {
      // A document to scroll through; the card's own lines and the buttons are at its foot.
      const block = (part: NonNullable<typeof data.report>[number]): HTMLElement => {
        const words = part.text ? gt(game, part.text) : '';
        const label = part.label ? h('p', { class: 'report-label' }, gt(game, part.label)) : null;
        const picture = part.art ? h('img', { class: 'report-art', alt: '', draggable: 'false', src: asset(game, part.art) }) : null;
        if (part.kind === 'head') return h('h3', { class: 'report-head' }, words);
        if (part.kind === 'p') return h('p', { class: 'report-p' }, words);
        if (part.kind === 'stamp') return h('p', { class: 'report-stamp' }, words);
        if (part.kind === 'photo') return h('figure', { class: 'report-photo' }, picture, h('figcaption', {}, words));
        return h('div', { class: `report-${part.kind}` }, picture, h('div', {}, label, h('p', {}, words)));
      };
      const sheet = h('div', { class: 'report' }, ...data.report.filter((part) => test(part.if, state)).map(block));
      lines.replaceChildren(...data.lines.map((id) => h('p', {}, gt(game, id))));
      after.hidden = false;
      ending.classList.add('ending-report');
      ending.tabIndex = 0;
      ending.replaceChildren(sheet, ...card.filter((part) => part !== picture));
      ending.scrollTop = 0;
      if (keyboard) ending.focus();
      play('static');
      return;
    }
    ending.classList.remove('ending-report');
    if (!data.video) showCard();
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
    ending.replaceChildren(); // stops a recording that is still playing
    lastHotspot = '';
    detail.textContent = '';
    menu.close();
    pump();
  }

  // ---- reader tools ------------------------------------------------------
  function setAuto(on: boolean) {
    auto = on;
    autoBtn.setAttribute('aria-pressed', String(on));
    if (on && (mode === 'say' || mode === 'chat') && typing?.done) lineTimer = window.setTimeout(advance, 600);
    if (!on && !skip) clearTimeout(lineTimer);
  }

  function setSkip(on: boolean) {
    if (skip === on) return;
    skip = on;
    skipBtn.setAttribute('aria-pressed', String(on));
    if (on && (mode === 'say' || mode === 'chat')) {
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
      ...(game.stalker || game.timed ? [group(t('qte.speed'), [['normal', t('qte.normal')], ['slow', t('qte.slow')]], prefs.qte, (v) => setPref('qte', v))] : []),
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
    if (mode === 'say' || mode === 'chat') advance();
    else if (crashing) crashing.finish();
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
    startBed(); // a player on the keyboard alone never clicks the stage, and would hear no music
    const onButton = (e.target as Element).closest?.('button, a');
    if (mode === 'qte') {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!e.repeat) qte?.key(true);
      }
    } else if (e.key === 'Escape') {
      if (mode === 'puzzle') leavePuzzle();
      else if (mode !== 'end') openMenu();
    } else if (crashing && (e.key === ' ' || e.key === 'Enter') && !e.repeat && !onButton) {
      e.preventDefault();
      crashing.finish();
    } else if ((mode === 'say' || mode === 'chat') && (e.key === ' ' || e.key === 'Enter') && !onButton) {
      e.preventDefault();
      advance();
    } else if (mode === 'puzzle') {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('back');
      else if (e.key === 'Enter' && !onButton) press('enter');
    } else if (mode === 'explore' && !state.desk) {
      const side = e.key === 'ArrowLeft' ? 'left' : e.key === 'ArrowRight' ? 'right' : null;
      const exit = side && scene().exits.find((x) => x.side === side);
      if (exit) run([{ go: exit.to }]);
    }
  };
  const onKeyUp = (e: KeyboardEvent) => {
    if (mode === 'qte' && (e.key === ' ' || e.key === 'Enter')) qte?.key(false);
  };
  const onPointer = () => (keyboard = false);
  const onSheetClose = () => drawClock();

  stage.addEventListener('click', onStageClick);
  stage.addEventListener('pointermove', onMove);
  document.addEventListener('keydown', onKey);
  document.addEventListener('keyup', onKeyUp);
  document.addEventListener('pointerdown', onPointer);
  menu.addEventListener('close', onSheetClose);
  logSheet.addEventListener('close', onSheetClose);

  let last = performance.now();
  const ticker = window.setInterval(() => {
    const now = performance.now();
    const dt = Math.min(1, (now - last) / 1000);
    last = now;
    if (sign !== null && clockRuns() && !document.hidden) {
      // Its sign is up: the time to walk out of the room is running.
      sign -= dt;
      if (sign <= 0) {
        sign = null;
        return run([{ qte: true }]);
      }
    }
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

  // A save left inside a puzzle: the room is drawn first, or the puzzle opens over black with nothing carried.
  if (state.queue[0] && 'puzzle' in state.queue[0]) {
    drawScene();
    drawTray();
  }
  pump();

  return () => {
    save();
    clearInterval(ticker);
    clearTimeout(lineTimer);
    clearInterval(choiceTimer);
    clearInterval(frameTimer);
    clearTimeout(toastTimer);
    typing?.cancel();
    hush();
    setMusic(null);
    stopBed();
    useSounds(null);
    qte?.stop();
    puzzleStop?.();
    crashing?.cancel();
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('keyup', onKeyUp);
    document.removeEventListener('pointerdown', onPointer);
  };
}

