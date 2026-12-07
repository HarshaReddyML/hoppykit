import { notFound } from 'next/navigation';
import { subjects, subjectById, tools } from '@/lib/catalog';
import ToolTile from '@/components/ToolTile';

export function generateStaticParams() { return subjects.map(s => ({ id: s.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const s = subjectById((await params).id);
  return s ? { title: `${s.name} games for kids`, description: s.blurb } : {};
}

export default async function SubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const s = subjectById((await params).id);
  if (!s) notFound();
  const list = tools.filter(t => t.subject === s.id).sort((a, b) => Number(b.ready) - Number(a.ready));
  return (
    <section className="wrap band">
      <h1 style={{ fontSize: 56 }}><span style={{ background: `var(--p${s.tone})`, color: 'var(--tile-ink)', padding: '0 12px', borderRadius: 10 }}>{s.name}</span></h1>
      <p style={{ fontSize: 19, margin: '12px 0 24px' }}>{s.blurb}</p>
      <div className="grid4">{list.map(t => <ToolTile key={t.id} t={t} />)}</div>
    </section>
  );
}
