import Image from 'next/image';
import Link from 'next/link';
import './globals.css';
import Nav from '@/components/Nav';
import { site } from '@/data/site';

export const metadata = {
  title: { default: `${site.legalName} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: `Product catalogue of ${site.legalName}, New Delhi.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="wrap bar">
            <Link href="/" className="logo">
              <Image src="/logo.png" alt={site.legalName} width={900} height={196} preload />
            </Link>
            <Nav />
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <p><strong>{site.legalName}</strong><br />{site.address.join(', ')}</p>
            <p>Information on this website is for reference and is not medical advice. Use prescription medicines only as directed by a registered medical practitioner.</p>
            <p>© {new Date().getFullYear()} {site.legalName}</p>
            <p>Website developed and managed by <a href="https://rareinput.com" target="_blank" rel="noopener">Rare Input</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
