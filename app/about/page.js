import { site } from '@/data/site';

export const metadata = { title: 'About' };

export default function About() {
  return (
    <div className="wrap section narrow">
      <h1>About {site.name}</h1>
      <p>{site.legalName} is a pharmaceutical marketer based in New Delhi, India. Our range covers pain management and gastrointestinal medicines.</p>
    </div>
  );
}
