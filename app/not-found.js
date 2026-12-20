import Link from 'next/link';
import SiteShell from '@/components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <div className="wrap section narrow">
        <h1>Page not found</h1>
        <p><Link href="/">Go to the home page</Link></p>
      </div>
    </SiteShell>
  );
}
