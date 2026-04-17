import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/store/ProductCard';
import { Eye, Baby, Glasses, Star, MapPin, Phone, ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Aloho Visión y Audio | Óptica en Ceutí, Murcia',
  description: 'Óptica familiar en Ceutí, Murcia. Especialistas en optometría, control de miopía pediátrica, gafas graduadas y gafas de sol. ¡Pide tu cita hoy!',
};

const services = [
  { icon: Eye,     title: 'Optometría',        desc: 'Revisiones completas de tu salud visual con la tecnología más avanzada.',              href: '/servicios#optometria' },
  { icon: Baby,    title: 'Óptica Pediátrica', desc: 'Especialistas en visión infantil y control de miopía. Cuidamos los ojos de tus hijos.', href: '/servicios#pediatrica' },
  { icon: Glasses, title: 'Gafas y Lentes',    desc: 'Las mejores marcas en gafas graduadas, de sol y lentes de contacto.',                  href: '/tienda' },
];

const values = [
  'Atención 100% personalizada', 'Equipos de diagnóstico de última generación',
  'Especialistas en optometría pediátrica', 'Marcas de calidad a precios justos',
  'Clínica familiar desde el primer día', 'Control de miopía certificado',
];

export default async function HomePage() {
  const { products: featured } = await getProducts({ featured: true, take: 4 }).catch(() => ({ products: [] }));
  const { products: latest }   = await getProducts({ take: 4 }).catch(() => ({ products: [] }));
  const showProducts = featured.length > 0 ? featured : latest;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden gradient-hero" style={{ minHeight: '88vh', display: 'flex', alignItems: 'center' }}>
        <div className="absolute inset-0">
          <Image src="/images/shop/escaparate-aloho-shop.jpg" alt="Aloho óptica Ceutí Murcia" fill priority style={{ objectFit: 'cover', opacity: 0.2 }} />
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-15 pointer-events-none hidden lg:block">
          <Image src="/images/graphics/OJO INF-AZUL.png" alt="" fill style={{ objectFit: 'contain', objectPosition: 'right center' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20" style={{ zIndex: 10 }}>
          <div style={{ maxWidth: '680px' }}>
            <span className="badge badge-teal" style={{ marginBottom: '1rem', display: 'inline-flex' }}>Óptica en Ceutí, Murcia</span>
            <h1 className="font-magical text-white" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.1, marginBottom: '1.25rem' }}>
              Tu visión,{' '}
              <span style={{ color: 'var(--teal-light)' }}>nuestra</span>{' '}
              <span style={{ color: 'var(--lime)' }}>pasión</span>
            </h1>
            <p className="text-white/80 text-lg" style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
              En Aloho te cuidamos como si fueras de la familia. Especialistas en salud visual
              con el trato cercano y profesional que mereces.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/cita" className="btn-primary btn-lg">Reservar cita gratis</Link>
              <Link href="/tienda" className="btn-outline-white btn-lg">
                Ver tienda <ArrowRight size={18} />
              </Link>
            </div>
            <div className="flex flex-wrap gap-4 mt-6">
              {['Revisión visual gratuita', 'Más de 384 modelos', 'Envío a toda España'].map(t => (
                <span key={t} className="flex items-center gap-1.5 text-white/70 text-sm">
                  <CheckCircle size={14} style={{ color: 'var(--lime)' }} /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICIOS ────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--gray-light)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="section-title">Nuestros servicios</h2>
          <p className="section-subtitle">Cuidamos tu salud visual con la atención personalizada que te mereces.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ icon: Icon, title, desc, href }) => (
              <Link key={title} href={href} className="card p-6 text-center group" style={{ display: 'block' }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                     style={{ background: 'linear-gradient(135deg, var(--teal), var(--teal-light))' }}>
                  <Icon size={26} color="white" />
                </div>
                <h3 className="font-bold mb-2" style={{ color: 'var(--dark)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--gray)' }}>{desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--teal)' }}>
                  Saber más <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOBRE NOSOTROS ───────────────────────────────── */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-3 relative">
              <div className="rounded-2xl overflow-hidden aspect-square">
                <Image src="/images/shop/IMG_7377.jpg" alt="Aloho óptica" width={400} height={400} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square" style={{ marginTop: '2rem' }}>
                <Image src="/images/shop/IMG_7379.jpg" alt="Interior óptica Aloho" width={400} height={400} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className="rounded-2xl overflow-hidden col-span-2" style={{ height: '200px' }}>
                <Image src="/images/shop/IMG_7380.jpg" alt="Gafas Aloho Ceutí" width={800} height={200} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-20" style={{ background: 'var(--teal)' }} />
            </div>
            <div>
              <span className="badge badge-lime" style={{ marginBottom: '1rem', display: 'inline-flex' }}>Óptica familiar</span>
              <h2 className="font-magical mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'var(--dark)', lineHeight: 1.2 }}>
                Una óptica donde te cuidan de verdad
              </h2>
              <p className="text-lg mb-4 leading-relaxed" style={{ color: 'var(--gray)' }}>
                Almudena y su equipo en Aloho no son solo profesionales: son tu familia visual. Cada revisión, cada recomendación, cada gafa elegida lleva el sello de la confianza y el cariño.
              </p>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--gray)' }}>
                Ubicados en el corazón de Ceutí (Murcia), somos el centro de referencia en optometría pediátrica, control de miopía y lentes de contacto de toda la región.
              </p>
              <ul className="space-y-2 mb-8">
                {values.map(v => (
                  <li key={v} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={16} style={{ color: 'var(--teal)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--dark)' }}>{v}</span>
                  </li>
                ))}
              </ul>
              <Link href="/acerca-de" className="btn-teal">Conoce nuestro equipo <ArrowRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTOS ────────────────────────────────────── */}
      {showProducts.length > 0 && (
        <section className="section" style={{ background: 'var(--gray-light)' }}>
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="section-title">Nuestra colección</h2>
            <p className="section-subtitle">Más de 384 modelos de las mejores marcas internacionales.</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {showProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
            <div className="text-center">
              <Link href="/tienda" className="btn-primary btn-lg">Ver todo el catálogo <ArrowRight size={20} /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="gradient-brand py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[{ num: '384+', label: 'Modelos' }, { num: '75+', label: 'Marcas' }, { num: '100%', label: 'Personalizado' }, { num: '0€', label: 'Revisión visual' }].map(({ num, label }) => (
              <div key={label}>
                <p className="font-magical" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white' }}>{num}</p>
                <p className="text-white/75 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIOS ──────────────────────────────────── */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="section-title">Lo que dicen nuestros clientes</h2>
          <p className="section-subtitle">La confianza de nuestras familias es nuestro mejor aval.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'María García',    text: 'Llevo años viniendo a Aloho y siempre me tratan como si fuera de la familia. Almudena es increíble con mis hijos.' },
              { name: 'José Martínez',   text: 'Me detectaron un problema visual que nadie más había encontrado. El equipo es muy profesional y cercano.' },
              { name: 'Ana Ruiz',        text: 'La mejor óptica de Murcia sin duda. Los precios son muy razonables y la atención es de diez.' },
            ].map(({ name, text }) => (
              <div key={name} className="card p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="var(--yellow)" color="var(--yellow)" />)}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--gray)' }}>&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: 'var(--teal)' }}>{name[0]}</div>
                  <span className="font-bold text-sm" style={{ color: 'var(--dark)' }}>{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--dark)' }}>
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <Image src="/images/graphics/OJO INF-VERDE.png" alt="" width={100} height={100} className="mx-auto mb-6 animate-float" />
          <h2 className="font-magical text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
            ¿Cuándo fue tu última revisión visual?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Reserva tu cita gratuita en Aloho. En Ceutí, Murcia te esperamos con los brazos abiertos.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/cita" className="btn-primary btn-lg">Reservar cita gratis</Link>
            <a href="tel:+34868946046" className="btn-outline-white btn-lg"><Phone size={18} /> +34 868 946 046</a>
          </div>
          <div className="flex items-center justify-center gap-2 mt-6 text-white/50 text-sm">
            <MapPin size={14} /><span>Calle Huete, 71 · Ceutí, Murcia</span>
          </div>
        </div>
      </section>
    </>
  );
}
