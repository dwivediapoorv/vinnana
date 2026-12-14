import Link from 'next/link';
import Placeholder from './Placeholder';
import { fullName } from '@/data/products';

export default function ProductCard({ product, showComposition = false }) {
  return (
    <Link href={`/products/${product.slug}`} className="card">
      <Placeholder product={product} />
      <div className="card-body">
        <span className="tag">{product.category}</span>
        <h3>{fullName(product)}</h3>
        {showComposition && <p>{product.composition.join(' + ')}</p>}
      </div>
    </Link>
  );
}
