'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { fitCanvas, say, cssVar } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

const words: Record<string, string> = { A: 'Apple', B: 'Ball', C: 'Cat', D: 'Dog', E: 'Egg', F: 'Fish', G: 'Goat', H: 'Hat', I: 'Igloo', J: 'Jelly', K: 'Kite', L: 'Lion', M: 'Moon', N: 'Nest', O: 'Owl', P: 'Pig', Q: 'Queen', R: 'Rain', S: 'Sun', T: 'Tree', U: 'Umbrella', V: 'Van', W: 'Whale', X: 'Xylophone', Y: 'Yo-yo', Z: 'Zebra' };
const numberWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

export default function Trace({ mode }: { mode: 'letters' | 'numbers' }) {
  const items = mode === 'letters' ? Object.keys(words) : numberWords.map((_, i) => String(i));
  const [i, setI] = useState(0);
  const [lower, setLower] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);
  const st = useRef({ w: 0, h: 0, mask: null as HTMLCanvasElement | null, ink: null as HTMLCanvasElement | null, last: [0, 0], down: false, won: false });
  const win = useWin();
  const glyph = mode === 'letters' && lower ? items[i].toLowerCase() : items[i];
  const label = mode === 'letters' ? `${items[i]} is for ${words[items[i]]}` : `${numberWords[i]}`;

  const font = (h: number, w: number) => `700 ${Math.min(h * 0.82, w * 0.8)}px Nunito, Arial, sans-serif`;
  const render = useCallback(() => {
    const s = st.current, c = cv.current?.getContext('2d'); if (!c || !s.ink) return;
    c.clearRect(0, 0, s.w, s.h);
    c.font = font(s.h, s.w); c.textAlign = 'center'; c.textBaseline = 'middle';
    const acc = cssVar('--acc') || '#ff7a59';
    c.globalAlpha = 0.14; c.fillStyle = acc; c.fillText(glyph, s.w / 2, s.h / 2 + 6); c.globalAlpha = 1;
    c.setLineDash([8, 10]); c.lineWidth = 4; c.strokeStyle = acc; c.strokeText(glyph, s.w / 2, s.h / 2 + 6); c.setLineDash([]);
    c.drawImage(s.ink, 0, 0, s.w, s.h);
  }, [glyph]);

  const setup = useCallback(() => {
    const el = cv.current; if (!el) return;
    const { w, h } = fitCanvas(el); const s = st.current; s.w = w; s.h = h; s.won = false;
    const m = document.createElement('canvas'); m.width = w; m.height = h;
    const mc = m.getContext('2d')!; mc.font = font(h, w); mc.textAlign = 'center'; mc.textBaseline = 'middle'; mc.fillText(glyph, w / 2, h / 2 + 6);
    s.mask = m; const ink = document.createElement('canvas'); ink.width = w; ink.height = h; s.ink = ink;
    render();
  }, [glyph, render]);

  useEffect(() => {
    setup();
    const ro = new ResizeObserver(setup); if (cv.current) ro.observe(cv.current);
    document.fonts?.ready.then(setup);
    return () => ro.disconnect();
  }, [setup]);

  const pos = (e: React.PointerEvent) => { const r = cv.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const stroke = (x: number, y: number) => {
    const s = st.current, k = s.ink!.getContext('2d')!;
    k.strokeStyle = cssVar('--p3') || '#3fb6ff'; k.lineCap = k.lineJoin = 'round'; k.lineWidth = Math.max(18, Math.min(s.w, s.h) * 0.07);
    k.beginPath(); k.moveTo(s.last[0], s.last[1]); k.lineTo(x, y); k.stroke(); s.last = [x, y]; render();
  };
  const check = () => {
    const s = st.current; if (s.won || !s.mask || !s.ink) return;
    const a = s.mask.getContext('2d')!.getImageData(0, 0, s.w, s.h).data, b = s.ink.getContext('2d')!.getImageData(0, 0, s.w, s.h).data;
    let tot = 0, hit = 0, out = 0;
    for (let p = 3; p < a.length; p += 16) { if (a[p] > 100) { tot++; if (b[p] > 100) hit++; } else if (b[p] > 100) out++; }
    if (tot && hit / tot > 0.6 && out / tot < 2.5) { s.won = true; win(); }
  };
  const go = (d: number) => { const n = (i + d + items.length) % items.length; setI(n); say(mode === 'letters' ? items[n] : numberWords[n]); };

  return (
    <>
      <p style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800 }}>{label}</p>
      <canvas ref={cv} aria-label={`Tracing area for ${glyph}`} style={{ height: 'min(56vh, 440px)', background: 'var(--stage)', border: 'var(--border)' }}
        onPointerDown={e => { const s = st.current; s.down = true; s.last = pos(e); cv.current!.setPointerCapture(e.pointerId); stroke(s.last[0], s.last[1]); }}
        onPointerMove={e => { if (st.current.down) { const [x, y] = pos(e); stroke(x, y); } }}
        onPointerUp={() => { st.current.down = false; check(); }} onPointerCancel={() => { st.current.down = false; }} />
      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn" onClick={() => go(-1)}>◀ Back</button>
        <button className="btn" onClick={setup}>Try again</button>
        {mode === 'letters' && <button className="btn" aria-pressed={lower} onClick={() => setLower(!lower)}>{lower ? 'Big letters' : 'Small letters'}</button>}
        <button className="btn go" onClick={() => go(1)}>Next ▶</button>
      </div>
    </>
  );
}
