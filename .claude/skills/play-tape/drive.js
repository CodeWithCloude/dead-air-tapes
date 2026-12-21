// Drives the player from the browser pane's console tool. See SKILL.md. Never part of the site.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const seen = (e) => !!e && !e.hidden && e.offsetParent !== null;
const all = (sel) => [...document.querySelectorAll(sel)].filter(seen);
/** What can be clicked: the spots of a room, or the icons, links and bar of the computer while its screen is up. */
const spots = () => all('.hotspot, .desk button').filter((e) => !e.closest('[inert]'));
const nameOf = (e) => (e.getAttribute('aria-label') || e.textContent).trim();
let id = sessionStorage.getItem('drive.id');
const keys = () => ['dat.prefs', `dat.save.${id}`, `dat.progress.${id}`];
const P = {
  wait,
  state: () => JSON.parse(localStorage.getItem(`dat.save.${id}`) || 'null'),
  /** Names the tape and puts what the player had aside, once. */
  keep(tape) {
    if (sessionStorage.getItem('drive.kept')) return 'already kept ' + id;
    id = tape;
    sessionStorage.setItem('drive.id', id);
    sessionStorage.setItem('drive.kept', JSON.stringify(keys().map((k) => [k, localStorage.getItem(k)])));
    return 'kept ' + id;
  },
  async restore() {
    location.hash = `#/tape/${id}`; // leave the player first: it saves on its way out
    await wait(500);
    for (const [k, v] of JSON.parse(sessionStorage.getItem('drive.kept') || '[]')) v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
    ['drive.id', 'drive.kept'].forEach((k) => sessionStorage.removeItem(k));
    return 'restored';
  },
  key: (key, type = 'keydown') => (document.activeElement || document).dispatchEvent(new KeyboardEvent(type, { key, bubbles: true, cancelable: true })),
  /** Reads on until something needs an answer. */
  async read(max = 120) {
    for (let i = 0; i < max; i++) {
      if (all('.ending-title').length) { for (let w = 0; w < 60 && !all('.ending-after').length; w++) await wait(250); return `END ${all('.ending-title')[0].textContent}`; }
      const s = P.state(), step = s?.queue?.[0];
      if (step && 'puzzle' in step && all('.puzzle').length) return `PUZZLE ${step.puzzle}`;
      if (step && 'choice' in step && all('.choice').length) return 'CHOICE ' + all('.choice').map((b) => b.textContent).join(' | ');
      if (s && !step && s.desk) return `SCREEN ${s.desk}: ${spots().map(nameOf).join(', ')}`;
      if (s && !step) return `EXPLORE ${s.scene} night ${s.night}: ${all('.hotspot').map((b) => b.getAttribute('aria-label') || b.textContent).join(', ')}`;
      document.activeElement?.blur();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
      await wait(70);
    }
    return 'STUCK ' + JSON.stringify(P.state()?.queue?.[0]);
  },
  async go(...names) {
    let at = '';
    for (const name of names) {
      const b = spots().find((e) => nameOf(e) === name);
      if (!b) return `NO SPOT ${name}; there is ${spots().map(nameOf).join(', ')}`;
      b.click();
      await wait(200);
      at = await P.read();
      if (!/^(EXPLORE|SCREEN)/.test(at)) return `${name} -> ${at}`;
    }
    return at;
  },
  async pick(part) {
    const b = all('.choice').find((e) => e.textContent.includes(part));
    if (!b) return `NO CHOICE ${part}`;
    b.click();
    await wait(200);
    return P.read();
  },
  /** Jumps: a save with these fields, opened in the player. */
  async at(fields, lang) {
    location.hash = `#/tape/${id}`;
    await wait(400);
    const { default: game } = await import(`/games/${id}/game.ts`);
    const base = { rev: game.rev, night: 1, scene: game.start, items: [], flags: [], solved: [], clock: game.clock?.start ?? 0, queue: [], warned: [], log: [] };
    localStorage.setItem(`dat.save.${id}`, JSON.stringify({ ...base, ...fields }));
    if (lang) (await import('/src/prefs.ts')).setPref('lang', lang);
    location.hash = `#/play/${id}`;
    await wait(600);
    return location.hash;
  },
  async over(name, night = 1) {
    await P.at({ night, queue: [{ end: 'gameover', over: name }] });
    const end = await P.read();
    const art = document.querySelector('.ending-art');
    return { end, art: art?.src.split('/').pop(), loaded: !!art?.naturalWidth, lines: all('.ending-lines p').map((p) => p.textContent) };
  },
  /** The recordings fetched while `run` runs. */
  async heard(run) {
    const list = [], real = window.fetch;
    window.fetch = (u, ...a) => { if (/\.(ogg|mp3)/.test(String(u))) list.push(String(u).split('/').pop()); return real(u, ...a); };
    try { await run(); } finally { window.fetch = real; }
    return list;
  },
};
window.P = P;
export default P;
