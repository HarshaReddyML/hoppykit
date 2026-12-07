'use client';
import { useEffect, useState } from 'react';
import { say, shuffle } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

const Apple = ({ d = 0, green = false }: { d?: number; green?: boolean }) => (
  <svg viewBox="0 0 60 64" aria-hidden="true" style={{ width: 'clamp(34px, 6vw, 54px)', animation: `pop .35s ${d}ms both` }}>
    <path d="M30 18c-6-6-24-4-24 16 0 16 12 28 24 26 12 2 24-10 24-26 0-20-18-22-24-16z" fill={green ? '#6cc04a' : '#e8343c'} stroke="var(--frog-line)" strokeWidth="2" />
    <path d="M30 18c0-6 2-10 5-13" stroke="#7a4a1d" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
);

export default function AddApples() {
  const [max, setMax] = useState(5);
  const [q, setQ] = useState({ a: 1, b: 2, opts: [2, 3, 4] });
  const [wrong, setWrong] = useState<number[]>([]);
  const [showCount, setShowCount] = useState(false);
  const win = useWin();

  const next = (m = max) => {
    const a = 1 + Math.floor(Math.random() * (m - 1)), b = 1 + Math.floor(Math.random() * (m - a));
    const s = a + b, o = new Set([s]);
    while (o.size < 3) { const x = s + Math.floor(Math.random() * 5) - 2; if (x >= 1) o.add(x); }
    setQ({ a, b, opts: shuffle([...o]) }); setWrong([]); setShowCount(false);
  };
  useEffect(() => { next(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (x: number) => {
    if (x === q.a + q.b) { setShowCount(true); win(`${q.a} plus ${q.b} is ${x}!`); setTimeout(() => next(), 1700); }
    else { setWrong([...wrong, x]); say('Count all the apples together!'); }
  };

  const group = (n: number, green: boolean, off: number) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center', flex: '1 1 160px', minHeight: 120, background: 'var(--card)', border: 'var(--border)', borderRadius: 18, padding: 12 }}>
      {Array.from({ length: n }, (_, k) => <span key={k + '-' + q.a + q.b} style={{ position: 'relative' }}>
        <Apple d={(k + off) * 60} green={green} />
        {showCount && <b style={{ position: 'absolute', top: -6, right: -4, background: 'var(--acc2)', color: 'var(--acc2-ink)', borderRadius: 999, padding: '0 6px', fontSize: 13 }}>{k + 1 + off}</b>}
      </span>)}
    </div>
  );

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <span style={{ fontWeight: 800 }}>Totals up to:</span>
        {[5, 10, 20].map(m => <button key={m} className="btn" aria-pressed={max === m} style={max === m ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined} onClick={() => { setMax(m); next(m); }}>{m}</button>)}
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', background: 'var(--stage)', border: 'var(--border)', borderRadius: 18, padding: 14 }}>
        {group(q.a, false, 0)}
        <span style={{ fontFamily: 'var(--head)', fontSize: 56, fontWeight: 700 }}>+</span>
        {group(q.b, true, q.a)}
      </div>
      <p style={{ fontFamily: 'var(--head)', fontSize: 'clamp(40px, 8vw, 64px)', fontWeight: 700, textAlign: 'center', margin: '14px 0 10px' }}>{q.a} + {q.b} = ?</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 12 }}>
        {q.opts.map(x => (
          <button key={x} onClick={() => pick(x)} disabled={wrong.includes(x)}
            style={{ minHeight: 84, borderRadius: 22, border: 'var(--border)', fontSize: 44, fontWeight: 800, background: wrong.includes(x) ? 'var(--bg)' : 'var(--acc2)', color: 'var(--acc2-ink)', boxShadow: 'var(--shadow)', opacity: wrong.includes(x) ? 0.4 : 1 }}>{x}</button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn say" onClick={() => say(`What is ${q.a} plus ${q.b}?`)}>Read the sum</button>
        <button className="btn" onClick={() => setShowCount(true)}>Help me count</button>
        <button className="btn go" onClick={() => next()}>New sum</button>
      </div>
    </>
  );
}
