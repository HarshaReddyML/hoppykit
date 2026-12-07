'use client';
import { useEffect, useState } from 'react';
import { say, shuffle, useLocal } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';
import { currencies } from '@/lib/catalog';

type Coin = { v: number; label: string; color: string; size: number };
const gold = '#e6b94a', silver = '#c9ccd1', copper = '#c97a43', bi = '#d9c27a';
// v is in the currency's smallest unit (cents, paise, yen...)
const coins: Record<string, { exp: number; list: Coin[] }> = {
  USD: { exp: 2, list: [{ v: 1, label: '1¢', color: copper, size: 58 }, { v: 5, label: '5¢', color: silver, size: 64 }, { v: 10, label: '10¢', color: silver, size: 54 }, { v: 25, label: '25¢', color: silver, size: 72 }] },
  EUR: { exp: 2, list: [{ v: 1, label: '1c', color: copper, size: 48 }, { v: 2, label: '2c', color: copper, size: 54 }, { v: 5, label: '5c', color: copper, size: 60 }, { v: 10, label: '10c', color: gold, size: 56 }, { v: 20, label: '20c', color: gold, size: 64 }, { v: 50, label: '50c', color: gold, size: 70 }, { v: 100, label: '€1', color: bi, size: 68 }, { v: 200, label: '€2', color: bi, size: 74 }] },
  INR: { exp: 2, list: [{ v: 100, label: '₹1', color: silver, size: 60 }, { v: 200, label: '₹2', color: silver, size: 64 }, { v: 500, label: '₹5', color: gold, size: 66 }, { v: 1000, label: '₹10', color: bi, size: 70 }, { v: 2000, label: '₹20', color: bi, size: 74 }] },
  CNY: { exp: 2, list: [{ v: 10, label: '1角', color: silver, size: 54 }, { v: 50, label: '5角', color: gold, size: 60 }, { v: 100, label: '¥1', color: silver, size: 70 }] },
  IDR: { exp: 0, list: [{ v: 100, label: '100', color: silver, size: 58 }, { v: 200, label: '200', color: silver, size: 62 }, { v: 500, label: '500', color: gold, size: 66 }, { v: 1000, label: '1000', color: bi, size: 72 }] },
  NGN: { exp: 2, list: [{ v: 50, label: '50k', color: copper, size: 56 }, { v: 100, label: '₦1', color: bi, size: 64 }, { v: 200, label: '₦2', color: bi, size: 70 }] },
  BRL: { exp: 2, list: [{ v: 5, label: '5c', color: copper, size: 54 }, { v: 10, label: '10c', color: gold, size: 56 }, { v: 25, label: '25c', color: gold, size: 62 }, { v: 50, label: '50c', color: silver, size: 66 }, { v: 100, label: 'R$1', color: bi, size: 72 }] },
  XOF: { exp: 0, list: [{ v: 5, label: '5', color: gold, size: 52 }, { v: 10, label: '10', color: gold, size: 56 }, { v: 25, label: '25', color: gold, size: 60 }, { v: 50, label: '50', color: silver, size: 64 }, { v: 100, label: '100', color: silver, size: 68 }, { v: 200, label: '200', color: bi, size: 72 }, { v: 500, label: '500', color: bi, size: 76 }] },
  RUB: { exp: 2, list: [{ v: 100, label: '₽1', color: silver, size: 56 }, { v: 200, label: '₽2', color: silver, size: 60 }, { v: 500, label: '₽5', color: silver, size: 66 }, { v: 1000, label: '₽10', color: gold, size: 68 }] },
  MXN: { exp: 2, list: [{ v: 100, label: '$1', color: bi, size: 58 }, { v: 200, label: '$2', color: bi, size: 62 }, { v: 500, label: '$5', color: bi, size: 68 }, { v: 1000, label: '$10', color: bi, size: 74 }] },
  JPY: { exp: 0, list: [{ v: 1, label: '1', color: silver, size: 54 }, { v: 5, label: '5', color: gold, size: 58 }, { v: 10, label: '10', color: copper, size: 62 }, { v: 50, label: '50', color: silver, size: 60 }, { v: 100, label: '100', color: silver, size: 66 }, { v: 500, label: '500', color: gold, size: 72 }] },
  GBP: { exp: 2, list: [{ v: 1, label: '1p', color: copper, size: 52 }, { v: 2, label: '2p', color: copper, size: 60 }, { v: 5, label: '5p', color: silver, size: 46 }, { v: 10, label: '10p', color: silver, size: 62 }, { v: 20, label: '20p', color: silver, size: 56 }, { v: 50, label: '50p', color: silver, size: 66 }, { v: 100, label: '£1', color: bi, size: 64 }, { v: 200, label: '£2', color: bi, size: 72 }] },
};

