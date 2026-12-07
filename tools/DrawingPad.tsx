'use client';
import { useEffect, useRef, useState } from 'react';
import { fitCanvas } from '@/lib/kid';

const colors = ['#ff4f8b', '#e8343c', '#ff8a00', '#ffd23f', '#3bb54a', '#3fb6ff', '#5b6cff', '#9b5de5', '#7a4a1d', '#2b2622'];

export default function DrawingPad() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(10);
  const [erase, setErase] = useState(false);
  const hist = useRef<ImageData[]>([]);
  const st = useRef({ down: false, last: [0, 0], w: 0, h: 0 });

  useEffect(() => {
    const el = cv.current!; const { w, h } = fitCanvas(el); st.current.w = w; st.current.h = h;
  }, []);

  const ctx = () => cv.current!.getContext('2d')!;
  const pos = (e: React.PointerEvent) => { const r = cv.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const line = (x: number, y: number) => {
    const c = ctx(), s = st.current;
    c.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    c.strokeStyle = color; c.lineWidth = erase ? size * 2.5 : size; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(s.last[0], s.last[1]); c.lineTo(x, y); c.stroke(); s.last = [x, y];
  };
  const snap = () => { const el = cv.current!; hist.current.push(ctx().getImageData(0, 0, el.width, el.height)); if (hist.current.length > 30) hist.current.shift(); };

  return (
    <>
      <div className="row" style={{ marginBottom: 12, gap: 8 }}>
        {colors.map((c, i) => (
          <button key={c} onClick={() => { setColor(c); setErase(false); }} aria-label={`Colour ${i + 1}`} aria-pressed={color === c && !erase}
            style={{ width: 44, height: 44, borderRadius: '50%', background: c, border: color === c && !erase ? '4px solid var(--ink)' : '3px solid var(--card)', boxShadow: '0 0 0 2px var(--ink)', padding: 0 }} />
        ))}
      </div>
      <canvas ref={cv} aria-label="Drawing area" style={{ height: 'min(58vh, 460px)', background: '#fff', border: 'var(--border)' }}
        onPointerDown={e => { snap(); st.current.down = true; st.current.last = pos(e); cv.current!.setPointerCapture(e.pointerId); const [x, y] = st.current.last; line(x + 0.1, y); }}
        onPointerMove={e => { if (st.current.down) { const [x, y] = pos(e); line(x, y); } }}
        onPointerUp={() => { st.current.down = false; }} onPointerCancel={() => { st.current.down = false; }} />
      <div className="row" style={{ marginTop: 14 }}>
        {[5, 10, 22].map(s => (
          <button key={s} className="btn" aria-label={`Brush size ${s}`} aria-pressed={size === s} onClick={() => setSize(s)} style={size === s ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined}>
            <span style={{ width: s, height: s, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
          </button>
        ))}
        <button className="btn" aria-pressed={erase} onClick={() => setErase(!erase)} style={erase ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined}>Eraser</button>
        <button className="btn" onClick={() => { const h = hist.current.pop(); if (h) ctx().putImageData(h, 0, 0); }}>Undo</button>
        <button className="btn go" onClick={() => { snap(); ctx().clearRect(0, 0, st.current.w, st.current.h); }}>Clear</button>
      </div>
    </>
  );
}
