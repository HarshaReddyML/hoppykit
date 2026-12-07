import Link from 'next/link';
import { subjects, tools } from '@/lib/catalog';
import { AgePicker, PlayNow } from '@/components/HomePlay';

export default function Home() {
  const count = (id: string) => tools.filter(t => t.subject === id).length;
  return (
    <>
      <section className="wrap" style={{ padding: '40px max(4vw,16px) 16px', display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: '1 1 460px' }}>
          <h1 style={{ fontSize: 'clamp(42px, 7vw, var(--h1))' }}>Let&apos;s learn something<br /><span style={{ background: 'var(--acc2)', color: 'var(--acc2-ink)', padding: '0 10px', borderRadius: 8 }}>fun today!</span></h1>
          <p style={{ fontSize: 19, maxWidth: 520, margin: '16px 0 22px' }}>Little games for reading, counting, science, drawing and music. Made for kids 3 to 9. Free, safe, no sign-up.</p>
          <div className="row">
            <Link href="/tools/letter-tracing" className="btn go">Start playing</Link>
            <Link href="#subjects" className="btn">Find a game</Link>
          </div>
        </div>
        <div style={{ flex: '1 1 400px' }}><AgePicker /></div>
      </section>

      <section id="subjects" className="wrap band" style={{ paddingBottom: 0 }}>
        <div className="row">
          {subjects.map(s => (
            <Link key={s.id} href={`/subjects/${s.id}`} className="chip" style={{ background: `var(--p${s.tone})` }}>{s.name} · {count(s.id)}</Link>
          ))}
        </div>
      </section>

      <PlayNow />

      <section className="wrap band">
        <div className="row" style={{ alignItems: 'stretch', gap: 18 }}>
          <div className="card" style={{ flex: '2 1 480px', padding: 22, background: 'var(--safe-bg)', color: 'var(--safe-ink)' }}>
            <h2 style={{ fontSize: 34 }}>Safe for little hands</h2>
            <p style={{ margin: '6px 0 0' }}>No accounts, no ads, no chat and no links out. Every game runs in the browser, and stars are saved on this device only.</p>
          </div>
          <div className="card" style={{ flex: '1 1 280px', padding: 22, background: 'var(--acc2)', color: 'var(--acc2-ink)' }}>
            <h2 style={{ fontSize: 30 }}>Grown-ups</h2>
            <p style={{ margin: '4px 0 12px' }}>HoppyKit is free forever. Chip in to help add more games.</p>
            <Link href="/grown-ups" className="btn">Ways to help</Link>
          </div>
        </div>
      </section>
    </>
  );
}
