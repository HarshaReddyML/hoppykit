'use client';
import { tools, AgeBand, ageLabel } from '@/lib/catalog';
import { useLocal } from '@/lib/kid';
import ToolTile from './ToolTile';

const bands: { id: AgeBand; name: string }[] = [
  { id: '3-4', name: 'Little hoppers' }, { id: '5-6', name: 'Big hoppers' }, { id: '7-9', name: 'Super hoppers' },
];

export function AgePicker() {
  const [age, setAge] = useLocal<AgeBand | ''>('hk-age', '');
  return (
    <div className="card" style={{ padding: 22 }}>
      <h2 style={{ fontSize: 32, marginBottom: 12 }}>I am…</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 12 }}>
        {bands.map((b, i) => (
          <button key={b.id} onClick={() => setAge(age === b.id ? '' : b.id)} aria-pressed={age === b.id}
            style={{ border: 'var(--border)', borderRadius: 18, padding: '14px 6px', fontSize: 28, fontWeight: 800,
              background: age === b.id ? 'var(--acc)' : `var(--p${i + 1})`, color: age === b.id ? 'var(--acc-ink)' : 'var(--tile-ink)',
              boxShadow: age === b.id ? 'none' : 'var(--shadow)' }}>
            {ageLabel[b.id]}<span style={{ display: 'block', fontSize: 14, fontWeight: 700 }}>{b.name}</span>
          </button>
        ))}
      </div>
      <p className="muted" style={{ margin: '12px 0 0', fontSize: 15 }}>
        {age ? `Showing games for ages ${ageLabel[age]}. Tap again to see everything.` : 'Pick an age and the games change to fit.'}
      </p>
    </div>
  );
}

export function PlayNow() {
  const [age] = useLocal<AgeBand | ''>('hk-age', '');
  const ready = tools.filter(t => t.ready && (!age || t.ages.includes(age)));
  const soon = tools.filter(t => !t.ready && (!age || t.ages.includes(age))).slice(0, 8);
  return (
    <>
      <section className="wrap band">
        <h2 style={{ fontSize: 44, marginBottom: 14 }}>Play now</h2>
        <div className="grid4">{ready.map(t => <ToolTile key={t.id} t={t} />)}</div>
      </section>
      {soon.length > 0 && (
        <section className="wrap band" style={{ paddingTop: 0 }}>
          <h2 style={{ fontSize: 34, marginBottom: 14 }}>Coming soon</h2>
          <div className="grid4">{soon.map(t => <ToolTile key={t.id} t={t} />)}</div>
        </section>
      )}
    </>
  );
}
