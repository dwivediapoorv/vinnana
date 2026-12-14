import Image from 'next/image';
import Link from 'next/link';
import './globals.css';
import { site } from '@/data/site';

export const metadata = {
  title: { default: `${site.legalName} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: `Product catalogue of ${site.legalName}, New Delhi.`,
};

const nav = [['/products', 'Products'], ['/about', 'About'], ['/contact', 'Contact']];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="wrap bar">
            <Link href="/" className="logo">
              <Image src="/logo.png" alt={site.legalName} width={900} height={196} preload />
            </Link>
            <nav>{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <p><strong>{site.legalName}</strong><br />{site.address.join(', ')}</p>
            <p>Information on this website is for reference and is not medical advice. Use prescription medicines only as directed by a registered medical practitioner.</p>
            <p>© {new Date().getFullYear()} {site.legalName}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
