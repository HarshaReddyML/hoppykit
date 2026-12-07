'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import Frog from './Frog';
import { useLocal } from '@/lib/kid';

const themes = [
  { id: 'crayon', label: 'Crayon', swatch: '#ffe066' },
  { id: 'playground', label: 'Playground', swatch: '#3bb54a' },
  { id: 'midnight', label: 'Midnight', swatch: '#141433' },
];

export function useTheme() {
  const [theme, setTheme] = useLocal<string>('hk-theme', 'crayon');
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return [theme, setTheme] as const;
}

export function ThemePicker() {
  const [theme, setTheme] = useTheme();
  return (
    <div className="row" role="group" aria-label="Theme" style={{ gap: 6 }}>
      {themes.map(t => (
        <button key={t.id} className="swatch" onClick={() => setTheme(t.id)} aria-pressed={theme === t.id} aria-label={`${t.label} theme`} title={t.label}
          style={{ width: 40, height: 40, borderRadius: '50%', background: t.swatch, border: theme === t.id ? '4px solid var(--acc)' : '3px solid var(--ink)', padding: 0 }} />
      ))}
    </div>
  );
}

export default function Header() {
  const [stars] = useLocal<number>('hk-stars', 0);
  useTheme();
  return (
    <header style={{ background: 'var(--header-bg)', color: 'var(--header-ink)', borderBottom: 'var(--header-line)' }}>
      <div className="wrap row" style={{ padding: '14px max(4vw,16px)', gap: 12 }}>
        <Link href="/" className="row" style={{ textDecoration: 'none', gap: 10 }} aria-label="HoppyKit home">
          <Frog size={46} />
          <span style={{ fontFamily: 'var(--head)', fontSize: 34, fontWeight: 700 }}>HoppyKit</span>
        </Link>
        <nav className="row hnav" style={{ marginLeft: 'auto', gap: 8 }}>
          <Link href="/#subjects" style={{ padding: '8px 14px', borderRadius: 14, background: 'var(--nav-bg)', fontWeight: 800, textDecoration: 'none' }}>Subjects</Link>
          <span aria-live="polite" style={{ padding: '8px 14px', borderRadius: 14, background: 'var(--acc2)', color: 'var(--acc2-ink)', border: 'var(--border)', fontWeight: 800 }}>★ {stars} stars</span>
          <Link href="/grown-ups" style={{ padding: '8px 14px', borderRadius: 14, background: 'var(--nav-bg)', fontWeight: 800, textDecoration: 'none' }}>Grown-ups</Link>
          <ThemePicker />
        </nav>
      </div>
    </header>
  );
}