function guessCurrency() {
  try {
    const loc = new Intl.Locale(navigator.language).maximize();
    const r = loc.region || 'US';
    return currencies.find(c => c.regions.includes(r))?.code || 'USD';
  } catch { return 'USD'; }
}
const fmt = (code: string, v: number) => {
  const { exp } = coins[code];
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: code, minimumFractionDigits: exp, maximumFractionDigits: exp }).format(v / 10 ** exp); }
  catch { return `${v / 10 ** exp} ${code}`; }
};

export default function CoinCounter() {
  const [code, setCode] = useLocal<string>('hk-currency', '');
  const [count, setCount] = useState(3);
  const [q, setQ] = useState<{ hand: Coin[]; opts: number[] } | null>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const win = useWin();
  const cur = coins[code] ? code : '';

  useEffect(() => { if (!code) setCode(guessCurrency()); }, [code, setCode]);

  const next = (c = cur, n = count) => {
    if (!c) return;
    const list = coins[c].list.slice(0, n <= 2 ? 3 : undefined);
    const hand = Array.from({ length: n }, () => list[Math.floor(Math.random() * list.length)]).sort((a, b) => b.v - a.v);
    const total = hand.reduce((s, x) => s + x.v, 0);
    const step = list[0].v, o = new Set([total]);
    while (o.size < 3) { const x = total + step * (Math.floor(Math.random() * 7) - 3) * (Math.random() < 0.5 ? 1 : list[1].v / step); if (x > 0) o.add(Math.round(x)); }
    setQ({ hand, opts: shuffle([...o]) }); setWrong([]);
  };
  useEffect(() => { next(); }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!cur || !q) return <p>Getting your coins ready…</p>;
  const total = q.hand.reduce((s, x) => s + x.v, 0);
  const pick = (x: number) => {
    if (x === total) { win(`Yes! ${fmt(cur, total)}`); setTimeout(() => next(), 1600); }
    else { setWrong([...wrong, x]); say('Add up the coins again!'); }
  };

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <label style={{ fontWeight: 800 }} htmlFor="cur">Coins from:</label>
        <select id="cur" value={cur} onChange={e => setCode(e.target.value)}
          style={{ font: 'inherit', fontSize: 17, minHeight: 48, padding: '0 12px', borderRadius: 14, border: 'var(--border)', background: 'var(--card)', color: 'var(--ink)' }}>
          {currencies.map(c => <option key={c.code} value={c.code}>{c.name} ({c.symbol})</option>)}
        </select>
        <span style={{ fontWeight: 800, marginLeft: 8 }}>Coins:</span>
        {[2, 3, 4].map(n => <button key={n} className="btn" aria-pressed={count === n} style={count === n ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined} onClick={() => { setCount(n); next(cur, n); }}>{n}</button>)}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', alignItems: 'center', minHeight: 150, background: 'var(--stage)', border: 'var(--border)', borderRadius: 18, padding: 18 }}>
        {q.hand.map((c, k) => (
          <span key={k + '-' + total} aria-label={c.label} style={{ width: c.size * 1.25, height: c.size * 1.25, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #fff8 0, transparent 40%), ${c.color}`, border: '4px solid #0003', boxShadow: 'inset 0 -6px 0 #0002, 0 3px 0 #0003', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: c.size * 0.32, color: '#2b2622', animation: `pop .35s ${k * 80}ms both` }}>{c.label}</span>
        ))}
      </div>
      <p style={{ fontSize: 22, fontWeight: 800, margin: '14px 0 10px' }}>How much money is this?</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 12 }}>
        {q.opts.map(x => (
          <button key={x} onClick={() => pick(x)} disabled={wrong.includes(x)}
            style={{ minHeight: 76, borderRadius: 20, border: 'var(--border)', fontSize: 'clamp(20px, 4vw, 32px)', fontWeight: 800, background: wrong.includes(x) ? 'var(--bg)' : 'var(--acc2)', color: 'var(--acc2-ink)', boxShadow: 'var(--shadow)', opacity: wrong.includes(x) ? 0.4 : 1 }}>{fmt(cur, x)}</button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 14 }}><button className="btn go" onClick={() => next()}>New coins</button></div>
    </>
  );
}
