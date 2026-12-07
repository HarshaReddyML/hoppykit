'use client';
import { useState } from 'react';
import { say, shuffle } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

const animals = [
  { name: 'cow', pic: '🐄', sound: 'moo', home: 'farm' }, { name: 'pig', pic: '🐖', sound: 'oink oink', home: 'farm' },
  { name: 'sheep', pic: '🐑', sound: 'baa', home: 'farm' }, { name: 'duck', pic: '🦆', sound: 'quack quack', home: 'pond' },
  { name: 'dog', pic: '🐕', sound: 'woof woof', home: 'house' }, { name: 'cat', pic: '🐈', sound: 'meow', home: 'house' },
  { name: 'horse', pic: '🐎', sound: 'neigh', home: 'farm' }, { name: 'frog', pic: '🐸', sound: 'ribbit', home: 'pond' },
  { name: 'lion', pic: '🦁', sound: 'roar', home: 'savanna' }, { name: 'owl', pic: '🦉', sound: 'hoo hoo', home: 'forest' },
  { name: 'bee', pic: '🐝', sound: 'buzz', home: 'hive' }, { name: 'snake', pic: '🐍', sound: 'hiss', home: 'jungle' },
  { name: 'elephant', pic: '🐘', sound: 'toot', home: 'savanna' }, { name: 'monkey', pic: '🐒', sound: 'ooh ooh ah ah', home: 'jungle' },
  { name: 'rooster', pic: '🐓', sound: 'cock-a-doodle-doo', home: 'farm' }, { name: 'whale', pic: '🐋', sound: 'a long low song', home: 'ocean' },
];
type A = typeof animals[number];

export default function Animals() {
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [q, setQ] = useState<{ a: A; opts: A[] } | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const win = useWin();

  const tell = (a: A) => say(`The ${a.name} says ${a.sound}! ${a.name === 'bee' ? 'Bees live in a hive.' : `The ${a.name} lives in the ${a.home}.`}`);
  const ask = () => {
    const a = animals[Math.floor(Math.random() * animals.length)];
    setQ({ a, opts: shuffle([a, ...shuffle(animals.filter(x => x !== a)).slice(0, 3)]) }); setWrong([]);
    say(`Who says ${a.sound}?`);
  };
  const pick = (x: A) => {
    if (!q) return;
    if (x === q.a) { win(`Yes! The ${x.name} says ${x.sound}!`); setTimeout(ask, 1800); } else { setWrong([...wrong, x.name]); say(`The ${x.name} says ${x.sound}. Try again!`); }
  };
  const tab = (on: boolean) => on ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined;
  const cell = (a: A, onClick: () => void, dim = false) => (
    <button key={a.name} onClick={onClick} disabled={dim} aria-label={a.name}
      style={{ border: 'var(--border)', borderRadius: 20, background: 'var(--card)', boxShadow: dim ? 'none' : 'var(--shadow)', padding: '12px 6px', opacity: dim ? 0.35 : 1 }}>
      <span aria-hidden="true" style={{ display: 'block', fontSize: 'clamp(44px, 9vw, 72px)', lineHeight: 1.1 }}>{a.pic}</span>
      <span style={{ fontWeight: 800, fontSize: 17, textTransform: 'capitalize' }}>{a.name}</span>
    </button>
  );

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="btn" aria-pressed={mode === 'explore'} style={tab(mode === 'explore')} onClick={() => { setMode('explore'); setQ(null); }}>Explore</button>
        <button className="btn" aria-pressed={mode === 'quiz'} style={tab(mode === 'quiz')} onClick={() => { setMode('quiz'); ask(); }}>Who says that?</button>
        {mode === 'quiz' && q && <button className="btn say" onClick={() => say(`Who says ${q.a.sound}?`)}>Hear it again</button>}
      </div>
      {mode === 'quiz' && q && <p style={{ fontFamily: 'var(--head)', fontSize: 'clamp(30px, 6vw, 48px)', fontWeight: 700, margin: '4px 0 12px' }}>Who says “{q.a.sound}”?</p>}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${mode === 'quiz' ? 150 : 120}px, 1fr))`, gap: 12 }}>
        {mode === 'explore' ? animals.map(a => cell(a, () => tell(a))) : q?.opts.map(a => cell(a, () => pick(a), wrong.includes(a.name)))}
      </div>
      <p className="muted" style={{ margin: '12px 0 0', fontSize: 14 }}>Animal sounds are read aloud by your device&apos;s voice.</p>
    </>
  );
}
