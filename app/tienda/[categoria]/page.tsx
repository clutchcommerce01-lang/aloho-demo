import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProducts, getBrands } from '@/lib/products';
import ProductCard from '@/components/store/ProductCard';
import StoreFilters from '@/components/store/StoreFilters';
import Link from 'next/link';
import { CATEGORIES_LABEL } from '@/types';

interface Props { params: Promise<{ categoria: string }>; searchParams: Promise<Record<string, string | undefined>>; }

const CAT_MAP: Record<string, string> = {
  'gafas-graduadas': 'Gafas graduadas',
  'gafas-de-sol':    'Gafas de sol',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const label = CATEGORIES_LABEL[categoria];
  if (!label) return { title: 'Categoría no encontrada' };
  return {
    title: `${label} | Aloho – Óptica Ceutí, Murcia`,
    description: `Compra ${label.toLowerCase()} en Aloho, óptica en Ceutí, Murcia. Amplia selección de marcas con envío a toda España.`,
  };
}

export default async function CategoriaPage({ params, searchParams }: Props) {
  const { categoria } = await params;
  const sp = await searchParams;
  const categoryName = CAT_MAP[categoria];
  if (!categoryName) notFound();

  const page    = Math.max(1, Number(sp.pagina) || 1);
  const perPage = 24;

  const [{ products, total }, brands] = await Promise.all([
    getProducts({ category: categoryName, brand: sp.marca, material: sp.material, gender: sp.genero, sort: sp.orden as 'price_asc', take: perPage, skip: (page - 1) * perPage }),
    getBrands(),
  ]);

  const totalPages = Math.ceil(total / perPage);

  return (
    <>
      <div className="gradient-hero py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-magical text-white text-3xl md:text-4xl mb-2">{CATEGORIES_LABEL[categoria]}</h1>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Link href="/">Inicio</Link><span>/</span>
            <Link href="/tienda">Tienda</Link><span>/</span>
            <span className="text-white">{CATEGORIES_LABEL[categoria]}</span>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="w-full lg:w-64 flex-shrink-0">
              <StoreFilters brands={brands} currentParams={{ ...sp, categoria }} />
            </aside>
            <div className="flex-1">
              <p className="text-sm mb-6" style={{ color: 'var(--gray)' }}>
                <strong style={{ color: 'var(--dark)' }}>{total}</strong> productos en {CATEGORIES_LABEL[categoria].toLowerCase()}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => {
                    const nsp = new URLSearchParams({ ...sp, categoria, pagina: String(n)});
                    return (
                      <Link key={n} href={`/tienda/${categoria}?${nsp}`}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-all"
                        style={n === page ? { background: 'var(--teal)', color: 'white' } : { color: 'var(--dark)' }}>
                        {n}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateStaticParams() {
  return [{ categoria: 'gafas-graduadas' }, { categoria: 'gafas-de-sol' }];
}
