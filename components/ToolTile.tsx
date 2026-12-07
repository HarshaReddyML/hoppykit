import Link from 'next/link';
import { Tool, subjects, ageLabel } from '@/lib/catalog';

export default function ToolTile({ t }: { t: Tool }) {
  const tone = subjects.find(s => s.id === t.subject)?.tone ?? 0;
  const inner = (
    <>
      <div className="art" style={{ background: `var(--p${tone})` }}>{t.mark}</div>
      <b>{t.name}</b>
      <small>{t.ready ? `Ages ${t.ages.map(a => ageLabel[a]).join(', ')}` : 'Coming soon'}</small>
    </>
  );
  return t.ready
    ? <Link href={`/tools/${t.id}`} className="card tile">{inner}</Link>
    : <div className="card tile soon" aria-disabled="true">{inner}</div>;
}
