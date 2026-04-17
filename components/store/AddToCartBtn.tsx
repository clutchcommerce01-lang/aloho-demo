'use client';
import { useState } from 'react';
import { ShoppingBag, Plus, Minus } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/store/cart';
import toast from 'react-hot-toast';

export default function AddToCartBtn({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  const add = () => {
    addItem(product, qty);
    toast.success(`${qty} ${qty > 1 ? 'unidades añadidas' : 'unidad añadida'} al carrito`, {
      style: { background: 'var(--teal)', color: 'white', borderRadius: '12px' },
    });
  };

  if (!product.inStock) {
    return (
      <button disabled className="w-full py-3 rounded-xl font-bold text-white opacity-50 cursor-not-allowed" style={{ background: 'var(--gray)' }}>
        Sin stock
      </button>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <p className="text-sm font-medium" style={{ color: 'var(--gray)' }}>Cantidad:</p>
        <div className="flex items-center gap-2">
          <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}><Minus size={14} /></button>
          <span className="w-8 text-center font-bold" style={{ color: 'var(--dark)' }}>{qty}</span>
          <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}><Plus size={14} /></button>
        </div>
      </div>
      <button onClick={add} className="btn-primary w-full justify-center" style={{ fontSize: '1rem' }}>
        <ShoppingBag size={18} /> Añadir al carrito
      </button>
    </div>
  );
}
