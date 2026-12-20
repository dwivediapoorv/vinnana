import Link from 'next/link';
import { notFound } from 'next/navigation';
import Placeholder from '@/components/Placeholder';
import { products, fullName } from '@/data/products';
import { content } from '@/data/product-content';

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
  const c = content[p.slug];
  return { title: fullName(p), description: c ? c.summary : `${fullName(p)}: ${p.composition.join(' + ')}.` };
}

export default async function Product({ params }) {
  const p = await find(params);
  if (!p) notFound();
  const c = content[p.slug];
  return (
    <div className="wrap section">
      <Link href="/products" className="back">← All products</Link>
      <div className="detail">
        <Placeholder product={p} />
        <div>
          <span className="tag">{p.category}</span>
          <h1>{fullName(p)}</h1>
          {c && <p className="summary">{c.summary}</p>}
          {p.prescription && <p className="rx">Prescription medicine (Rx)</p>}
          <h2>Composition</h2>
          <ul>{p.composition.map((x) => <li key={x}>{x}</li>)}</ul>
          {c?.preservative && <p>Preservative: {c.preservative}.</p>}
          {(p.pack || p.storage) && (
            <dl>
              {p.pack && <><dt>Pack size</dt><dd>{p.pack}</dd></>}
              {p.storage && <><dt>Storage</dt><dd>{p.storage}</dd></>}
            </dl>
          )}
        </div>
      </div>
      {c && (
        <>
          <section className="info">
            <h2>Used for</h2>
            <ul>{c.uses.map((u) => <li key={u}>{u}</li>)}</ul>
          </section>
          <section className="info">
            <h2>Who it’s for</h2>
            <div className="audience">
              {c.audience.map((a) => <div key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}
            </div>
          </section>
          <section className="info">
            <h2>How to use</h2>
            <ol>{c.howToUse.map((s) => <li key={s}>{s}</li>)}</ol>
          </section>
          <section className="info">
            <h2>How it works</h2>
            <p>{c.howItWorks}</p>
          </section>
          <section className="info">
            <h2>Safety information</h2>
            <ul>{c.cautions.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
          <section className="info">
            <h2>Possible side effects</h2>
            <ul>{c.sideEffects.map((s) => <li key={s}>{s}</li>)}</ul>
            <p>These usually settle on their own. If they continue or get worse, stop using the gel and speak to a doctor.</p>
          </section>
          <section className="info">
            <h2>Frequently asked questions</h2>
            {c.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </section>
          {c.storePreview && (
            <section className="info">
              <h2>Store preview</h2>
              <p><Link href={c.storePreview}>See how the KT Gel store page will look →</Link></p>
            </section>
          )}
        </>
      )}
    </div>
  );
}
