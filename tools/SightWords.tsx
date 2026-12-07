'use client';
import { useEffect, useState } from 'react';
import { say, shuffle } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

// Dolch pre-primer and primer sight words.
const lists: Record<string, string[]> = {
  'Starter': ['a', 'and', 'away', 'big', 'blue', 'can', 'come', 'down', 'find', 'for', 'funny', 'go', 'help', 'here', 'I', 'in', 'is', 'it', 'jump', 'little', 'look', 'make', 'me', 'my', 'not', 'one', 'play', 'red', 'run', 'said', 'see', 'the', 'three', 'to', 'two', 'up', 'we', 'where', 'yellow', 'you'],
  'Next step': ['all', 'am', 'are', 'at', 'ate', 'be', 'black', 'brown', 'but', 'came', 'did', 'do', 'eat', 'four', 'get', 'good', 'have', 'he', 'into', 'like', 'must', 'new', 'no', 'now', 'on', 'our', 'out', 'please', 'pretty', 'ran', 'ride', 'saw', 'say', 'she', 'so', 'soon', 'that', 'there', 'they', 'this', 'too', 'under', 'want', 'was', 'well', 'went', 'what', 'white', 'who', 'will', 'with', 'yes'],
};

export default function SightWords() {
  const [list, setList] = useState('Starter');
  const [mode, setMode] = useState<'cards' | 'quiz'>('cards');
  const [deck, setDeck] = useState(lists.Starter);
  useEffect(() => { setDeck(shuffle(lists.Starter)); }, []);
  const [i, setI] = useState(0);
  const [known, setKnown] = useState(0);
  const [q, setQ] = useState<{ word: string; opts: string[] } | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const win = useWin();
  const word = deck[i % deck.length];

  const pickList = (l: string) => { setList(l); setDeck(shuffle(lists[l])); setI(0); setKnown(0); setQ(null); };
  const next = () => { const n = i + 1; setI(n); say(deck[n % deck.length]); };
  const ask = () => {
    const w = lists[list][Math.floor(Math.random() * lists[list].length)];
    const opts = shuffle([w, ...shuffle(lists[list].filter(x => x !== w)).slice(0, 2)]);
    setQ({ word: w, opts }); setWrong([]); say(`Find the word: ${w}`);
  };
  const pick = (o: string) => {
    if (!q) return;
    if (o === q.word) { win(`Yes! ${q.word}`); setTimeout(ask, 1500); } else { setWrong([...wrong, o]); say(`That says ${o}. Try again!`); }
  };

  const tabBtn = (on: boolean) => on ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined;
  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        {Object.keys(lists).map(l => <button key={l} className="btn" aria-pressed={list === l} style={tabBtn(list === l)} onClick={() => pickList(l)}>{l} words</button>)}
        <span style={{ width: 12 }} />
        <button className="btn" aria-pressed={mode === 'cards'} style={tabBtn(mode === 'cards')} onClick={() => { setMode('cards'); setQ(null); }}>Flashcards</button>
        <button className="btn" aria-pressed={mode === 'quiz'} style={tabBtn(mode === 'quiz')} onClick={() => { setMode('quiz'); ask(); }}>Listen & find</button>
      </div>

      {mode === 'cards' ? (
        <>
          <button onClick={() => say(word)} aria-label={`Say ${word}`}
            style={{ width: '100%', minHeight: 'min(42vh, 300px)', background: 'var(--stage)', border: 'var(--border)', borderRadius: 24, fontFamily: 'var(--font)', fontWeight: 800, fontSize: 'clamp(64px, 16vw, 150px)', color: 'var(--ink)' }}>
            {word}
          </button>
          <p className="muted" style={{ margin: '10px 0 0' }}>Tap the word to hear it. Card {(i % deck.length) + 1} of {deck.length} · known {known}</p>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={next}>Practise again later</button>
            <button className="btn go" onClick={() => { const k = known + 1; setKnown(k); if (k % 5 === 0) win(`${k} words!`); next(); }}>I know it!</button>
          </div>
        </>
      ) : q && (
        <>
          <div className="row" style={{ marginBottom: 12 }}>
            <button className="btn say" onClick={() => say(`Find the word: ${q.word}`)}>Hear the word again</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 12 }}>
            {q.opts.map(o => (
              <button key={o} onClick={() => pick(o)} disabled={wrong.includes(o)}
                style={{ minHeight: 120, borderRadius: 22, border: 'var(--border)', fontSize: 'clamp(30px, 6vw, 54px)', fontWeight: 800, background: wrong.includes(o) ? 'var(--bg)' : 'var(--card)', color: 'var(--ink)', boxShadow: 'var(--shadow)', opacity: wrong.includes(o) ? 0.4 : 1 }}>{o}</button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
