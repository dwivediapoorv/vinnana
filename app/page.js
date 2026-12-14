import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { site } from '@/data/site';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>{site.legalName}</h1>
          <p>{site.tagline}. Browse our range of pain management and gastrointestinal medicines.</p>
          <Link href="/products" className="button">View products</Link>
        </div>
      </section>
      <section className="wrap section">
        <h2>Our products</h2>
        <div className="grid">{products.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
    </>
  );
}
