import { notFound } from 'next/navigation';
import Link from 'next/link';
import { tools, toolById, subjectById } from '@/lib/catalog';
import ToolView from './ToolView';

export function generateStaticParams() { return tools.filter(t => t.ready).map(t => ({ id: t.id })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const t = toolById((await params).id);
  return t ? { title: `${t.name} for kids`, description: `${t.desc} A free learning game for kids, no sign-up.` } : {};
}

export default async function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const t = toolById((await params).id);
  if (!t || !t.ready) notFound();
  const s = subjectById(t.subject)!;
  return (
    <>
      <nav className="wrap" style={{ paddingTop: 18 }} aria-label="Breadcrumb">
        <Link href="/">Home</Link> › <Link href={`/subjects/${s.id}`}>{s.name}</Link> › <span className="muted">{t.name}</span>
      </nav>
      <ToolView id={t.id} />
    </>
  );
}
