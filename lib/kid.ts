'use client';
import { useEffect, useState, useCallback } from 'react';

export function read<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
}
export function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage off */ }
}

/** A value kept on this device only. */
export function useLocal<T>(key: string, fallback: T) {
  const [v, setV] = useState<T>(fallback);
  useEffect(() => { setV(read(key, fallback)); }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = useCallback((n: T) => { setV(n); write(key, n); window.dispatchEvent(new CustomEvent('hk:' + key, { detail: n })); }, [key]);
  useEffect(() => {
    const h = (e: Event) => setV((e as CustomEvent).detail as T);
    window.addEventListener('hk:' + key, h);
    return () => window.removeEventListener('hk:' + key, h);
  }, [key]);
  return [v, set] as const;
}

export function say(text: string) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9; u.pitch = 1.15;
    speechSynthesis.speak(u);
  } catch { /* no speech */ }
}

let ac: AudioContext | null = null;
export function tone(freq: number, dur = 0.6, type: OscillatorType = 'triangle', vol = 0.3) {
  try {
    ac = ac || new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.05);
  } catch { /* no audio */ }
}

export function addStar() {
  const n = read<number>('hk-stars', 0) + 1;
  write('hk-stars', n);
  window.dispatchEvent(new CustomEvent('hk:hk-stars', { detail: n }));
}

export const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/** Size a canvas to its box at device pixel ratio; returns 2d context in CSS px. */
export function fitCanvas(cv: HTMLCanvasElement) {
  const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
  cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d));
  const c = cv.getContext('2d')!; c.setTransform(d, 0, 0, d, 0, 0);
  return { c, w: r.width, h: r.height };
}

export function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Simple synthesised drum sounds for the drum pad. */
export function drum(kind: 'kick' | 'snare' | 'hat' | 'clap' | 'tom' | 'cow' | 'shaker' | 'boom') {
  try {
    ac = ac || new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
    const noise = (dur: number, hp: number, vol: number) => {
      const b = ac!.createBuffer(1, Math.floor(ac!.sampleRate * dur), ac!.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ac!.createBufferSource(); src.buffer = b; const f = ac!.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
      const ng = ac!.createGain(); ng.gain.setValueAtTime(vol, t); ng.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(f).connect(ng).connect(ac!.destination); src.start(t);
    };
    const osc = (f0: number, f1: number, dur: number, vol: number, type: OscillatorType = 'sine') => {
      const o = ac!.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      const og = ac!.createGain(); og.gain.setValueAtTime(vol, t); og.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(og).connect(ac!.destination); o.start(t); o.stop(t + dur + 0.05);
    };
    if (kind === 'kick') osc(150, 40, 0.4, 0.9);
    if (kind === 'boom') osc(90, 30, 0.8, 0.9);
    if (kind === 'tom') osc(220, 90, 0.35, 0.7);
    if (kind === 'snare') { noise(0.2, 1200, 0.5); osc(200, 120, 0.12, 0.3, 'triangle'); }
    if (kind === 'hat') noise(0.06, 7000, 0.35);
    if (kind === 'shaker') noise(0.15, 5000, 0.2);
    if (kind === 'clap') { noise(0.03, 1500, 0.6); setTimeout(() => noise(0.12, 1500, 0.5), 25); }
    if (kind === 'cow') { osc(560, 540, 0.3, 0.25, 'square'); osc(845, 820, 0.3, 0.2, 'square'); }
    g.disconnect();
  } catch { /* no audio */ }
}
