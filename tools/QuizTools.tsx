'use client';
import { useEffect, useState } from 'react';
import { shuffle, say, addStar } from '@/lib/kid';
import Quiz, { pickN, rand } from '@/components/Quiz';

const sel = (on: boolean) => on ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined;
const Big = ({ children }: { children: React.ReactNode }) => <span style={{ fontFamily: 'var(--head)', fontSize: 'clamp(72px, 16vw, 140px)', fontWeight: 700, lineHeight: 1 }}>{children}</span>;
const Emo = ({ c, size = 'clamp(56px, 12vw, 96px)' }: { c: string; size?: string }) => <span aria-hidden="true" style={{ fontSize: size, lineHeight: 1 }}>{c}</span>;

/* ---------- Rhyme match ---------- */
const rhymes = [['cat', 'hat', 'bat', 'mat'], ['dog', 'log', 'frog', 'fog'], ['sun', 'bun', 'run', 'fun'], ['bee', 'tree', 'see', 'three'], ['cake', 'lake', 'snake', 'rake'], ['star', 'car', 'jar', 'far'], ['bed', 'red', 'head', 'bread'], ['boat', 'goat', 'coat', 'float'], ['pig', 'big', 'dig', 'wig'], ['mouse', 'house', 'blouse'], ['king', 'ring', 'sing', 'wing'], ['moon', 'spoon', 'June', 'balloon'], ['fish', 'dish', 'wish'], ['light', 'night', 'kite', 'bite']];
export function RhymeMatch() {
  return <Quiz make={() => {
    const set = rand(rhymes), [w, r] = pickN(set, 2);
    const others = pickN(rhymes.filter(s => s !== set), 2).map(s => rand(s));
    return { prompt: <>Which word rhymes with <u>{w}</u>?</>, speak: `Which word rhymes with ${w}?`, visual: <Big>{w}</Big>,
      options: shuffle([r, ...others]).map(x => ({ key: x, label: x, speak: x })), answer: r, praise: `Yes! ${w} and ${r} rhyme!`, hint: `Does it sound like ${w}?` };
  }} />;
}

/* ---------- Big & little letters ---------- */
export function CaseMatch() {
  const [dir, setDir] = useState<'up' | 'low'>('up');
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  return <Quiz deps={[dir]} optionSize={56} controls={<>
    <button className="btn" aria-pressed={dir === 'up'} style={sel(dir === 'up')} onClick={() => setDir('up')}>Big → small</button>
    <button className="btn" aria-pressed={dir === 'low'} style={sel(dir === 'low')} onClick={() => setDir('low')}>Small → big</button></>}
    make={() => {
      const [l, ...o] = pickN(A, 3); const show = dir === 'up' ? l : l.toLowerCase();
      const conv = (x: string) => dir === 'up' ? x.toLowerCase() : x;
      return { prompt: `Find the ${dir === 'up' ? 'small' : 'big'} letter ${l}`, speak: `Find the ${dir === 'up' ? 'small' : 'big'} letter ${l}`, visual: <Big>{show}</Big>,
        options: shuffle([l, ...o]).map(x => ({ key: x, label: conv(x), speak: x })), answer: l, praise: `Yes! ${l} and ${l.toLowerCase()}!` };
    }} />;
}

