import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: { default: 'HoppyKit · free learning games for kids', template: '%s · HoppyKit' },
  description: 'Free learning tools for kids 3 to 9: letters, numbers, science, art and music. No sign-up, no ads, nothing leaves the device.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

const themeBoot = `try{var t=JSON.parse(localStorage.getItem('hk-theme'));if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="crayon" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Nunito:wght@500;700;800&family=Fredoka:wght@400;600;700&family=Baloo+2:wght@500;700;800&display=swap" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <footer className="wrap muted" style={{ textAlign: 'center', padding: '28px 16px', fontSize: 14 }}>
          HoppyKit · free learning games for kids · no accounts, no ads, nothing leaves this device
        </footer>
      </body>
    </html>
  );
}
