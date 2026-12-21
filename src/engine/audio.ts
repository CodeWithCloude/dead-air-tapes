// Sound. A game can bring recorded files (`useSounds`): looping beds and named cues.
// Anything it does not bring, or that fails to load, falls back to the synth below.
import { prefs } from '../prefs';
import type { Sfx } from './types';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let bed: { stop(): void } | null = null;

type Sample = { buffer: AudioBuffer; volume: number };
let pack: { bed?: [string, number][]; sfx: Record<string, [string, number]> } | null = null;
let cues: Record<string, Sample> = {};
let beds: Sample[] = [];
let loading = 0;

/** Sets the recorded sounds of the game on screen (URLs). Pass null when leaving it. */
export function useSounds(next: typeof pack) {
  pack = next;
  cues = {};
  beds = [];
  loading += 1;
  if (bed) {
    stopBed();
    startBed();
  } else if (pack) void load();
}

async function load() {
  const c = ensure();
  const mine = loading;
  if (!c || !pack) return;
  const fetchOne = async ([url, volume]: [string, number]): Promise<Sample | null> => {
    try {
      const data = await (await fetch(url)).arrayBuffer();
      return { buffer: await c.decodeAudioData(data), volume };
    } catch {
      return null; // unsupported format or offline: the synth covers it
    }
  };
  const names = Object.keys(pack.sfx);
  const [bedList, cueList] = await Promise.all([Promise.all((pack.bed ?? []).map(fetchOne)), Promise.all(names.map((n) => fetchOne(pack!.sfx[n])))]);
  if (mine !== loading) return;
  beds = bedList.filter((s): s is Sample => !!s);
  names.forEach((n, i) => cueList[i] && (cues[n] = cueList[i]!));
  if (bed) {
    stopBed();
    startBed();
  }
}

function sample(c: AudioContext, s: Sample, loop = false, to: AudioNode = master!): AudioBufferSourceNode {
  const src = c.createBufferSource();
  src.buffer = s.buffer;
  src.loop = loop;
  const g = c.createGain();
  g.gain.value = s.volume;
  src.connect(g).connect(to);
  src.start();
  return src;
}

