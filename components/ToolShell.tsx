'use client';
import { createContext, useContext, useRef, useState, useCallback } from 'react';
import { addStar, say } from '@/lib/kid';

type Win = (msg?: string) => void;
const WinCtx = createContext<Win>(() => {});
export const useWin = () => useContext(WinCtx);

const cheers = ['Great job!', 'You did it!', 'Super star!', 'Hooray!', 'Amazing!'];

export default function ToolShell({ title, hint, speak, children }: { title: string; hint: string; speak: string; children: React.ReactNode }) {
  const [msg, setMsg] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const win = useCallback<Win>((m) => {
    const text = m || cheers[Math.floor(Math.random() * cheers.length)];
    addStar(); setMsg(text); say(text);
    clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(''), 1600);
  }, []);
  return (
    <WinCtx.Provider value={win}>
      <section className="wrap band">
        <div className="card" style={{ padding: 'clamp(14px,3vw,26px)', position: 'relative' }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <h1 style={{ fontSize: 'clamp(32px,5vw,48px)' }}>{title}</h1>
            <button className="btn say" onClick={() => say(speak)}>Hear it</button>
          </div>
          <p className="muted" style={{ margin: '0 0 16px' }}>{hint}</p>
          {children}
          <div aria-live="assertive" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', opacity: msg ? 1 : 0, transition: 'opacity .25s' }}>
            {msg && <div style={{ background: 'var(--acc2)', color: 'var(--acc2-ink)', border: 'var(--border)', fontFamily: 'var(--head)', fontSize: 'clamp(28px,6vw,52px)', fontWeight: 700, padding: '16px 28px', borderRadius: 28, maxWidth: 'min(86vw, 620px)', width: 'max-content', textAlign: 'center', lineHeight: 1.05, boxShadow: 'var(--shadow)', animation: 'pop .5s' }}>{msg}</div>}
          </div>
        </div>
      </section>
    </WinCtx.Provider>
  );
}
