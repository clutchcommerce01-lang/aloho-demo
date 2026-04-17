import type { Metadata } from 'next';
import Link from 'next/link';
import { getProducts, getBrands } from '@/lib/products';
import ProductCard from '@/components/store/ProductCard';
import StoreFilters from '@/components/store/StoreFilters';
import { Glasses } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tienda | Gafas graduadas y de sol en Ceutí, Murcia',
  description: 'Compra online gafas graduadas, gafas de sol y accesorios en Aloho, tu óptica en Ceutí, Murcia. Más de 384 modelos de las mejores marcas.',
};

interface SearchParams { categoria?: string; marca?: string; material?: string; genero?: string; min?: string; max?: string; q?: string; orden?: string; pagina?: string; }

export default async function TiendaPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const page    = Math.max(1, Number(params.pagina) || 1);
  const perPage = 24;

  const categoryMap: Record<string, string> = {
    'gafas-graduadas': 'Gafas graduadas',
    'gafas-de-sol':    'Gafas de sol',
  };

  const filters = {
    category:  params.categoria ? categoryMap[params.categoria] : undefined,
    brand:     params.marca,
    material:  params.material,
    gender:    params.genero,
    minPrice:  params.min ? Number(params.min) : undefined,
    maxPrice:  params.max ? Number(params.max) : undefined,
    search:    params.q,
    sort:      params.orden as 'price_asc' | 'price_desc' | 'name_asc' | 'newest' | undefined,
    take:      perPage,
    skip:      (page - 1) * perPage,
  };

  const [{ products, total }, brands] = await Promise.all([
    getProducts(filters),
    getBrands(),
  ]);

  const totalPages = Math.ceil(total / perPage);

  return (
    <>
      {/* Header */}
      <div className="gradient-hero py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-magical text-white text-3xl md:text-4xl mb-2">Tienda</h1>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <span>/</span>
            <span className="text-white">Tienda</span>
            {params.categoria && <><span>/</span><span className="text-white capitalize">{params.categoria.replace(/-/g, ' ')}</span></>}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar filtros */}
            <aside className="w-full lg:w-64 flex-shrink-0">
              <StoreFilters brands={brands} currentParams={params as Record<string, string | undefined>} />
            </aside>

            {/* Grid productos */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <p className="text-sm" style={{ color: 'var(--gray)' }}>
                  <strong style={{ color: 'var(--dark)' }}>{total}</strong> productos
                </p>
                <div className="flex gap-2">
                  {[['gafas-graduadas', 'Graduadas'], ['gafas-de-sol', 'Sol']].map(([slug, label]) => (
                    <Link key={slug} href={`/tienda/${slug}`}
                      className="badge badge-teal hover:opacity-80 transition-opacity">
                      {label}
                    </Link>
                  ))}
                </div>
              </div>

              {products.length === 0 ? (
                <div className="text-center py-16">
                  <Glasses size={64} className="mx-auto mb-4" style={{ color: 'var(--gray-light)' }} />
                  <h3 className="font-magical text-xl mb-2" style={{ color: 'var(--dark)' }}>No se encontraron productos</h3>
                  <p style={{ color: 'var(--gray)' }}>Prueba con otros filtros.</p>
                  <Link href="/tienda" className="btn-teal mt-4 inline-flex">Ver todos los productos</Link>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                    {products.map(p => <ProductCard key={p.id} product={p} />)}
                  </div>
                  {/* Paginación */}
                  {totalPages > 1 && (
                    <div className="flex justify-center gap-2 mt-10">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => {
                        const sp = new URLSearchParams(params as Record<string, string>);
                        sp.set('pagina', String(n));
                        return (
                          <Link key={n} href={`/tienda?${sp}`}
                            className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${n === page ? 'text-white' : 'hover:bg-gray-100'}`}
                            style={n === page ? { background: 'var(--teal)', color: 'white' } : { color: 'var(--dark)' }}>
                            {n}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
