import './globals.css';
import { site } from '@/data/site';

export const metadata = {
  title: { default: `${site.legalName} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: `Product catalogue of ${site.legalName}, New Delhi.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
