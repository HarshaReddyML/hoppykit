'use client';
import { ReactNode, useEffect, useState } from 'react';
import { say } from '@/lib/kid';
import { useWin } from './ToolShell';

export type QOption = { key: string; label: ReactNode; aria?: string; speak?: string };
export type Q = { prompt: ReactNode; speak: string; visual?: ReactNode; options: QOption[]; answer: string; praise: string; hint?: string };

/** Shared multiple-choice engine: shows a question, big answer buttons, cheers and moves on. */
export default function Quiz({ make, deps = [], cols = 3, optionSize = 44, controls }: {
  make: () => Q; deps?: unknown[]; cols?: number; optionSize?: number; controls?: ReactNode;
}) {
  const [q, setQ] = useState<Q | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const win = useWin();
  const next = () => { const n = make(); setQ(n); setWrong([]); say(n.speak); };
  useEffect(() => { next(); }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  if (!q) return null;

  const pick = (o: QOption) => {
    if (o.key === q.answer) { win(q.praise); setTimeout(next, 1700); }
    else { setWrong([...wrong, o.key]); say(o.speak ? `${o.speak}. ${q.hint || 'Try again!'}` : q.hint || 'Try again!'); }
  };

  return (
    <>
      {controls && <div className="row" style={{ marginBottom: 12 }}>{controls}</div>}
      {q.visual && <div style={{ background: 'var(--stage)', border: 'var(--border)', borderRadius: 18, padding: 18, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center', minHeight: 150 }}>{q.visual}</div>}
      <p style={{ fontFamily: 'var(--head)', fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 700, margin: '14px 0 12px', lineHeight: 1.1 }}>{q.prompt}</p>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))`, gap: 12 }}>
        {q.options.map(o => {
          const off = wrong.includes(o.key);
          return (
            <button key={o.key} onClick={() => pick(o)} disabled={off} aria-label={o.aria}
              style={{ minHeight: 84, borderRadius: 22, border: 'var(--border)', fontSize: optionSize, fontWeight: 800, lineHeight: 1.1, padding: 10,
                background: off ? 'var(--bg)' : 'var(--card)', color: 'var(--ink)', boxShadow: off ? 'none' : 'var(--shadow)', opacity: off ? 0.35 : 1 }}>{o.label}</button>
          );
        })}
      </div>
      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn say" onClick={() => say(q.speak)}>Hear the question</button>
        <button className="btn go" onClick={next}>Skip</button>
      </div>
    </>
  );
}

export const pickN = <T,>(arr: T[], n: number, not?: T[]) => {
  const pool = arr.filter(x => !not?.includes(x)); const out: T[] = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  return out;
};
export const rand = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
