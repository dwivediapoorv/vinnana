import { site } from '@/data/site';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <div className="wrap section narrow">
      <h1>Contact</h1>
      <address><strong>{site.legalName}</strong><br />{site.address.map((l) => <span key={l}>{l}<br /></span>)}</address>
      {site.email && <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>}
      {site.phone && <p>Phone: <a href={`tel:${site.phone}`}>{site.phone}</a></p>}
    </div>
  );
}
