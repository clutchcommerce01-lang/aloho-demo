import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProductBySlug, getRelatedProducts } from '@/lib/products';
import ProductCard from '@/components/store/ProductCard';
import AddToCartBtn from '@/components/store/AddToCartBtn';
import { formatPrice } from '@/lib/utils';
import { Shield, Truck, RotateCcw, Tag, CheckCircle } from 'lucide-react';
import ProductImage from '@/components/store/ProductImage';

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Producto no encontrado' };
  return {
    title: `${product.name} | Aloho – Óptica Ceutí, Murcia`,
    description: `${product.name} – ${product.brand ?? ''} ${product.category}. ${product.material ?? ''} ${product.gender ?? ''}. Compra online en Aloho, óptica en Ceutí, Murcia.`,
    openGraph: { images: [product.images[0] || '/images/logos/LOGO ALOHO.png'] },
  };
}

export default async function ProductoPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 4);
  const imgSrc  = product.images[0] || '/images/products/placeholder.jpg';

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--gray)' }}>
          <Link href="/" className="hover:underline">Inicio</Link><span>/</span>
          <Link href="/tienda" className="hover:underline">Tienda</Link><span>/</span>
          <Link href={`/tienda/${product.category === 'Gafas de sol' ? 'gafas-de-sol' : 'gafas-graduadas'}`} className="hover:underline">
            {product.category}
          </Link><span>/</span>
          <span className="truncate" style={{ color: 'var(--dark)', maxWidth: '200px' }}>{product.name}</span>
        </div>
      </div>

      {/* Product */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Imagen */}
          <div>
            <div className="rounded-2xl overflow-hidden bg-gray-50" style={{ aspectRatio: '1' }}>
              <ProductImage src={imgSrc} alt={product.name} />
            </div>
          </div>

          {/* Info */}
          <div>
            {product.brand && (
              <p className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--teal)' }}>{product.brand}</p>
            )}
            <h1 className="font-magical mb-2" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: 'var(--dark)', lineHeight: 1.2 }}>
              {product.name}
            </h1>

            {/* Attributes */}
            <div className="flex flex-wrap gap-2 mb-4">
              {product.category && <span className="badge badge-teal">{product.category}</span>}
              {product.gender && product.gender !== 'UNISEX' && <span className="badge badge-yellow">{product.gender}</span>}
              {product.material && <span className="badge badge-lime">{product.material}</span>}
            </div>

            {/* Price */}
            <div className="mb-6">
              {product.price > 0 ? (
                <p className="text-3xl font-bold" style={{ color: 'var(--pink)' }}>{formatPrice(product.price)}</p>
              ) : (
                <p className="text-lg font-medium" style={{ color: 'var(--gray)' }}>Precio a consultar</p>
              )}
            </div>

            {/* SKU */}
            <p className="text-xs mb-4" style={{ color: 'var(--gray)' }}>Ref: {product.sku}</p>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle size={16} style={{ color: product.inStock ? 'var(--teal)' : 'var(--gray)' }} />
              <span className="text-sm font-medium" style={{ color: product.inStock ? 'var(--teal)' : 'var(--gray)' }}>
                {product.inStock ? 'En stock' : 'Sin stock'}
              </span>
            </div>

            {/* Add to cart */}
            <AddToCartBtn product={product} />

            {/* WhatsApp */}
            <a
              href={`https://wa.me/34601864180?text=${encodeURIComponent(`Hola, me interesa este producto: ${product.name} (Ref. ${product.sku})`)}`}
              target="_blank" rel="noopener"
              className="mt-3 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all"
              style={{ background: '#25D36620', color: '#25D366', border: '1.5px solid #25D36640' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Consultar por WhatsApp
            </a>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t">
              {[
                { icon: Truck,    label: 'Envío', sub: 'a toda España' },
                { icon: RotateCcw, label: 'Devolución', sub: '30 días' },
                { icon: Shield,   label: 'Pago', sub: '100% seguro' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={20} className="mx-auto mb-1" style={{ color: 'var(--teal)' }} />
                  <p className="text-xs font-bold" style={{ color: 'var(--dark)' }}>{label}</p>
                  <p className="text-xs" style={{ color: 'var(--gray)' }}>{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Schema producto */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        sku: product.sku,
        brand: { '@type': 'Brand', name: product.brand },
        category: product.category,
        offers: {
          '@type': 'Offer',
          url: `https://aloho.es/producto/${product.slug}`,
          priceCurrency: 'EUR',
          price: product.price,
          availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          seller: { '@type': 'Organization', name: 'Aloho Visión y Audio' },
        },
      })}} />

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="section" style={{ background: 'var(--gray-light)' }}>
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="section-title">También te puede interesar</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
