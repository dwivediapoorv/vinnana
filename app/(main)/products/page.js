import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';

export const metadata = { title: 'Products' };

export default function Products() {
  return (
    <div className="wrap section">
      <h1>Products</h1>
      {categories.map((c) => (
        <section key={c}>
          <h2>{c}</h2>
          <div className="grid">{products.filter((p) => p.category === c).map((p) => <ProductCard key={p.slug} product={p} showComposition />)}</div>
        </section>
      ))}
    </div>
  );
}
