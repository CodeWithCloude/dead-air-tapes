// Synthesised placeholder sound: tape hiss, mains hum and a few cues. Nothing is
// loaded from disk yet; swap `play` for sampled files once the real audio exists.
import { prefs } from '../prefs';
import type { Sfx } from './types';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let bed: { stop(): void } | null = null;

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
  switch (name) {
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
  }
}

/** Room tone under the whole tape. Call from a user gesture. */
export function startBed() {
  const c = ensure();
  if (!c || bed) return;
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
  bed = {
    stop() {
      hiss.stop();
      hum.stop();
    },
  };
}

export function stopBed() {
  bed?.stop();
  bed = null;
}