function ensure(): AudioContext | null {
  if (!prefs.sound) return null;
  if (!ctx) {
    try {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function noise(c: AudioContext, seconds: number): AudioBufferSourceNode {
  const buffer = c.createBuffer(1, Math.ceil(c.sampleRate * seconds), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  return src;
}

function envelope(c: AudioContext, peak: number, attack: number, release: number): GainNode {
  const g = c.createGain();
  const now = c.currentTime;
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(peak, now + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, now + attack + release);
  g.connect(master!);
  return g;
}

function tone(c: AudioContext, type: OscillatorType, from: number, to: number, peak: number, length: number, delay = 0) {
  const osc = c.createOscillator();
  osc.type = type;
  const start = c.currentTime + delay;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(peak, start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(g).connect(master!);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

function burst(c: AudioContext, freq: number, q: number, peak: number, length: number) {
  const src = noise(c, length + 0.1);
  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  filter.Q.value = q;
  src.connect(filter).connect(envelope(c, peak, 0.005, length));
  src.start();
}

export function play(name: Sfx) {
  const c = ensure();
  if (!c) return;
  if (cues[name]) return void sample(c, cues[name]);
  switch (name) {
    case 'clap':
      burst(c, 1500, 0.8, 0.5, 0.08);
      break;
    case 'step':
      burst(c, 260, 1, 0.35, 0.3);
      break;
    case 'click':
      burst(c, 2400, 2, 0.12, 0.04);
      break;
    case 'pick':
      tone(c, 'triangle', 520, 520, 0.12, 0.09);
      tone(c, 'triangle', 780, 780, 0.1, 0.14, 0.08);
      break;
    case 'lock':
      burst(c, 300, 1.2, 0.5, 0.12);
      tone(c, 'sine', 120, 60, 0.3, 0.18);
      break;
    case 'wrong':
      tone(c, 'square', 110, 92, 0.12, 0.32);
      break;
    case 'static':
      burst(c, 3200, 0.4, 0.22, 0.6);
      break;
    case 'sting':
      tone(c, 'sawtooth', 220, 52, 0.12, 2.4);
      tone(c, 'sawtooth', 233, 55, 0.1, 2.4);
      burst(c, 900, 0.3, 0.1, 1.6);
      break;
    case 'knock':
      for (const d of [0, 0.28, 0.56]) {
        tone(c, 'sine', 150, 70, 0.35, 0.12, d);
      }
      break;
    case 'ring': // a desk phone with a real bell, two rings
      for (const d of [0, 1.7]) for (let i = 0; i < 16; i++) tone(c, 'triangle', i % 2 ? 1170 : 980, i % 2 ? 1165 : 975, 0.09, 0.14, d + i * 0.05);
      break;
    case 'door':
      burst(c, 420, 0.5, 0.2, 1.1);
      tone(c, 'sine', 90, 55, 0.2, 0.3, 1);
      break;
    case 'bell':
      chime(c, 2093, 0);
      break;
    case 'sign': // a floorboard giving under a weight, somewhere close
      tone(c, 'sawtooth', 96, 70, 0.14, 0.5);
      burst(c, 520, 6, 0.16, 0.35);
      tone(c, 'sine', 62, 48, 0.3, 0.7, 0.45);
      break;
    case 'modem': // dialling, then two machines finding each other
      [[697, 1209], [770, 1336], [852, 1477], [697, 1336], [941, 1336], [770, 1209], [852, 1209]].forEach((pair, i) => pair.forEach((f) => tone(c, 'sine', f, f, 0.05, 0.1, i * 0.14)));
      tone(c, 'sine', 2100, 2100, 0.05, 0.9, 1.5);
      tone(c, 'square', 1200, 2400, 0.02, 0.5, 2.5);
      tone(c, 'square', 2250, 980, 0.02, 0.6, 3.1);
      window.setTimeout(() => ctx?.state === 'running' && burst(c, 1700, 1.4, 0.12, 1.3), 3500);
      break;
    case 'alert':
      tone(c, 'triangle', 660, 660, 0.12, 0.12);
      tone(c, 'triangle', 495, 495, 0.1, 0.22, 0.11);
      break;
    case 'key':
      burst(c, 3100, 1.5, 0.08, 0.03);
      break;
    case 'boot': // the fan and the disk coming up, one beep
      burst(c, 240, 0.6, 0.18, 2.6);
      tone(c, 'square', 880, 880, 0.03, 0.14, 0.6);
      break;
    case 'power': // the picture tube letting go
      tone(c, 'sine', 1400, 60, 0.12, 0.5);
      tone(c, 'sine', 58, 40, 0.3, 0.6, 0.1);
      break;
    case 'drip': // water off somebody's fingers, on carpet
      for (const d of [0, 0.42, 1.05]) tone(c, 'sine', 620 - d * 90, 240, 0.16, 0.07, d);
      burst(c, 180, 0.8, 0.12, 0.25);
      break;
    case 'chime':
      chime(c, 1318, 0);
      chime(c, 1046, 0.35);
      break;
  }
}

function chime(c: AudioContext, freq: number, delay: number, peak = 0.07) {
  tone(c, 'sine', freq, freq * 0.995, peak, 1.6, delay);
  tone(c, 'sine', freq * 2.76, freq * 2.74, peak * 0.25, 0.5, delay);
}

let talking: AudioBufferSourceNode | null = null;
let turn = 0;

/** Stops the line being spoken, if any. */
export function hush() {
  turn += 1;
  talking?.stop();
  talking = null;
}

/** Speaks one recorded line in place of the last. Resolves when it is over, cut off or cannot play. */
export async function speak(url: string, volume: number): Promise<void> {
  hush();
  const mine = turn;
  const c = ensure();
  if (!c) return;
  try {
    const buffer = await c.decodeAudioData(await (await fetch(url)).arrayBuffer());
    if (mine !== turn) return;
    const src = sample(c, { buffer, volume });
    talking = src;
    await new Promise<void>((done) => (src.onended = () => done()));
  } catch {
    // no voice: the text is on screen anyway
  }
}

const FADE = 1.8;
let bedLevel = 1;
let bedGain: GainNode | null = null;

/** How much of the recorded bed is heard in the room on screen. */
export function setBedLevel(level: number) {
  if (level === bedLevel) return;
  bedLevel = level;
  if (bedGain && ctx) bedGain.gain.setTargetAtTime(level, ctx.currentTime, 0.4);
}

let wanted: { url: string; volume: number } | null = null;
let music: { url: string; src: AudioBufferSourceNode; gain: GainNode } | null = null;

/** Music of the room on screen; fades over from the last one. Null for a room without any. */
export function setMusic(url: string | null, volume = 0.5) {
  if (url === (wanted?.url ?? null)) return;
  wanted = url ? { url, volume } : null;
  if (bed) void playMusic();
}

function dropMusic(fade: number) {
  if (!music || !ctx) return;
  const { src, gain } = music;
  music = null;
  const now = ctx.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(gain.gain.value, now);
  gain.gain.linearRampToValueAtTime(0, now + fade);
  src.stop(now + fade + 0.05);
}

async function playMusic() {
  const next = wanted;
  const c = ensure();
  if (!c || music?.url === next?.url) return;
  if (!next) return dropMusic(FADE);
  let buffer: AudioBuffer;
  try {
    buffer = await c.decodeAudioData(await (await fetch(next.url)).arrayBuffer());
  } catch {
    return dropMusic(FADE); // no music in this room: the room tone carries on
  }
  if (wanted !== next || !bed) return; // the player has walked on
  dropMusic(FADE);
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const gain = c.createGain();
  gain.gain.setValueAtTime(0, c.currentTime);
  gain.gain.linearRampToValueAtTime(next.volume, c.currentTime + FADE);
  src.connect(gain).connect(master!);
  src.start();
  music = { url: next.url, src, gain };
}

/** Room tone under the whole tape. Call from a user gesture. */
export function startBed() {
  const c = ensure();
  if (!c || bed) return;
  queueMicrotask(() => void playMusic()); // once the bed is in place
  const files = (pack?.bed?.length ?? 0) + Object.keys(pack?.sfx ?? {}).length;
  if (files && !beds.length && !Object.keys(cues).length) void load();
  if (pack?.bed?.length === 0) {
    bed = { stop() {} }; // the game asked for silent rooms
    return;
  }
  if (beds.length) {
    const gain = c.createGain();
    gain.gain.value = bedLevel;
    gain.connect(master!);
    bedGain = gain;
    const loops = beds.map((s) => sample(c, s, true, gain));
    bed = { stop: () => loops.forEach((l) => l.stop()) };
    return;
  }
  const hiss = noise(c, 2);
  hiss.loop = true;
  const lowpass = c.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 1400;
  const hissGain = c.createGain();
  hissGain.gain.value = 0.035;
  hiss.connect(lowpass).connect(hissGain).connect(master!);
  const hum = c.createOscillator();
  hum.frequency.value = 50;
  const humGain = c.createGain();
  humGain.gain.value = 0.03;
  hum.connect(humGain).connect(master!);
  hiss.start();
  hum.start();
  // Only a wall clock over the hum: no tune. A game brings its own bed if it wants more.
  const music = window.setInterval(() => {
    if (ctx?.state === 'running') burst(c, 1800, 6, 0.012, 0.03);
  }, 1000);
  bed = {
    stop() {
      hiss.stop();
      hum.stop();
      clearInterval(music);
    },
  };
}

export function stopBed() {
  dropMusic(0.3);
  bed?.stop();
  bed = null;
}
