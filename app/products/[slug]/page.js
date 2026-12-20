import Link from 'next/link';
import { notFound } from 'next/navigation';
import Placeholder from '@/components/Placeholder';
import { products, fullName } from '@/data/products';

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

const find = async (params) => {
  const { slug } = await params;
  return products.find((p) => p.slug === slug);
};

export async function generateMetadata({ params }) {
  const p = await find(params);
  if (!p) return {};
  return { title: fullName(p), description: `${fullName(p)}: ${p.composition.join(' + ')}.` };
}

export default async function Product({ params }) {
  const p = await find(params);
  if (!p) notFound();
  return (
    <div className="wrap section">
      <Link href="/products" className="back">← All products</Link>
      <div className="detail">
        <Placeholder product={p} />
        <div>
          <span className="tag">{p.category}</span>
          <h1>{fullName(p)}</h1>
          {p.prescription && <p className="rx">Prescription medicine (Rx)</p>}
          <h2>Composition</h2>
          <ul>{p.composition.map((c) => <li key={c}>{c}</li>)}</ul>
          {(p.pack || p.storage) && (
            <dl>
              {p.pack && <><dt>Pack size</dt><dd>{p.pack}</dd></>}
              {p.storage && <><dt>Storage</dt><dd>{p.storage}</dd></>}
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}
