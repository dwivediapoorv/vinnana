import Image from 'next/image';
import Link from 'next/link';
import Qty from '@/components/Qty';
import { products } from '@/data/products';
import { content } from '@/data/product-content';
import { site } from '@/data/site';
import { shop } from '@/data/shop';
import './store.css';

export const metadata = {
  title: 'Store layout preview',
  robots: { index: false, follow: false },
};

const product = products.find((p) => p.slug === 'kt-gel');
const c = content['kt-gel'];

const roles = [
  ['Diclofenac diethylamine 1.16% w/w', 'A pain and anti-inflammatory medicine that works on the skin.'],
  ['Linseed oil 3% w/w', 'Helps reduce inflammation, supports blood flow and helps the gel pass through the skin.'],
  ['Methyl salicylate 10% w/w', 'Gives a cooling feel on the skin.'],
  ['Menthol 5% w/w', 'Gives a cooling feel on the skin.'],
];

const Cart = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.3" /><circle cx="18" cy="20" r="1.3" /></svg>
);
const Search = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
);

function Gallery() {
  return (
    <div className="sp-gallery">
      <div className="sp-main-img" role="img" aria-label="KT Gel product photo coming soon"><strong>KT Gel</strong><span>Product photo</span></div>
      <div className="sp-thumbs">
        {['Front', 'Back', 'Pack', 'In use'].map((t, i) => (
          <div key={t} className={`sp-thumb${i === 0 ? ' active' : ''}`} role="img" aria-label={`${t} photo coming soon`}><span>{t}</span></div>
        ))}
      </div>
    </div>
  );
}

export default function StorePreview() {
  return (
    <div className="sp">
      <div className="sp-announce">Layout preview of the planned Shopify store. Photos are placeholders.</div>
      <header className="sp-header">
        <div className="sp-wrap sp-bar">
          <Link href="/store-preview" className="sp-logo"><Image src="/logo.png" alt={site.legalName} width={900} height={196} preload /></Link>
          <nav className="sp-nav" aria-label="Store">
            <a href="#product">Shop</a><a href="#how">How to use</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
          </nav>
          <div className="sp-icons"><span aria-label="Search"><Search /></span><span aria-label="Cart"><Cart /></span></div>
        </div>
      </header>

      <main>
        <section id="product" className="sp-wrap sp-product">
          <Gallery />
          <div className="sp-buy">
            <span className="sp-tag">{product.category}</span>
            <h1>KT Gel</h1>
            <p className="sp-lead">{c.summary}</p>
            <p className="sp-price">{shop.price} <small>{shop.priceNote}</small></p>
            <dl className="sp-facts">
              <div><dt>Pack</dt><dd>{product.pack}</dd></div>
              <div><dt>Use</dt><dd>External use only</dd></div>
            </dl>
            <div className="sp-qty-row"><span>Quantity</span><Qty /></div>
            <button type="button" className="sp-btn sp-btn-line">Add to cart</button>
            <button type="button" className="sp-btn sp-btn-solid">Buy it now</button>
            <ul className="sp-trust">
              <li>Made in India</li><li>Secure checkout</li><li>Marketed by {site.legalName}</li>
            </ul>
            <div className="sp-acc">
              <details open><summary>Composition</summary><ul>{product.composition.map((x) => <li key={x}>{x}</li>)}</ul><p>Preservative: {c.preservative}.</p></details>
              <details><summary>How to use</summary><ol>{c.howToUse.map((x) => <li key={x}>{x}</li>)}</ol></details>
              <details><summary>How it works</summary><p>{c.howItWorks}</p></details>
              <details><summary>Safety information</summary><ul>{c.cautions.map((x) => <li key={x}>{x}</li>)}</ul></details>
              <details><summary>Possible side effects</summary><ul>{c.sideEffects.map((x) => <li key={x}>{x}</li>)}</ul><p>These usually settle on their own. If they continue or get worse, stop using the gel and speak to a doctor.</p></details>
              <details><summary>Storage</summary><p>{product.storage}.</p></details>
            </div>
          </div>
        </section>

        <section className="sp-strip">
          <div className="sp-wrap sp-strip-grid">
            <div><strong>Joint and muscle relief</strong><span>For pain, inflammation and swelling</span></div>
            <div><strong>Easy-to-apply gel</strong><span>Applied directly where it hurts</span></div>
            <div><strong>Made in India</strong><span>Marketed by {site.legalName}</span></div>
          </div>
        </section>

        <section className="sp-wrap sp-section" id="who">
          <h2>Who it’s for</h2>
          <div className="sp-cards">
            {c.audience.map((a) => <div key={a.title} className="sp-card"><h3>{a.title}</h3><p>{a.text}</p></div>)}
          </div>
        </section>

        <section className="sp-band">
          <div className="sp-wrap sp-split">
            <div className="sp-feature-img" role="img" aria-label="Lifestyle photo coming soon"><span>Lifestyle photo</span></div>
            <div>
              <h2>What’s inside</h2>
              <ul className="sp-roles">{roles.map(([n, d]) => <li key={n}><strong>{n}</strong><span>{d}</span></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="sp-wrap sp-section" id="how">
          <h2>How to use</h2>
          <ol className="sp-steps">
            {c.howToUse.map((s, i) => <li key={s}><b>{i + 1}</b><span>{s}</span></li>)}
          </ol>
        </section>

        <section className="sp-wrap sp-section sp-narrow" id="faq">
          <h2>Frequently asked questions</h2>
          {c.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>

        <section className="sp-cta">
          <div className="sp-wrap">
            <h2>Relief for sore joints and muscles</h2>
            <a href="#product" className="sp-btn sp-btn-solid sp-btn-inline">Shop KT Gel</a>
          </div>
        </section>
      </main>

      <footer className="sp-footer" id="contact">
        <div className="sp-wrap sp-foot-grid">
          <div>
            <Image src="/logo.png" alt={site.legalName} width={900} height={196} className="sp-foot-logo" />
            <p>{site.address.join(', ')}</p>
          </div>
          <div>
            <h3>Store</h3>
            <p><a href="#product">Shop</a><br /><a href="#how">How to use</a><br /><a href="#faq">FAQ</a></p>
          </div>
          <div>
            <h3>Policies</h3>
            <p>Shipping policy<br />Refund policy<br />Privacy policy<br />Terms of service</p>
          </div>
        </div>
        <div className="sp-wrap sp-legal">
          <p>Information on this website is for reference and is not medical advice. Read the label and use as directed.</p>
          <p>© {new Date().getFullYear()} {site.legalName}. Website developed and managed by <a href="https://rareinput.com" target="_blank" rel="noopener">Rare Input</a>.</p>
          <p><Link href="/products/kt-gel">Back to the KT Gel page</Link></p>
        </div>
      </footer>

      <div className="sp-sticky"><span>KT Gel <b>{shop.price}</b></span><button type="button" className="sp-btn sp-btn-solid">Add to cart</button></div>
    </div>
  );
}
