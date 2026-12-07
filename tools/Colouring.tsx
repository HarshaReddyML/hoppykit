'use client';
import { useState } from 'react';
import { tone } from '@/lib/kid';

const palette = ['#ff4f8b', '#e8343c', '#ff8a00', '#ffd23f', '#8be06b', '#3bb54a', '#3fb6ff', '#5b6cff', '#9b5de5', '#7a4a1d', '#ffffff', '#2b2622'];

type Region = { id: string; d: string };
const pictures: { name: string; regions: Region[]; lines?: string }[] = [
  { name: 'House', regions: [
    { id: 'sky', d: 'M0 0H400V300H0Z' }, { id: 'grass', d: 'M0 240H400V300H0Z' }, { id: 'sun', d: 'M340 60m-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0' },
    { id: 'wall', d: 'M110 140H290V260H110Z' }, { id: 'roof', d: 'M90 145L200 60L310 145Z' }, { id: 'door', d: 'M180 190H220V260H180Z' },
    { id: 'win1', d: 'M128 160H166V196H128Z' }, { id: 'win2', d: 'M234 160H272V196H234Z' }, { id: 'chimney', d: 'M245 80H270V115L245 96Z' },
  ] },
  { name: 'Fish', regions: [
    { id: 'water', d: 'M0 0H400V300H0Z' }, { id: 'sand', d: 'M0 250Q100 230 200 250T400 245V300H0Z' },
    { id: 'body', d: 'M70 150C110 70 250 70 290 150C250 230 110 230 70 150Z' }, { id: 'tail', d: 'M285 150L360 95L345 150L360 205Z' },
    { id: 'fin', d: 'M160 98Q190 50 230 95Z' }, { id: 'stripe', d: 'M190 82Q205 150 190 218L215 214Q230 150 215 86Z' },
    { id: 'eye', d: 'M120 140m-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0' },
    { id: 'bub1', d: 'M60 80m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0' }, { id: 'bub2', d: 'M40 40m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0' },
    { id: 'weed', d: 'M330 250C320 210 345 190 335 150C355 180 340 215 350 250Z' },
  ] },
  { name: 'Flower', regions: [
    { id: 'bg', d: 'M0 0H400V300H0Z' }, { id: 'pot', d: 'M150 230H250L238 295H162Z' }, { id: 'stem', d: 'M195 140H205V230H195Z' },
    { id: 'leaf1', d: 'M200 200Q150 170 140 205Q170 220 200 200Z' }, { id: 'leaf2', d: 'M200 185Q250 155 262 190Q232 205 200 185Z' },
    ...[0, 60, 120, 180, 240, 300].map((a, i) => { const x = 200 + 42 * Math.cos(a * Math.PI / 180), y = 100 + 42 * Math.sin(a * Math.PI / 180); return { id: 'petal' + i, d: `M${x} ${y}m-28 0a28 28 0 1 0 56 0a28 28 0 1 0-56 0` }; }),
    { id: 'centre', d: 'M200 100m-24 0a24 24 0 1 0 48 0a24 24 0 1 0-48 0' },
  ] },
];

export default function Colouring() {
  const [p, setP] = useState(0);
  const [color, setColor] = useState(palette[0]);
  const [fills, setFills] = useState<Record<string, string>>({});
  const pic = pictures[p];

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        {pictures.map((x, i) => <button key={x.name} className="btn" aria-pressed={p === i} style={p === i ? { background: 'var(--acc2)', color: 'var(--acc2-ink)' } : undefined} onClick={() => { setP(i); setFills({}); }}>{x.name}</button>)}
      </div>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <svg viewBox="0 0 400 300" role="img" aria-label={`${pic.name} colouring page`} style={{ flex: '1 1 420px', maxWidth: 760, background: '#fff', border: 'var(--border)', borderRadius: 18, touchAction: 'manipulation' }}>
          {pic.regions.map(r => (
            <path key={r.id} d={r.d} fill={fills[r.id] || '#ffffff'} stroke="#2b2622" strokeWidth="3" strokeLinejoin="round" style={{ cursor: 'pointer', transition: 'fill .15s' }}
              onClick={() => { setFills({ ...fills, [r.id]: color }); tone(660, 0.12, 'sine', 0.15); }} />
          ))}
        </svg>
        <div style={{ flex: '0 1 200px', display: 'grid', gridTemplateColumns: 'repeat(4, 44px)', gap: 8 }}>
          {palette.map((c, i) => (
            <button key={c} onClick={() => setColor(c)} aria-label={`Colour ${i + 1}`} aria-pressed={color === c}
              style={{ width: 44, height: 44, borderRadius: '50%', background: c, border: color === c ? '4px solid var(--acc)' : '3px solid var(--ink)', padding: 0 }} />
          ))}
        </div>
      </div>
      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn go" onClick={() => setFills({})}>Start again</button>
        <span className="muted">Tap a colour, then tap a part of the picture.</span>
      </div>
    </>
  );
}
