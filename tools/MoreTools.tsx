'use client';
import { useEffect, useRef, useState } from 'react';
import { say, shuffle, tone, drum, addStar } from '@/lib/kid';
import { useWin } from '@/components/ToolShell';

const sel = (on: boolean) => on ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined;

/* ---------- Planet explorer ---------- */
const planets = [
  { n: 'Mercury', c: '#b5a49a', r: 14, fact: 'Mercury is the closest planet to the Sun and the smallest planet.' },
  { n: 'Venus', c: '#e8c27a', r: 20, fact: 'Venus is the hottest planet, covered in thick clouds.' },
  { n: 'Earth', c: '#3fb6ff', r: 21, fact: 'Earth is our home. It has oceans, air and lots of life.' },
  { n: 'Mars', c: '#e0613b', r: 17, fact: 'Mars is the red planet. It has dusty red rocks and big volcanoes.' },
  { n: 'Jupiter', c: '#d9a36b', r: 46, fact: 'Jupiter is the biggest planet. It has a giant storm called the Great Red Spot.' },
  { n: 'Saturn', c: '#e8cf8a', r: 40, ring: true, fact: 'Saturn has beautiful rings made of ice and rock.' },
  { n: 'Uranus', c: '#8fe3e8', r: 30, fact: 'Uranus spins on its side, like a rolling ball.' },
  { n: 'Neptune', c: '#4a6cf7', r: 29, fact: 'Neptune is the farthest planet from the Sun. It is very cold and windy.' },
];
const questions: [string, string][] = [['Which planet do we live on?', 'Earth'], ['Which is the biggest planet?', 'Jupiter'], ['Which planet has big rings?', 'Saturn'], ['Which is the red planet?', 'Mars'], ['Which planet is closest to the Sun?', 'Mercury'], ['Which planet is farthest from the Sun?', 'Neptune'], ['Which is the hottest planet?', 'Venus'], ['Which planet spins on its side?', 'Uranus']];
export function Planets() {
  const [cur, setCur] = useState<number | null>(null);
  const [quiz, setQuiz] = useState<[string, string] | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const win = useWin();
  const tap = (i: number) => {
    const p = planets[i];
    if (quiz) {
      if (p.n === quiz[1]) { win(`Yes! It's ${p.n}!`); setTimeout(ask, 1800); } else { setWrong([...wrong, p.n]); say(`That's ${p.n}. Try again!`); }
      return;
    }
    setCur(i); say(p.fact);
  };
  const ask = () => { const q = questions[Math.floor(Math.random() * questions.length)]; setQuiz(q); setWrong([]); say(q[0]); };
  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="btn" aria-pressed={!quiz} style={sel(!quiz)} onClick={() => setQuiz(null)}>Explore</button>
        <button className="btn" aria-pressed={!!quiz} style={sel(!!quiz)} onClick={ask}>Planet quiz</button>
        {quiz && <span style={{ fontFamily: 'var(--head)', fontSize: 28, fontWeight: 700 }}>{quiz[0]}</span>}
      </div>
      <div style={{ background: '#0d1030', borderRadius: 18, border: 'var(--border)', padding: '18px 10px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 640 }}>
          <div aria-hidden="true" style={{ width: 70, height: 140, borderRadius: '0 140px 140px 0', background: 'radial-gradient(circle at 0 50%, #fff3b0, #ffb800 60%, #ff8a00)', marginLeft: -10, flex: 'none' }} />
          {planets.map((p, i) => (
            <button key={p.n} onClick={() => tap(i)} aria-label={p.n} disabled={wrong.includes(p.n)}
              style={{ background: 'none', border: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: '1 0 auto', minWidth: 52, minHeight: 52, color: '#fff', opacity: wrong.includes(p.n) ? 0.3 : 1 }}>
              <span style={{ position: 'relative', width: p.r * 2.2, height: p.r * 2.2, display: 'grid', placeItems: 'center' }}>
                <span style={{ width: p.r * 2, height: p.r * 2, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #fff6 0, transparent 45%), ${p.c}`, outline: cur === i && !quiz ? '3px solid #fff' : 'none', outlineOffset: 4 }} />
                {p.ring && <span style={{ position: 'absolute', width: p.r * 3.2, height: p.r * 0.9, border: '4px solid #f3e2b0', borderRadius: '50%', transform: 'rotate(-18deg)' }} />}
              </span>
              <span style={{ fontWeight: 800, fontSize: 14 }}>{quiz ? '' : p.n}</span>
            </button>
          ))}
        </div>
      </div>
      {!quiz && <div className="card" style={{ marginTop: 14, padding: 18 }}>
        {cur === null ? <p style={{ margin: 0, fontSize: 18 }}>Tap a planet to visit it!</p>
          : <><h2 style={{ fontSize: 34 }}>{planets[cur].n}</h2><p style={{ margin: '6px 0 0', fontSize: 19 }}>{planets[cur].fact}</p></>}
      </div>}
      <p className="muted" style={{ fontSize: 14, margin: '10px 0 0' }}>Planets are not drawn to real size or distance.</p>
    </>
  );
}

/* ---------- Spell the picture ---------- */
const spellWords = [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['bus', '🚌'], ['hat', '🎩'], ['pig', '🐷'], ['cup', '🥤'], ['bed', '🛏️'], ['fox', '🦊'], ['egg', '🥚'], ['fish', '🐟'], ['frog', '🐸'], ['duck', '🦆'], ['cake', '🎂'], ['star', '⭐'], ['tree', '🌳'], ['ball', '⚽'], ['moon', '🌙'], ['apple', '🍎'], ['house', '🏠']];
export function SpellPicture() {
  const [w, setW] = useState(spellWords[0]);
  const [tiles, setTiles] = useState<{ ch: string; id: number; used: boolean }[]>([]);
  const [got, setGot] = useState('');
  const [shake, setShake] = useState(-1);
  const win = useWin();
  const next = () => {
    const nw = spellWords[Math.floor(Math.random() * spellWords.length)];
    const extra = shuffle('abcdefghijklmnoprstuw'.split('').filter(c => !nw[0].includes(c))).slice(0, 2);
    setW(nw); setGot(''); setTiles(shuffle([...nw[0].split(''), ...extra]).map((ch, id) => ({ ch, id, used: false }))); say(`Spell ${nw[0]}`);
  };
  useEffect(() => { next(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (t: { ch: string; id: number }) => {
    const need = w[0][got.length];
    if (t.ch === need) {
      const g = got + t.ch; setGot(g); setTiles(tiles.map(x => x.id === t.id ? { ...x, used: true } : x)); say(t.ch);
      if (g === w[0]) { win(`${w[0].split('').join(', ')}. ${w[0]}!`); setTimeout(next, 2000); }
    } else { setShake(t.id); tone(180, 0.2, 'square', 0.1); setTimeout(() => setShake(-1), 300); }
  };
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, background: 'var(--stage)', border: 'var(--border)', borderRadius: 18, padding: 18 }}>
        <button onClick={() => say(w[0])} aria-label={`Hear the word ${w[0]}`} style={{ background: 'none', border: 0, fontSize: 'clamp(80px, 18vw, 130px)', lineHeight: 1 }}>{w[1]}</button>
        <div style={{ display: 'flex', gap: 8 }}>
          {w[0].split('').map((c, i) => <span key={i} style={{ width: 'clamp(48px, 10vw, 70px)', height: 'clamp(56px, 11vw, 80px)', borderBottom: '5px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--head)', fontSize: 'clamp(40px, 8vw, 60px)', fontWeight: 700 }}>{got[i] || ''}</span>)}
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 16 }}>
        {tiles.map(t => <button key={t.id} onClick={() => tap(t)} disabled={t.used}
          style={{ width: 'clamp(56px, 12vw, 76px)', height: 'clamp(56px, 12vw, 76px)', borderRadius: 18, border: 'var(--border)', background: t.used ? 'var(--bg)' : `var(--p${t.id % 6})`, color: 'var(--tile-ink)', boxShadow: t.used ? 'none' : 'var(--shadow)', opacity: t.used ? 0.3 : 1, fontFamily: 'var(--head)', fontSize: 40, fontWeight: 700, transform: shake === t.id ? 'translateX(6px)' : 'none', transition: 'transform .08s' }}>{t.ch}</button>)}
      </div>
      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn say" onClick={() => say(`Spell ${w[0]}. ${w[0].split('').join(', ')}`)}>Help me spell</button>
        <button className="btn go" onClick={next}>New word</button>
      </div>
    </>
  );
}

/* ---------- Story maker ---------- */
const heroes = [['a brave bunny', '🐰'], ['a tiny dragon', '🐉'], ['a robot', '🤖'], ['a princess', '👸'], ['a silly monkey', '🐒'], ['an astronaut', '🧑‍🚀']];
const places = [['in a deep forest', '🌲'], ['on the moon', '🌕'], ['under the sea', '🌊'], ['in a candy castle', '🏰'], ['at the busy zoo', '🦒'], ['on a pirate ship', '🏴‍☠️']];
const problems = [['lost a shiny red balloon', '🎈'], ['could not find any friends to play with', '🧸'], ['wanted to bake the biggest cake ever', '🎂'], ['heard a strange noise at night', '🌙'], ['found a mysterious treasure map', '🗺️'], ['needed to get home before the rain', '☔']];
export function StoryMaker() {
  const [h, setH] = useState(0); const [p, setP] = useState(0); const [pr, setPr] = useState(0);
  const [story, setStory] = useState('');
  const make = () => {
    const hero = heroes[h][0], place = places[p][0], prob = problems[pr][0], name = hero.replace(/^an? /, '');
    const s = `Once upon a time, there was ${hero} who lived ${place}. One day, the ${name} ${prob}. ` +
      `The ${name} took a deep breath and said, "I can do this!" With a little help from a friendly frog called Hoppy, the ${name} tried, and tried again. ` +
      `At last, everything turned out just right. The ${name} smiled a big smile, and everyone cheered. The end.`;
    setStory(s); say(s); addStar();
  };
  const row = (label: string, list: string[][], v: number, set: (n: number) => void) => (
    <div style={{ marginBottom: 12 }}>
      <b style={{ fontSize: 18 }}>{label}</b>
      <div className="row" style={{ marginTop: 6 }}>{list.map((x, i) => <button key={x[0]} className="btn" aria-pressed={v === i} style={sel(v === i)} onClick={() => { set(i); say(x[0]); }}><span aria-hidden="true" style={{ fontSize: 24 }}>{x[1]}</span>{x[0]}</button>)}</div>
    </div>
  );
  return (
    <>
      {row('1. Who is the hero?', heroes, h, setH)}
      {row('2. Where do they live?', places, p, setP)}
      {row('3. What happens?', problems, pr, setPr)}
      <div className="row"><button className="btn go" onClick={make}>Make my story!</button>{story && <button className="btn say" onClick={() => say(story)}>Read it again</button>}</div>
      {story && <div className="card" style={{ marginTop: 16, padding: 20, fontSize: 20, lineHeight: 1.6 }}>
        <div aria-hidden="true" style={{ fontSize: 44 }}>{heroes[h][1]} {places[p][1]} {problems[pr][1]}</div><p style={{ margin: '8px 0 0' }}>{story}</p></div>}
    </>
  );
}

/* ---------- Sticker scene ---------- */
const scenes = [{ n: 'Garden', bg: 'linear-gradient(#a7d8ff 0 62%, #8be06b 62%)' }, { n: 'Beach', bg: 'linear-gradient(#a7d8ff 0 50%, #3fb6ff 50% 70%, #ffe8a3 70%)' }, { n: 'Space', bg: 'radial-gradient(circle at 80% 20%, #fff8 0 2px, transparent 3px), radial-gradient(circle at 30% 70%, #fff8 0 2px, transparent 3px), #141433' }];
const stickers = ['🌳', '🌸', '🏠', '🐶', '🐱', '🦋', '🐞', '☀️', '☁️', '🌈', '🚗', '⛵', '🐠', '🦀', '🚀', '🪐', '⭐', '👽', '🐸', '🎈'];
export function StickerScene() {
  const [scene, setScene] = useState(0);
  const [pick, setPick] = useState(stickers[0]);
  const [placed, setPlaced] = useState<{ id: number; e: string; x: number; y: number; s: number }[]>([]);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const pct = (e: React.PointerEvent) => { const r = box.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100]; };
  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        {scenes.map((s, i) => <button key={s.n} className="btn" aria-pressed={scene === i} style={sel(scene === i)} onClick={() => setScene(i)}>{s.n}</button>)}
        <span className="muted">Pick a sticker, then tap the scene. Drag stickers to move them.</span>
      </div>
      <div ref={box} role="img" aria-label="Sticker scene" style={{ position: 'relative', height: 'min(52vh, 420px)', borderRadius: 18, border: 'var(--border)', background: scenes[scene].bg, overflow: 'hidden', touchAction: 'none', cursor: 'copy' }}
        onPointerDown={e => { if ((e.target as HTMLElement).dataset.st) return; const [x, y] = pct(e); setPlaced([...placed, { id: Date.now(), e: pick, x, y, s: 1 }]); tone(700, 0.1, 'sine', 0.15); }}
        onPointerMove={e => { if (!drag.current) return; const [x, y] = pct(e); const d = drag.current; setPlaced(ps => ps.map(p => p.id === d.id ? { ...p, x: x - d.dx, y: y - d.dy } : p)); }}
        onPointerUp={() => { drag.current = null; }}>
        {placed.map(p => <span key={p.id} data-st="1" onPointerDown={e => { const [x, y] = pct(e); drag.current = { id: p.id, dx: x - p.x, dy: y - p.y }; box.current!.setPointerCapture(e.pointerId); }}
          onDoubleClick={() => setPlaced(placed.map(q => q.id === p.id ? { ...q, s: q.s >= 2 ? 1 : q.s + 0.5 } : q))}
          style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%,-50%) scale(${p.s})`, fontSize: 'clamp(40px, 7vw, 60px)', cursor: 'grab', userSelect: 'none', animation: 'pop .3s' }}>{p.e}</span>)}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        {stickers.map(s => <button key={s} onClick={() => setPick(s)} aria-pressed={pick === s} aria-label={`Sticker ${s}`} style={{ width: 56, height: 56, borderRadius: 14, border: pick === s ? '4px solid var(--acc)' : 'var(--border)', background: 'var(--card)', fontSize: 30 }}>{s}</button>)}
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={() => setPlaced(placed.slice(0, -1))}>Undo</button>
        <button className="btn go" onClick={() => setPlaced([])}>Clear scene</button>
        <span className="muted">Double-tap a sticker to make it bigger.</span>
      </div>
    </>
  );
}

/* ---------- Drum pad ---------- */
const pads: [string, Parameters<typeof drum>[0], string][] = [['Boom', 'kick', '#ff4f8b'], ['Snap', 'snare', '#ff8a00'], ['Tick', 'hat', '#e0a800'], ['Clap', 'clap', '#3bb54a'], ['Tom', 'tom', '#1fb5a8'], ['Bell', 'cow', '#3fb6ff'], ['Shake', 'shaker', '#5b6cff'], ['Thud', 'boom', '#9b5de5']];
const beats: Record<string, (number | null)[][]> = {
  'Rock beat': [[0, 2], [2], [1, 2], [2], [0, 2], [0, 2], [1, 2], [2]],
  'Dance beat': [[0, 2], [2, 6], [0, 1, 2], [2, 6], [0, 2], [2, 6], [0, 1, 2], [3]],
};
export function DrumPad() {
  const [hit, setHit] = useState(-1);
  const [loop, setLoop] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const play = (i: number) => { drum(pads[i][1]); setHit(i); setTimeout(() => setHit(h => (h === i ? -1 : h)), 120); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (/^[1-8]$/.test(e.key)) play(Number(e.key) - 1); };
    window.addEventListener('keydown', k); return () => { window.removeEventListener('keydown', k); clearInterval(timer.current); };
  }, []);
  const toggle = (name: string) => {
    clearInterval(timer.current);
    if (loop === name) { setLoop(null); return; }
    setLoop(name); let step = 0;
    timer.current = setInterval(() => { beats[name][step % 8].forEach(i => i !== null && play(i)); step++; }, 250);
  };
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 12 }}>
        {pads.map((p, i) => <button key={p[0]} onPointerDown={() => play(i)} aria-label={`${p[0]} drum`}
          style={{ aspectRatio: '1.3', borderRadius: 22, border: 'var(--border)', background: p[2], color: '#fff', fontWeight: 800, fontSize: 'clamp(18px, 3.5vw, 28px)', boxShadow: hit === i ? 'none' : 'var(--shadow)', transform: hit === i ? 'scale(.95)' : 'none', filter: hit === i ? 'brightness(1.2)' : 'none', transition: 'transform .06s' }}>{p[0]}<small style={{ display: 'block', fontSize: 13, opacity: .9 }}>{i + 1}</small></button>)}
      </div>
      <div className="row" style={{ marginTop: 14 }}>
        {Object.keys(beats).map(b => <button key={b} className="btn say" aria-pressed={loop === b} onClick={() => toggle(b)}>{loop === b ? `Stop ${b}` : `Play ${b}`}</button>)}
        <span className="muted">Play along on top of a beat, or use keys 1 to 8.</span>
      </div>
    </>
  );
}

/* ---------- Copy the tune ---------- */
const tuneNotes: [string, number, string][] = [['Red', 329.63, '#e8343c'], ['Blue', 392.0, '#3fb6ff'], ['Yellow', 523.25, '#ffd23f'], ['Green', 659.25, '#3bb54a']];
export function CopyTune() {
  const [seq, setSeq] = useState<number[]>([]);
  const [pos, setPos] = useState(0);
  const [lit, setLit] = useState(-1);
  const [busy, setBusy] = useState(false);
  const [best, setBest] = useState(0);
  const [msg, setMsg] = useState('Press Start, listen, then copy the tune.');
  const win = useWin();
  const flash = (i: number) => { tone(tuneNotes[i][1], 0.4); setLit(i); setTimeout(() => setLit(-1), 300); };
  const playSeq = (s: number[]) => { setBusy(true); s.forEach((n, k) => setTimeout(() => flash(n), 600 + k * 550)); setTimeout(() => { setBusy(false); setMsg('Your turn!'); }, 600 + s.length * 550); };
  const start = () => { const s = [Math.floor(Math.random() * 4)]; setSeq(s); setPos(0); setMsg('Listen…'); playSeq(s); };
  const tap = (i: number) => {
    if (busy || !seq.length) return;
    flash(i);
    if (i !== seq[pos]) { setMsg(`Oops! You copied ${seq.length - 1} notes. Press Start to try again.`); say('Oops! Try again!'); setBest(b => Math.max(b, seq.length - 1)); setSeq([]); return; }
    if (pos + 1 === seq.length) {
      if (seq.length % 3 === 0) win(`${seq.length} notes!`);
      const s = [...seq, Math.floor(Math.random() * 4)]; setSeq(s); setPos(0); setMsg('Great! Listen again…'); setTimeout(() => playSeq(s), 500);
    } else setPos(pos + 1);
  };
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 14, maxWidth: 520, margin: '0 auto' }}>
        {tuneNotes.map((n, i) => <button key={n[0]} onPointerDown={() => tap(i)} aria-label={`${n[0]} note`}
          style={{ aspectRatio: '1.2', borderRadius: 28, border: 'var(--border)', background: n[2], opacity: lit === i ? 1 : 0.7, filter: lit === i ? 'brightness(1.3)' : 'none', transform: lit === i ? 'scale(.96)' : 'none', boxShadow: 'var(--shadow)', transition: 'all .08s' }} />)}
      </div>
      <p style={{ textAlign: 'center', fontWeight: 800, fontSize: 20, margin: '14px 0' }} aria-live="polite">{msg}</p>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn go" onClick={start} disabled={busy}>Start</button>
        <span className="muted">Notes: {seq.length} · Best: {best}</span>
      </div>
    </>
  );
}

/* ---------- Jigsaw (swap tiles) ---------- */
const jigPics = [
  `<rect width="400" height="400" fill="#a7d8ff"/><circle cx="320" cy="80" r="45" fill="#ffd23f"/><rect y="290" width="400" height="110" fill="#8be06b"/><rect x="110" y="170" width="180" height="130" fill="#ff7a59" stroke="#2b2622" stroke-width="6"/><path d="M90 175 L200 85 L310 175Z" fill="#9b5de5" stroke="#2b2622" stroke-width="6"/><rect x="180" y="220" width="40" height="80" fill="#ffe066" stroke="#2b2622" stroke-width="6"/><rect x="128" y="190" width="36" height="34" fill="#fff" stroke="#2b2622" stroke-width="5"/><rect x="236" y="190" width="36" height="34" fill="#fff" stroke="#2b2622" stroke-width="5"/>`,
  `<rect width="400" height="400" fill="#3fb6ff"/><path d="M0 330 Q100 300 200 330 T400 325 V400 H0Z" fill="#ffe8a3"/><path d="M60 200 C110 110 260 110 300 200 C260 290 110 290 60 200Z" fill="#ff8a00" stroke="#2b2622" stroke-width="6"/><path d="M296 200 L370 140 L355 200 L370 260Z" fill="#ff8a00" stroke="#2b2622" stroke-width="6"/><circle cx="115" cy="190" r="14" fill="#2b2622"/><circle cx="60" cy="90" r="14" fill="#fff" opacity=".7"/><circle cx="90" cy="50" r="9" fill="#fff" opacity=".7"/>`,
  `<rect width="400" height="400" fill="#141433"/><circle cx="200" cy="200" r="90" fill="#e8cf8a" stroke="#2b2622" stroke-width="6"/><ellipse cx="200" cy="200" rx="160" ry="40" fill="none" stroke="#f3e2b0" stroke-width="12" transform="rotate(-18 200 200)"/><circle cx="60" cy="60" r="5" fill="#fff"/><circle cx="340" cy="90" r="4" fill="#fff"/><circle cx="80" cy="330" r="4" fill="#fff"/><circle cx="330" cy="340" r="6" fill="#ffd166"/>`,
];
export function Jigsaw() {
  const [n, setN] = useState(2);
  const [pic, setPic] = useState(0);
  const [order, setOrder] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const win = useWin();
  const url = `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${jigPics[pic]}</svg>`)}")`;
  const deal = (size = n) => { let o = shuffle([...Array(size * size).keys()]); while (o.every((v, i) => v === i)) o = shuffle(o); setOrder(o); setPicked(null); setSolved(false); };
  useEffect(() => { deal(); }, [n, pic]); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (i: number) => {
    if (solved) return;
    if (picked === null) { setPicked(i); tone(600, 0.08, 'sine', 0.15); return; }
    const o = [...order]; [o[picked], o[i]] = [o[i], o[picked]]; setOrder(o); setPicked(null); tone(500, 0.1, 'sine', 0.15);
    if (o.every((v, k) => v === k)) { setSolved(true); win('Puzzle done!'); }
  };
  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <b>Pieces:</b>{[2, 3, 4].map(s => <button key={s} className="btn" aria-pressed={n === s} style={sel(n === s)} onClick={() => setN(s)}>{s * s}</button>)}
        <b style={{ marginLeft: 8 }}>Picture:</b>{['House', 'Fish', 'Planet'].map((p, i) => <button key={p} className="btn" aria-pressed={pic === i} style={sel(pic === i)} onClick={() => setPic(i)}>{p}</button>)}
      </div>
      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 320px', maxWidth: 480, display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: solved ? 0 : 4, border: 'var(--border)', borderRadius: 14, overflow: 'hidden', background: 'var(--ink)', transition: 'gap .3s' }}>
          {order.map((piece, i) => <button key={i} onClick={() => tap(i)} aria-label={`Piece ${i + 1}`}
            style={{ aspectRatio: '1', border: 0, padding: 0, backgroundImage: url, backgroundSize: `${n * 100}% ${n * 100}%`, backgroundPosition: `${(piece % n) / (n - 1) * 100}% ${Math.floor(piece / n) / (n - 1) * 100}%`, outline: picked === i ? '5px solid var(--acc)' : 'none', outlineOffset: -5 }} />)}
        </div>
        <div style={{ flex: '0 1 160px' }}>
          <p style={{ margin: '0 0 6px', fontWeight: 800 }}>Make this:</p>
          <div style={{ width: 150, height: 150, backgroundImage: url, backgroundSize: 'cover', border: 'var(--border)', borderRadius: 12 }} />
          <p className="muted" style={{ fontSize: 15 }}>Tap two pieces to swap them.</p>
        </div>
      </div>
      <div className="row" style={{ marginTop: 14 }}><button className="btn go" onClick={() => deal()}>Mix it up</button></div>
    </>
  );
}