/* ---------- Take-away birds ---------- */
const Bird = ({ gone }: { gone?: boolean }) => (
  <svg viewBox="0 0 60 50" aria-hidden="true" style={{ width: 'clamp(40px, 8vw, 62px)', opacity: gone ? 0.25 : 1, transform: gone ? 'translateY(-14px) rotate(-12deg)' : 'none', transition: 'all .4s' }}>
    <ellipse cx="30" cy="30" rx="20" ry="15" fill="#3fb6ff" stroke="var(--frog-line)" strokeWidth="2" /><circle cx="44" cy="20" r="10" fill="#3fb6ff" stroke="var(--frog-line)" strokeWidth="2" />
    <circle cx="47" cy="18" r="2.5" fill="#1f2a16" /><path d="M53 20 L60 23 L53 25Z" fill="#ff8a00" /><path d="M18 26 Q30 14 36 28" fill="#7cc8ff" />
  </svg>
);
export function TakeAway() {
  const [max, setMax] = useState(5);
  return <Quiz deps={[max]} controls={<><b>Start with up to:</b>{[5, 10].map(m => <button key={m} className="btn" aria-pressed={max === m} style={sel(max === m)} onClick={() => setMax(m)}>{m}</button>)}</>}
    make={() => {
      const a = 2 + Math.floor(Math.random() * (max - 1)), b = 1 + Math.floor(Math.random() * (a - 1)), ans = a - b;
      const o = new Set([ans]); while (o.size < 3) { const x = ans + Math.floor(Math.random() * 5) - 2; if (x >= 0) o.add(x); }
      return { prompt: `${a} birds. ${b} fly away. How many are left?`, speak: `There are ${a} birds. ${b} fly away. How many are left?`,
        visual: <>{Array.from({ length: a }, (_, k) => <Bird key={k} gone={k >= ans} />)}<div style={{ width: '100%', textAlign: 'center', fontFamily: 'var(--head)', fontSize: 44, fontWeight: 700 }}>{a} − {b} = ?</div></>,
        options: shuffle([...o]).map(x => ({ key: String(x), label: x })), answer: String(ans), praise: `Yes! ${a} take away ${b} is ${ans}!`, hint: 'Count the birds still sitting.' };
    }} />;
}

/* ---------- Times-table spinner ---------- */
export function TimesTables() {
  const [t, setT] = useState(2);
  return <Quiz deps={[t]} controls={<><b>Table:</b>{[2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <button key={n} className="btn" aria-pressed={t === n} style={{ ...sel(t === n), padding: '0 14px' }} onClick={() => setT(n)}>{n}×</button>)}</>}
    make={() => {
      const b = 1 + Math.floor(Math.random() * 10), ans = t * b, o = new Set([ans]);
      while (o.size < 3) { const x = ans + t * (Math.floor(Math.random() * 5) - 2) + (Math.random() < 0.3 ? 1 : 0); if (x > 0) o.add(x); }
      return { prompt: `${b} rows of ${t} dots. How many?`, speak: `What is ${b} times ${t}?`,
        visual: <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${t}, 18px)`, gap: 6 }}>{Array.from({ length: ans }, (_, k) => <span key={k} style={{ width: 18, height: 18, borderRadius: '50%', background: `var(--p${Math.floor(k / t) % 6})`, border: 'var(--border)' }} />)}</div>
          <span style={{ fontFamily: 'var(--head)', fontSize: 48, fontWeight: 700 }}>{b} × {t} = ?</span></div>,
        options: shuffle([...o]).map(x => ({ key: String(x), label: x })), answer: String(ans), praise: `Yes! ${b} times ${t} is ${ans}!`, hint: 'Count the dots row by row.' };
    }} />;
}

/* ---------- Shape sorter ---------- */
const shapes: Record<string, string> = {
  circle: '<circle cx="50" cy="50" r="40"/>', square: '<rect x="12" y="12" width="76" height="76"/>', triangle: '<path d="M50 10 L92 88 H8Z"/>',
  rectangle: '<rect x="5" y="25" width="90" height="50"/>', star: '<path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30-23-20 30-3z"/>',
  heart: '<path d="M50 88 C10 60 10 25 30 20 C42 17 50 30 50 30 C50 30 58 17 70 20 C90 25 90 60 50 88Z"/>', oval: '<ellipse cx="50" cy="50" rx="44" ry="28"/>',
  diamond: '<path d="M50 6 L90 50 L50 94 L10 50Z"/>',
};
const Shape = ({ name, color }: { name: string; color: string }) => <svg viewBox="0 0 100 100" aria-hidden="true" style={{ width: '70%', maxWidth: 110 }} fill={color} stroke="var(--frog-line)" strokeWidth="4" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: shapes[name] }} />;
export function ShapeSorter() {
  return <Quiz cols={4} make={() => {
    const [s, ...o] = pickN(Object.keys(shapes), 4);
    return { prompt: `Find the ${s}`, speak: `Can you find the ${s}?`, options: shuffle([s, ...o]).map((x, i) => ({ key: x, aria: x, speak: `That is a ${x}`, label: <Shape name={x} color={`var(--p${i})`} /> })), answer: s, praise: `Yes! That's a ${s}!` };
  }} />;
}

