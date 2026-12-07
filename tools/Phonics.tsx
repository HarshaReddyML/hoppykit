'use client';
import { useState } from 'react';
import { say } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

// Speakable approximations of each letter sound, with an example word.
const sounds: [string, string, string][] = [
  ['A', 'ah', 'apple'], ['B', 'buh', 'ball'], ['C', 'kuh', 'cat'], ['D', 'duh', 'dog'], ['E', 'eh', 'egg'], ['F', 'fff', 'fish'],
  ['G', 'guh', 'goat'], ['H', 'huh', 'hat'], ['I', 'ih', 'igloo'], ['J', 'juh', 'jam'], ['K', 'kuh', 'kite'], ['L', 'lll', 'lion'],
  ['M', 'mmm', 'moon'], ['N', 'nnn', 'nest'], ['O', 'oh', 'octopus'], ['P', 'puh', 'pig'], ['Q', 'kwuh', 'queen'], ['R', 'rrr', 'rain'],
  ['S', 'sss', 'sun'], ['T', 'tuh', 'tree'], ['U', 'uh', 'umbrella'], ['V', 'vvv', 'van'], ['W', 'wuh', 'whale'], ['X', 'ks', 'fox'],
  ['Y', 'yuh', 'yo-yo'], ['Z', 'zzz', 'zebra'],
];

export default function Phonics() {
  const [heard, setHeard] = useState<Set<string>>(new Set());
  const [quiz, setQuiz] = useState<[string, string, string] | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const win = useWin();

  const tap = (s: [string, string, string]) => {
    if (quiz) {
      if (s[0] === quiz[0]) { win(`Yes! ${s[0]} says ${s[1]}`); setQuiz(null); setWrong([]); }
      else { setWrong([...wrong, s[0]]); say('Try again!'); }
      return;
    }
    say(`${s[0]}. ${s[1]}. ${s[1]} as in ${s[2]}.`);
    const n = new Set(heard); n.add(s[0]); setHeard(n);
  };
  const startQuiz = () => {
    const q = sounds[Math.floor(Math.random() * sounds.length)];
    setQuiz(q); setWrong([]); say(`Which letter says ${q[1]}? ${q[1]} as in ${q[2]}.`);
  };

  return (
    <>
      <div className="row" style={{ marginBottom: 14 }}>
        <button className="btn go" onClick={startQuiz}>{quiz ? 'New question' : 'Quiz me!'}</button>
        {quiz && <button className="btn" onClick={() => say(`Which letter says ${quiz[1]}? ${quiz[1]} as in ${quiz[2]}.`)}>Hear question</button>}
        {quiz && <button className="btn" onClick={() => setQuiz(null)}>Stop quiz</button>}
        <span className="muted">{quiz ? 'Find the letter that makes the sound.' : `Heard ${heard.size} of 26 sounds`}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(76px, 1fr))', gap: 10 }}>
        {sounds.map((s, i) => (
          <button key={s[0]} onClick={() => tap(s)} aria-label={`Letter ${s[0]}`}
            style={{ border: 'var(--border)', borderRadius: 18, padding: '12px 0', fontFamily: 'var(--head)', fontSize: 40, fontWeight: 700, lineHeight: 1,
              background: wrong.includes(s[0]) ? 'var(--bg)' : `var(--p${i % 6})`, color: 'var(--tile-ink)', boxShadow: 'var(--shadow)',
              opacity: wrong.includes(s[0]) ? 0.4 : 1 }}>
            {s[0]}{s[0].toLowerCase()}
            <span style={{ display: 'block', fontFamily: 'var(--font)', fontSize: 13, fontWeight: 700, marginTop: 4 }}>{heard.has(s[0]) && !quiz ? s[2] : ' '}</span>
          </button>
        ))}
      </div>
    </>
  );
}
