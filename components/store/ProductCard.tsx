'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Heart } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/store/cart';
import toast from 'react-hot-toast';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    toast.success('Añadido al carrito', {
      style: { background: 'var(--teal)', color: 'white', borderRadius: '12px' },
      iconTheme: { primary: 'white', secondary: 'var(--teal)' },
    });
  };

  const imgSrc = product.images[0] || `/images/products/placeholder.jpg`;

  return (
    <Link href={`/producto/${product.slug}`} className="card group block">
      <div className="product-img-wrapper">
        <Image
          src={imgSrc}
          alt={product.name}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={(e) => { (e.target as HTMLImageElement).src = '/images/products/placeholder.jpg'; }}
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.featured && <span className="badge badge-pink">Destacado</span>}
          {product.gender && product.gender !== 'UNISEX' && (
            <span className="badge badge-teal">
              {product.gender === 'INFANTIL' ? 'Infantil' :
               product.gender === 'FEMENINO' ? 'Mujer' : 'Hombre'}
            </span>
          )}
        </div>
        {/* Actions overlay */}
        <div className="absolute inset-0 flex items-end justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
             style={{ background: 'linear-gradient(to top, rgba(26,26,46,0.5) 0%, transparent 50%)' }}>
          <button
            onClick={handleAdd}
            className="btn-primary btn-sm flex items-center gap-1.5"
          >
            <ShoppingBag size={14} /> Añadir
          </button>
          <button
            onClick={e => e.preventDefault()}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-all"
            style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}
            aria-label="Guardar en favoritos"
          >
            <Heart size={14} />
          </button>
        </div>
      </div>

      <div className="p-3">
        {product.brand && (
          <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--teal)' }}>
            {product.brand}
          </p>
        )}
        <h3 className="text-sm font-medium leading-snug mb-1 line-clamp-2" style={{ color: 'var(--dark)' }}>
          {product.name}
        </h3>
        {product.material && (
          <p className="text-xs mb-2" style={{ color: 'var(--gray)' }}>{product.material}</p>
        )}
        <p className="font-bold text-base" style={{ color: 'var(--pink)' }}>
          {product.price > 0 ? formatPrice(product.price) : 'Consultar precio'}
        </p>
      </div>
    </Link>
  );
}
