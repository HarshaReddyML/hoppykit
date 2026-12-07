import { ThemePicker } from '@/components/Header';
import { currencies } from '@/lib/catalog';

export const metadata = { title: 'For grown-ups' };

export default function GrownUps() {
  return (
    <section className="wrap band" style={{ display: 'grid', gap: 18 }}>
      <h1 style={{ fontSize: 56 }}>For grown-ups</h1>
      <div className="card" style={{ padding: 22 }}>
        <h2 style={{ fontSize: 30 }}>How HoppyKit keeps kids safe</h2>
        <ul style={{ margin: '8px 0 0', paddingLeft: 22 }}>
          <li>No accounts, sign-ups or personal details, ever.</li>
          <li>No ads, no chat, and no links that leave the site from kids&apos; pages.</li>
          <li>Every game runs in the browser. Stars, age and theme are saved on this device only.</li>
          <li>Read-aloud uses the device&apos;s own voice; nothing is recorded.</li>
        </ul>
      </div>
      <div className="card" style={{ padding: 22 }}>
        <h2 style={{ fontSize: 30 }}>Look and feel</h2>
        <p style={{ margin: '6px 0 12px' }}>Pick a theme: Crayon, Playground or Midnight.</p>
        <ThemePicker />
      </div>
      <div className="card" style={{ padding: 22 }}>
        <h2 style={{ fontSize: 30 }}>Coins and clocks</h2>
        <p style={{ margin: '6px 0 0' }}>The coin counter picks your currency from the device region. You can change it inside the game. Supported: {currencies.map(c => `${c.name} (${c.symbol})`).join(', ')}.</p>
      </div>
      <div className="card" style={{ padding: 22, background: 'var(--acc2)', color: 'var(--acc2-ink)' }}>
        <h2 style={{ fontSize: 30 }}>Help keep HoppyKit free</h2>
        <p style={{ margin: '6px 0 0' }}>Donations will open soon. They pay for new games and hosting. HoppyKit will never show ads to kids.</p>
      </div>
    </section>
  );
}
