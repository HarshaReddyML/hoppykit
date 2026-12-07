'use client';
import { useEffect, useRef, useState } from 'react';
import { tone } from '@/lib/kid';

const notes: [string, number, string][] = [
  ['Do', 261.63, '#ff4f8b'], ['Re', 293.66, '#ff8a00'], ['Mi', 329.63, '#e0a800'], ['Fa', 349.23, '#3bb54a'],
  ['So', 392.0, '#1fb5a8'], ['La', 440.0, '#3fb6ff'], ['Ti', 493.88, '#5b6cff'], ['Do', 523.25, '#9b5de5'],
];
const songs: Record<string, number[]> = {
  'Twinkle Twinkle': [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0],
  'Mary Had a Little Lamb': [2, 1, 0, 1, 2, 2, 2, -1, 1, 1, 1, -1, 2, 4, 4],
  'Scale up and down': [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0],
};

export default function MusicKeys() {
  const [hit, setHit] = useState(-1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const play = (i: number) => { tone(notes[i][1], 0.7); setHit(i); setTimeout(() => setHit(h => (h === i ? -1 : h)), 180); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (/^[1-8]$/.test(e.key)) play(Number(e.key) - 1); };
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); timers.current.forEach(clearTimeout); };
  }, []);

  const song = (name: string) => {
    timers.current.forEach(clearTimeout);
    timers.current = songs[name].map((n, i) => setTimeout(() => { if (n >= 0) play(n); }, i * 420));
  };

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8,minmax(0,1fr))', gap: 8, height: 'min(46vh, 320px)' }}>
        {notes.map((n, i) => (
          <button key={i} onPointerDown={() => play(i)} aria-label={`${n[0]} note`}
            style={{ background: n[2], color: '#fff', border: 'var(--border)', borderRadius: '0 0 18px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 14,
              fontWeight: 800, fontSize: 'clamp(14px, 2.6vw, 22px)', boxShadow: 'inset 0 -10px 0 rgba(0,0,0,.18)', transform: hit === i ? 'translateY(6px)' : 'none', filter: hit === i ? 'brightness(1.15)' : 'none', transition: 'transform .08s' }}>
            {n[0]}<small style={{ fontSize: 13, opacity: 0.9 }}>{i + 1}</small>
          </button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 14 }}>
        {Object.keys(songs).map(s => <button key={s} className="btn say" onClick={() => song(s)}>Play “{s}”</button>)}
      </div>
    </>
  );
}
