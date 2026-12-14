import Image from 'next/image';
import { fullName } from '@/data/products';

export default function Placeholder({ product }) {
  if (product.image) {
    return <div className="ph"><Image src={product.image} alt={fullName(product)} fill sizes="(max-width: 700px) 100vw, 360px" /></div>;
  }
  return (
    <div className="ph" role="img" aria-label={`Photo of ${fullName(product)} coming soon`}>
      <strong>{product.name}</strong>
      <span>Photo coming soon</span>
    </div>
  );
}
