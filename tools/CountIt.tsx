'use client';
import { useEffect, useState } from 'react';
import { say, shuffle } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

const things = [
  { name: 'apples', svg: (k: number) => <svg key={k} viewBox="0 0 60 64" aria-hidden="true"><path d="M30 18c-6-6-24-4-24 16 0 16 12 28 24 26 12 2 24-10 24-26 0-20-18-22-24-16z" fill="#e8343c" stroke="var(--frog-line)" strokeWidth="2" /><path d="M30 18c0-6 2-10 5-13" stroke="#7a4a1d" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M33 10c6-6 14-4 16-2-4 6-12 6-16 2z" fill="#3bb54a" /></svg> },
  { name: 'stars', svg: (k: number) => <svg key={k} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#ffb800" stroke="var(--frog-line)" strokeWidth="1" /></svg> },
  { name: 'fish', svg: (k: number) => <svg key={k} viewBox="0 0 64 40" aria-hidden="true"><path d="M6 20 C16 4 40 4 48 20 C40 36 16 36 6 20Z" fill="#3fb6ff" stroke="var(--frog-line)" strokeWidth="2" /><path d="M48 20 L60 8 L60 32Z" fill="#3fb6ff" stroke="var(--frog-line)" strokeWidth="2" /><circle cx="18" cy="18" r="3" fill="#1f2a16" /></svg> },
];

export default function CountIt() {
  const [max, setMax] = useState(10);
  const [round, setRound] = useState({ n: 3, thing: 0, opts: [2, 3, 4] });
  const [wrong, setWrong] = useState<number[]>([]);
  const win = useWin();

  const next = (m = max) => {
    const n = 1 + Math.floor(Math.random() * m);
    const o = new Set([n]); while (o.size < 3) { const x = n + Math.floor(Math.random() * 5) - 2; if (x >= 1 && x <= m + 2) o.add(x); }
    setRound({ n, thing: Math.floor(Math.random() * things.length), opts: shuffle([...o]) }); setWrong([]);
  };
  useEffect(() => { next(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const t = things[round.thing];
  const pick = (x: number) => {
    if (x === round.n) { win(`Yes! ${round.n} ${t.name}!`); setTimeout(() => next(), 1500); }
    else { setWrong([...wrong, x]); say('Oops, count again!'); }
  };

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <span style={{ fontWeight: 800 }}>Count up to:</span>
        {[5, 10, 20].map(m => <button key={m} className="btn" aria-pressed={max === m} style={max === m ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined} onClick={() => { setMax(m); next(m); }}>{m}</button>)}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', alignItems: 'center', minHeight: 160, background: 'var(--stage)', border: 'var(--border)', borderRadius: 18, padding: 18 }}>
        {Array.from({ length: round.n }, (_, k) => <span key={k + '-' + round.n + '-' + round.thing} style={{ width: 'clamp(40px, 8vw, 68px)', animation: `pop .35s ${k * 50}ms both` }}>{t.svg(k)}</span>)}
      </div>
      <p style={{ fontSize: 22, fontWeight: 800, margin: '14px 0 10px' }}>How many {t.name}?</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 12 }}>
        {round.opts.map(x => (
          <button key={x} onClick={() => pick(x)} disabled={wrong.includes(x)}
            style={{ minHeight: 84, borderRadius: 22, border: 'var(--border)', fontSize: 44, fontWeight: 800, background: wrong.includes(x) ? 'var(--bg)' : 'var(--acc2)', color: 'var(--acc2-ink)', boxShadow: 'var(--shadow)', opacity: wrong.includes(x) ? 0.4 : 1 }}>{x}</button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 14 }}><button className="btn go" onClick={() => next()}>New picture</button></div>
    </>
  );
}