/* ---------- Weather dress-up ---------- */
const weather = [
  { w: 'sunny', pic: '☀️', wear: '🕶️', name: 'sunglasses', wrong: ['🧤', '🧣'] }, { w: 'rainy', pic: '🌧️', wear: '☂️', name: 'an umbrella', wrong: ['🕶️', '🩳'] },
  { w: 'snowy', pic: '❄️', wear: '🧤', name: 'warm gloves', wrong: ['🩳', '🕶️'] }, { w: 'cold and windy', pic: '🌬️', wear: '🧣', name: 'a scarf', wrong: ['🩳', '👙'] },
  { w: 'hot', pic: '🥵', wear: '🩳', name: 'shorts', wrong: ['🧥', '🧤'] }, { w: 'stormy', pic: '⛈️', wear: '🥾', name: 'rain boots', wrong: ['🩴', '🕶️'] },
];
export function Weather() {
  return <Quiz optionSize={64} make={() => {
    const x = rand(weather);
    return { prompt: `It's ${x.w}! What should you wear?`, speak: `It's ${x.w} outside. What should you wear?`, visual: <Emo c={x.pic} size="clamp(80px, 18vw, 140px)" />,
      options: shuffle([x.wear, ...x.wrong]).map(e => ({ key: e, label: e, aria: e })), answer: x.wear, praise: `Yes! Wear ${x.name} when it's ${x.w}!`, hint: `Think about ${x.w} weather.` };
  }} />;
}

/* ---------- Body parts ---------- */
const body = [['nose', '👃'], ['ear', '👂'], ['eye', '👁️'], ['mouth', '👄'], ['hand', '✋'], ['foot', '🦶'], ['leg', '🦵'], ['tooth', '🦷'], ['tongue', '👅'], ['arm', '💪'], ['brain', '🧠'], ['heart', '🫀']];
export function BodyParts() {
  return <Quiz cols={4} optionSize={56} make={() => {
    const [p, ...o] = pickN(body, 4);
    return { prompt: `Where is the ${p[0]}?`, speak: `Can you find the ${p[0]}?`, options: shuffle([p, ...o]).map(x => ({ key: x[0], label: x[1], aria: x[0], speak: `That's the ${x[0]}` })), answer: p[0], praise: `Yes! That's the ${p[0]}!` };
  }} />;
}

/* ---------- Pattern maker ---------- */
const pal = ['#ff4f8b', '#3fb6ff', '#ffd23f', '#3bb54a', '#9b5de5'];
const Dot = ({ c, kind }: { c: string; kind: 'circle' | 'square' }) => <span style={{ width: 'clamp(36px, 7vw, 58px)', height: 'clamp(36px, 7vw, 58px)', background: c, border: 'var(--border)', borderRadius: kind === 'circle' ? '50%' : 10, display: 'inline-block' }} />;
export function Patterns() {
  return <Quiz make={() => {
    const unit = Math.random() < 0.5 ? 2 : 3, cols = pickN(pal, unit), kinds: ('circle' | 'square')[] = Array.from({ length: unit }, () => (Math.random() < 0.5 ? 'circle' : 'square'));
    const len = unit * 2 + Math.floor(Math.random() * unit), seq = Array.from({ length: len }, (_, i) => i % unit), ans = len % unit;
    const choices = shuffle([0, 1, 2]);
    const extra = pickN(pal, 1, cols)[0];
    const look = (k: number) => k < unit ? { c: cols[k], kind: kinds[k] } : { c: extra, kind: 'circle' as const };
    return { prompt: 'What comes next?', speak: 'Look at the pattern. What comes next?',
      visual: <>{seq.map((k, i) => <Dot key={i} {...look(k)} />)}<span style={{ width: 'clamp(36px, 7vw, 58px)', height: 'clamp(36px, 7vw, 58px)', border: '3px dashed var(--ink)', borderRadius: 10, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 28 }}>?</span></>,
      options: choices.map(k => ({ key: String(k), aria: `choice ${k + 1}`, label: <Dot {...look(k)} /> })), answer: String(ans), praise: 'Yes! You finished the pattern!' };
  }} />;
}

