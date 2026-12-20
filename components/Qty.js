'use client';

import { useState } from 'react';

export default function Qty() {
  const [n, setN] = useState(1);
  return (
    <div className="sp-qty" role="group" aria-label="Quantity">
      <button type="button" aria-label="Decrease quantity" onClick={() => setN(Math.max(1, n - 1))}>−</button>
      <span aria-live="polite">{n}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => setN(Math.min(10, n + 1))}>+</button>
    </div>
  );
}
