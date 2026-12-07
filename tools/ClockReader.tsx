'use client';
import { useEffect, useState } from 'react';
import { say, shuffle } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

type T = { h: number; m: number };
const fmt = (t: T, h24: boolean) => {
  const h = h24 ? t.h : ((t.h + 11) % 12) + 1;
  return `${h24 ? String(h).padStart(2, '0') : h}:${String(t.m).padStart(2, '0')}`;
};
const spoken = (t: T) => {
  const h = ((t.h + 11) % 12) + 1;
  return t.m === 0 ? `${h} o'clock` : t.m === 30 ? `half past ${h}` : t.m === 15 ? `quarter past ${h}` : t.m === 45 ? `quarter to ${(h % 12) + 1}` : `${h} ${t.m}`;
};

export default function ClockReader() {
  const [level, setLevel] = useState<0 | 1 | 2>(0); // 0: o'clock, 1: half & quarter, 2: 5 minutes
  const [h24, setH24] = useState(false);
  const [q, setQ] = useState<{ t: T; opts: T[] }>({ t: { h: 3, m: 0 }, opts: [] });
  const [wrong, setWrong] = useState<string[]>([]);
  const win = useWin();

  useEffect(() => {
    try { setH24(!new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hour12); } catch { /* keep 12h */ }
  }, []);

  const rand = (): T => {
    const steps = [[0], [0, 15, 30, 45], Array.from({ length: 12 }, (_, i) => i * 5)][level];
    return { h: Math.floor(Math.random() * 12) + (h24 && Math.random() < 0.5 ? 12 : 0), m: steps[Math.floor(Math.random() * steps.length)] };
  };
  const next = () => {
    const t = rand(); const opts = [t];
    while (opts.length < 3) { const o = rand(); if (!opts.some(x => x.h % 12 === o.h % 12 && x.m === o.m)) opts.push(o); }
    setQ({ t, opts: shuffle(opts) }); setWrong([]);
  };
  useEffect(() => { next(); }, [level, h24]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (o: T) => {
    const k = fmt(o, h24);
    if (o.h % 12 === q.t.h % 12 && o.m === q.t.m) { win(`Yes! It's ${spoken(q.t)}`); setTimeout(next, 1500); }
    else { setWrong([...wrong, k]); say('Look again at the hands!'); }
  };

  const hourA = ((q.t.h % 12) + q.t.m / 60) * 30, minA = q.t.m * 6;
  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        {["O'clock", 'Half & quarter', 'Every 5 minutes'].map((l, i) => (
          <button key={l} className="btn" aria-pressed={level === i} style={level === i ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined} onClick={() => setLevel(i as 0 | 1 | 2)}>{l}</button>
        ))}
        <button className="btn" aria-pressed={h24} onClick={() => setH24(!h24)}>{h24 ? '24-hour' : '12-hour'}</button>
      </div>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <svg viewBox="0 0 200 200" role="img" aria-label="Clock face" style={{ flex: '1 1 260px', maxWidth: 340 }}>
          <circle cx="100" cy="100" r="92" fill="var(--card)" stroke="var(--ink)" strokeWidth="6" />
          {Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return <text key={i} x={100 + 72 * Math.sin(a)} y={100 - 72 * Math.cos(a) + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--ink)" fontFamily="Nunito, sans-serif">{i + 1}</text>; })}
          {Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 86 : 82; return <line key={i} x1={100 + r1 * Math.sin(a)} y1={100 - r1 * Math.cos(a)} x2={100 + 90 * Math.sin(a)} y2={100 - 90 * Math.cos(a)} stroke="var(--ink)" strokeWidth={i % 5 ? 1 : 3} />; })}
          <line x1="100" y1="100" x2={100 + 45 * Math.sin(hourA * Math.PI / 180)} y2={100 - 45 * Math.cos(hourA * Math.PI / 180)} stroke="var(--acc)" strokeWidth="10" strokeLinecap="round" />
          <line x1="100" y1="100" x2={100 + 68 * Math.sin(minA * Math.PI / 180)} y2={100 - 68 * Math.cos(minA * Math.PI / 180)} stroke="var(--p3)" strokeWidth="6" strokeLinecap="round" />
          <circle cx="100" cy="100" r="7" fill="var(--ink)" />
        </svg>
        <div style={{ flex: '1 1 260px' }}>
          <p style={{ fontSize: 22, fontWeight: 800, margin: '0 0 6px' }}>What time is it?</p>
          <p className="muted" style={{ margin: '0 0 12px' }}>The short hand shows the hour. The long hand shows the minutes.</p>
          <div style={{ display: 'grid', gap: 10 }}>
            {q.opts.map(o => { const k = fmt(o, h24); return (
              <button key={k} onClick={() => pick(o)} disabled={wrong.includes(k)}
                style={{ minHeight: 64, borderRadius: 18, border: 'var(--border)', fontSize: 34, fontWeight: 800, background: wrong.includes(k) ? 'var(--bg)' : 'var(--acc2)', color: 'var(--acc2-ink)', boxShadow: 'var(--shadow)', opacity: wrong.includes(k) ? 0.4 : 1 }}>{k}</button>
            ); })}
          </div>
        </div>
      </div>
    </>
  );
}
