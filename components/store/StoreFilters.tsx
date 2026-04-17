'use client';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
import { Filter, ChevronDown, X } from 'lucide-react';

interface Props {
  brands: string[];
  currentParams: Record<string, string | undefined>;
}

export default function StoreFilters({ brands, currentParams }: Props) {
  const router   = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const update = (key: string, value: string | null) => {
    const sp = new URLSearchParams(currentParams as Record<string, string>);
    if (value) sp.set(key, value);
    else sp.delete(key);
    sp.delete('pagina');
    router.push(`${pathname}?${sp}`);
  };

  const clearAll = () => router.push(pathname);

  const hasFilters = ['marca', 'material', 'genero', 'min', 'max', 'q'].some(k => currentParams[k]);

  return (
    <>
      {/* Mobile toggle */}
      <button onClick={() => setOpen(!open)} className="lg:hidden w-full flex items-center justify-between btn-outline mb-4">
        <span className="flex items-center gap-2"><Filter size={16} /> Filtros</span>
        <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`space-y-6 ${open ? 'block' : 'hidden lg:block'}`}>
        {hasFilters && (
          <button onClick={clearAll} className="flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--pink)' }}>
            <X size={14} /> Limpiar filtros
          </button>
        )}

        {/* Búsqueda */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gray)' }}>Buscar</p>
          <input
            type="search"
            defaultValue={currentParams.q}
            placeholder="Nombre o marca..."
            className="input"
            onChange={e => update('q', e.target.value || null)}
          />
        </div>

        {/* Categoría */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gray)' }}>Categoría</p>
          <div className="space-y-1">
            {[['', 'Todas'], ['Gafas graduadas', 'Graduadas'], ['Gafas de sol', 'De sol']].map(([val, label]) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer py-1">
                <input type="radio" name="cat" value={val} className="accent-teal-500"
                  defaultChecked={currentParams.categoria === val || (!val && !currentParams.categoria)}
                  onChange={() => update('categoria', val ? (val === 'Gafas graduadas' ? 'gafas-graduadas' : 'gafas-de-sol') : null)} />
                <span className="text-sm" style={{ color: 'var(--dark)' }}>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Género */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gray)' }}>Género</p>
          <div className="space-y-1">
            {[['', 'Todos'], ['FEMENINO', 'Mujer'], ['MASCULINO', 'Hombre'], ['INFANTIL', 'Infantil'], ['UNISEX', 'Unisex']].map(([val, label]) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer py-1">
                <input type="radio" name="genero" value={val} className="accent-teal-500"
                  defaultChecked={currentParams.genero === val}
                  onChange={() => update('genero', val || null)} />
                <span className="text-sm" style={{ color: 'var(--dark)' }}>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Material */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gray)' }}>Material</p>
          <div className="space-y-1">
            {[['', 'Todos'], ['METAL', 'Metal'], ['ACETATO', 'Acetato'], ['TITANIO', 'Titanio'], ['INJECTED', 'Inyectado']].map(([val, label]) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer py-1">
                <input type="radio" name="mat" value={val} className="accent-teal-500"
                  defaultChecked={currentParams.material === val}
                  onChange={() => update('material', val || null)} />
                <span className="text-sm" style={{ color: 'var(--dark)' }}>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Precio */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gray)' }}>Precio máximo</p>
          <div className="space-y-1">
            {[['', 'Todos'], ['50', 'Hasta 50€'], ['100', 'Hasta 100€'], ['150', 'Hasta 150€'], ['194', 'Hasta 194€']].map(([val, label]) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer py-1">
                <input type="radio" name="max" value={val} className="accent-teal-500"
                  defaultChecked={currentParams.max === val}
                  onChange={() => update('max', val || null)} />
                <span className="text-sm" style={{ color: 'var(--dark)' }}>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Ordenar */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gray)' }}>Ordenar</p>
          <select className="input text-sm" defaultValue={currentParams.orden}
                  onChange={e => update('orden', e.target.value || null)}>
            <option value="">Más recientes</option>
            <option value="price_asc">Precio: menor a mayor</option>
            <option value="price_desc">Precio: mayor a menor</option>
            <option value="name_asc">Nombre A–Z</option>
          </select>
        </div>

        {/* Marcas (top 20) */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gray)' }}>Marca</p>
          <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
            {brands.slice(0, 30).map(brand => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer py-0.5">
                <input type="radio" name="marca" value={brand} className="accent-teal-500"
                  defaultChecked={currentParams.marca === brand}
                  onChange={() => update('marca', brand)} />
                <span className="text-xs" style={{ color: 'var(--dark)' }}>{brand}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
