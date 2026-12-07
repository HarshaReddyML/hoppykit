'use client';
import { useEffect, useState } from 'react';
import { say, shuffle, tone } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

const faces = [
  { name: 'sun', el: <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="9" fill="#ffb800" />{Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return <line key={i} x1={20 + 13 * Math.cos(a)} y1={20 + 13 * Math.sin(a)} x2={20 + 18 * Math.cos(a)} y2={20 + 18 * Math.sin(a)} stroke="#ffb800" strokeWidth="3" strokeLinecap="round" />; })}</svg> },
  { name: 'heart', el: <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34 C4 22 6 8 14 8 C18 8 20 12 20 12 C20 12 22 8 26 8 C34 8 36 22 20 34Z" fill="#e8343c" /></svg> },
  { name: 'tree', el: <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="17" y="26" width="6" height="10" fill="#7a4a1d" /><circle cx="20" cy="17" r="12" fill="#3bb54a" /></svg> },
  { name: 'moon', el: <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M26 6 A14 14 0 1 0 34 26 A11 11 0 1 1 26 6Z" fill="#5b6cff" /></svg> },
  { name: 'fish', el: <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 20 C10 10 24 10 28 20 C24 30 10 30 4 20Z" fill="#3fb6ff" /><path d="M28 20 L36 12 L36 28Z" fill="#3fb6ff" /><circle cx="12" cy="18" r="2" fill="#1f2a16" /></svg> },
  { name: 'flower', el: <svg viewBox="0 0 40 40" aria-hidden="true">{[0, 72, 144, 216, 288].map(d => <circle key={d} cx={20 + 8 * Math.cos(d * Math.PI / 180)} cy={18 + 8 * Math.sin(d * Math.PI / 180)} r="6" fill="#ff4f8b" />)}<circle cx="20" cy="18" r="5" fill="#ffd23f" /></svg> },
  { name: 'star', el: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#ff8a00" /></svg> },
  { name: 'boat', el: <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 26 H34 L28 34 H12Z" fill="#9b5de5" /><path d="M20 6 V24 H8Z" fill="#1fb5a8" /></svg> },
];

export default function MemoryMatch() {
  const [pairs, setPairs] = useState(4);
  const [deck, setDeck] = useState<number[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const win = useWin();

  const deal = (p = pairs) => { setDeck(shuffle([...Array(p).keys(), ...Array(p).keys()])); setOpen([]); setDone(new Set()); setMoves(0); };
  useEffect(() => { deal(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || done.has(deck[i])) return;
    const o = [...open, i]; setOpen(o); tone(520, 0.15);
    if (o.length === 2) {
      setMoves(m => m + 1);
      if (deck[o[0]] === deck[o[1]]) {
        const d = new Set(done); d.add(deck[i]);
        setTimeout(() => { setDone(d); setOpen([]); say(faces[deck[i]].name); if (d.size === pairs) win('You found them all!'); }, 400);
      } else setTimeout(() => setOpen([]), 900);
    }
  };

  const cols = pairs <= 4 ? 4 : pairs <= 6 ? 4 : 4;
  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <span style={{ fontWeight: 800 }}>Pairs:</span>
        {[4, 6, 8].map(p => <button key={p} className="btn" aria-pressed={pairs === p} style={pairs === p ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined} onClick={() => { setPairs(p); deal(p); }}>{p}</button>)}
        <span className="muted">Turns: {moves}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))`, gap: 12, maxWidth: 640, margin: '0 auto' }}>
        {deck.map((f, i) => {
          const shown = open.includes(i) || done.has(f);
          return (
            <button key={i} onClick={() => flip(i)} aria-label={shown ? faces[f].name : 'Hidden card'}
              style={{ aspectRatio: '1', borderRadius: 18, border: 'var(--border)', boxShadow: shown ? 'none' : 'var(--shadow)', padding: '14%',
                background: shown ? 'var(--card)' : 'var(--acc)', opacity: done.has(f) ? 0.55 : 1, transition: 'background .15s' }}>
              {shown ? faces[f].el : <span style={{ fontFamily: 'var(--head)', fontSize: 'clamp(28px,6vw,48px)', fontWeight: 700, color: 'var(--acc-ink)' }}>?</span>}
            </button>
          );
        })}
      </div>
      <div className="row" style={{ marginTop: 14, justifyContent: 'center' }}><button className="btn go" onClick={() => deal()}>New game</button></div>
    </>
  );
}
