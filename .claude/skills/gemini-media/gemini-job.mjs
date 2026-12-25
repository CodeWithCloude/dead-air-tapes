// Runs Gemini jobs through GeminiBridge, one at a time. See SKILL.md. Exit 3: Gemini's limit; run again later.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const BRIDGE = resolve(process.env.GEMINI_BRIDGE || join(here, '../../../../star-of-seoul-the-next-generation/tools/gemini-mcp'));
if (!existsSync(join(BRIDGE, 'gemini.mjs'))) { console.error('GeminiBridge not found at ' + BRIDGE + '; set GEMINI_BRIDGE'); process.exit(1); }
const g = await import(pathToFileURL(join(BRIDGE, 'gemini.mjs')));
const { getPage, sleep } = await import(pathToFileURL(join(BRIDGE, 'cdp.mjs')));

const [mode, input, outArg, language] = process.argv.slice(2);
const stopAtLimit = (r) => {
  if (!r?.images && /limit resets|limit reset|usage limit|ขีดจำกัด|โควต้า/i.test(r?.text || '')) { console.log('LIMIT ' + r.text.slice(0, 200)); process.exit(3); }
};

async function image(prompt, attachments) {
  let r = await g.send({ prompt, attachments, timeoutSec: 280 });
  stopAtLimit(r);
  for (let i = 0; i < 3 && !r.images; i++) { // the user's rule: press redo up to 3 times in the same chat
    console.log('  redo ' + (i + 1));
    try { execFileSync('node', [join(BRIDGE, 'regenerate.mjs')]); } catch { /* the next look says whether it worked */ }
    r = await g.lastResponse();
    stopAtLimit(r);
  }
  if (!r.images) throw new Error('no image: ' + (r.text || '').slice(0, 200));
}

// GeminiBridge's own pick-tool.mjs fails while Chrome lies behind other windows: the page counts as hidden and never draws the menu.
async function pickTool(want) {
  const p = await getPage();
  await p.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  const draw = () => p.send('Page.captureScreenshot', { format: 'jpeg', quality: 20 });
  await sleep(300);
  const press = async (pt) => {
    await p.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...pt });
    await sleep(150);
    await p.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...pt, button: 'left', buttons: 1, clickCount: 1 });
    await sleep(120);
    await p.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...pt, button: 'left', buttons: 0, clickCount: 1 });
    await draw();
  };
  const item = () => p.call((w) => {
    const el = [...document.querySelectorAll('[role^="menuitem"], .cdk-overlay-container button')].find((e) => e.innerText.includes(w));
    const r = el?.getBoundingClientRect();
    return r?.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null;
  }, want);
  for (let i = 0; i < 3; i++) {
    let at = await item();
    if (!at) {
      const plus = await p.call(() => {
        const r = [...document.querySelectorAll('button')].find((x) => /เลือกเครื่องมือ|อัปโหลดและเครื่องมือ|upload and tools/i.test(x.getAttribute('aria-label') || ''))?.getBoundingClientRect();
        return r ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null;
      });
      if (plus) await press(plus);
      await sleep(1500);
      await draw();
      at = await item();
    }
    if (!at) continue;
    await press(at);
    await sleep(2000);
    if (!await item()) return true;
  }
  return false;
}

async function clip(prompt, file) {
  // The video tool has to be picked again in every chat. It speaks any language and records a place; the music tool writes notes.
  if (!await pickTool('สร้างวิดีโอ')) throw new Error('video tool not picked');
  let last = await g.send({ prompt, attachments: [], timeoutSec: 240 });
  const source = async () => (await getPage()).call(() => { const v = [...document.querySelectorAll('video')].filter((x) => x.currentSrc || x.src).pop(); return v ? v.currentSrc || v.src : null; });
  let url = null;
  for (let i = 0; i < 20 && !(url = await source()); i++) { stopAtLimit(last); await sleep(8000); last = await g.lastResponse(); }
  if (!url) throw new Error('no video: ' + (last.text || '').slice(0, 200));
  const got = await (await getPage()).call(async (u) => {
    let r; try { r = await fetch(u, { credentials: 'include' }); } catch { r = await fetch(u); }
    const a = new Uint8Array(await r.arrayBuffer()); let s = '';
    for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000));
    return r.status + '|' + btoa(s);
  }, url);
  const [status, data] = got.split('|');
  if (status !== '200') throw new Error('video answered ' + status);
  writeFileSync(file, Buffer.from(data, 'base64'));
}

if (mode === 'hear') {
  await g.openChat('new');
  const r = await g.send({ prompt: `This recording holds ${outArg || 1} short ${language || ''} clip(s). Write down exactly what is said in each, one numbered line per clip. Write what you really hear, also where a word is wrong, unclear, repeated or cut off; mark those with (?) and say what is odd. After each line add the voice and anything else audible, such as music.`, attachments: [resolve(input)], timeoutSec: 200, maxChars: 9000 });
  stopAtLimit(r);
  console.log(r.text);
  process.exit(0);
}
if (!['picture', 'sound'].includes(mode) || !input || !outArg) { console.error('usage: gemini-job.mjs picture|sound jobs.json outdir | hear audio clips language'); process.exit(1); }

const out = resolve(outArg);
mkdirSync(out, { recursive: true });
let failed = 0, inARow = 0;
for (const job of JSON.parse(readFileSync(input, 'utf8'))) {
  const done = mode === 'sound' ? `${job.name}.mp4` : `${job.name}-1.webp`;
  if (existsSync(join(out, done))) { console.log('skip ' + job.name); continue; }
  try {
    await g.openChat('new');
    await sleep(2500);
    if (mode === 'sound') await clip(job.prompt, join(out, done));
    else {
      await image(job.prompt, (job.attach || []).map((a) => resolve(dirname(input), a)));
      for (const look of [job.look ?? []].flat()) { await sleep(1500); await image(look, []); }
      await g.saveImages({ dir: out, prefix: job.name });
    }
    console.log('ok ' + job.name);
    inARow = 0;
  } catch (e) {
    console.log(`FAIL ${job.name} ${e.message}`);
    failed++;
    if (++inARow >= 2) { console.log('two in a row, stopping'); break; }
  }
}
process.exit(failed ? 1 : 0);
