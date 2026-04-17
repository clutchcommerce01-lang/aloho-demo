'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/lib/utils';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CarritoPage() {
  const { items, removeItem, updateQty, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="max-w-xl mx-auto px-4 text-center">
          <ShoppingBag size={72} className="mx-auto mb-6" style={{ color: 'var(--gray-light)' }} />
          <h1 className="font-magical text-3xl mb-3" style={{ color: 'var(--dark)' }}>Tu carrito está vacío</h1>
          <p className="mb-6" style={{ color: 'var(--gray)' }}>Descubre nuestra colección y añade tus gafas favoritas.</p>
          <Link href="/tienda" className="btn-primary btn-lg">Ir a la tienda <ArrowRight size={18} /></Link>
        </div>
      </section>
    );
  }

  const subtotal = total();
  const shipping  = subtotal >= 60 ? 0 : 4.99;
  const totalFinal = subtotal + shipping;

  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="font-magical text-3xl mb-8" style={{ color: 'var(--dark)' }}>Tu carrito ({items.reduce((s, i) => s + i.quantity, 0)} artículos)</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="card p-4 flex gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50">
                  <Image
                    src={product.images[0] || '/images/products/placeholder.jpg'}
                    alt={product.name}
                    width={80} height={80}
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                    onError={(e) => { (e.target as HTMLImageElement).src = '/images/products/placeholder.jpg'; }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold uppercase" style={{ color: 'var(--teal)' }}>{product.brand}</p>
                  <Link href={`/producto/${product.slug}`} className="font-medium text-sm line-clamp-2 hover:underline" style={{ color: 'var(--dark)' }}>
                    {product.name}
                  </Link>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--gray)' }}>{product.material} · Ref: {product.sku}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button className="qty-btn" onClick={() => updateQty(product.id, quantity - 1)}><Minus size={12} /></button>
                      <span className="w-6 text-center text-sm font-bold" style={{ color: 'var(--dark)' }}>{quantity}</span>
                      <button className="qty-btn" onClick={() => updateQty(product.id, quantity + 1)}><Plus size={12} /></button>
                    </div>
                    <p className="font-bold" style={{ color: 'var(--pink)' }}>{formatPrice(product.price * quantity)}</p>
                    <button onClick={() => removeItem(product.id)} className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Eliminar">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button onClick={clearCart} className="text-sm text-red-400 hover:text-red-600 transition-colors">
              Vaciar carrito
            </button>
          </div>

          {/* Resumen */}
          <div>
            <div className="card p-6 sticky top-24">
              <h2 className="font-bold text-lg mb-4" style={{ color: 'var(--dark)' }}>Resumen del pedido</h2>
              <div className="space-y-3 text-sm mb-4">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between">
                    <span className="truncate pr-2" style={{ color: 'var(--gray)', maxWidth: '160px' }}>{product.name} ×{quantity}</span>
                    <span style={{ color: 'var(--dark)' }}>{formatPrice(product.price * quantity)}</span>
                  </div>
                ))}
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--gray)' }}>Subtotal</span>
                    <span style={{ color: 'var(--dark)' }}>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span style={{ color: 'var(--gray)' }}>Envío</span>
                    <span style={{ color: shipping === 0 ? 'var(--teal)' : 'var(--dark)' }}>
                      {shipping === 0 ? 'Gratis' : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs mt-1" style={{ color: 'var(--gray)' }}>
                      Envío gratis a partir de 60€
                    </p>
                  )}
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-base">
                  <span style={{ color: 'var(--dark)' }}>Total</span>
                  <span style={{ color: 'var(--pink)' }}>{formatPrice(totalFinal)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn-primary w-full justify-center">
                Finalizar compra <ArrowRight size={16} />
              </Link>
              <Link href="/tienda" className="text-center text-sm mt-3 block hover:underline" style={{ color: 'var(--gray)' }}>
                ← Seguir comprando
              </Link>
              {/* Payment icons */}
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className="text-xs" style={{ color: 'var(--gray)' }}>Pago seguro:</span>
                <span className="badge badge-teal">Stripe</span>
                <span className="badge badge-yellow">PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