/* ---------- Feelings faces ---------- */
const feelings = [['happy', '😀'], ['sad', '😢'], ['angry', '😠'], ['surprised', '😮'], ['sleepy', '😴'], ['scared', '😨'], ['silly', '🤪'], ['loved', '🥰'], ['worried', '😟'], ['proud', '😌']];
export function Feelings() {
  return <Quiz optionSize={26} make={() => {
    const [f, ...o] = pickN(feelings, 3);
    return { prompt: 'How does this face feel?', speak: 'Look at the face. How is it feeling?', visual: <Emo c={f[1]} size="clamp(90px, 20vw, 150px)" />,
      options: shuffle([f, ...o]).map(x => ({ key: x[0], label: x[0], speak: x[0] })), answer: f[0], praise: `Yes! That face looks ${f[0]}. It's okay to feel ${f[0]} sometimes.` };
  }} />;
}

/* ---------- Plant growth (put in order) ---------- */
const stages = [['seed', '🫘', 'A tiny seed goes in the soil.'], ['sprout', '🌱', 'With water and sun, a sprout pops up.'], ['plant', '🪴', 'The sprout grows leaves and becomes a plant.'], ['flower', '🌻', 'Then it blooms into a flower!']];
export function PlantGrowth() {
  const [order, setOrder] = useState([2, 0, 3, 1]);
  useEffect(() => { setOrder(shuffle([0, 1, 2, 3])); }, []);
  const [done, setDone] = useState<number[]>([]);
  const [msg, setMsg] = useState('Tap the pictures in the order a plant grows.');
  const tap = (s: number) => {
    if (done.includes(s)) return;
    if (s === done.length) { const d = [...done, s]; setDone(d); say(stages[s][2]); setMsg(stages[s][2]); if (d.length === 4) { addStar(); setTimeout(() => say('You grew a flower! Great job!'), 2600); setMsg('You grew a flower! You earned a star.'); } }
    else { say('Not yet! What comes first?'); setMsg('Not yet! What comes first?'); }
  };
  return (
    <>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', background: 'var(--stage)', border: 'var(--border)', borderRadius: 18, padding: 16, minHeight: 130 }}>
        {[0, 1, 2, 3].map(i => <div key={i} style={{ width: 'clamp(64px, 14vw, 110px)', aspectRatio: '1', border: '3px dashed var(--ink)', borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'clamp(40px, 9vw, 64px)' }}>{done[i] !== undefined ? stages[done[i]][1] : <span style={{ fontWeight: 800, fontSize: 22 }}>{i + 1}</span>}</div>)}
      </div>
      <p style={{ fontWeight: 800, fontSize: 20, margin: '14px 0' }} aria-live="polite">{msg}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 12 }}>
        {order.map(s => <button key={s} onClick={() => tap(s)} disabled={done.includes(s)} aria-label={stages[s][0]} style={{ minHeight: 100, borderRadius: 22, border: 'var(--border)', background: 'var(--card)', boxShadow: done.includes(s) ? 'none' : 'var(--shadow)', opacity: done.includes(s) ? 0.3 : 1, fontSize: 'clamp(40px, 9vw, 64px)' }}>{stages[s][1]}</button>)}
      </div>
      <div className="row" style={{ marginTop: 14 }}><button className="btn go" onClick={() => { setOrder(shuffle([0, 1, 2, 3])); setDone([]); setMsg('Tap the pictures in the order a plant grows.'); }}>Grow again</button></div>
    </>
  );
}
