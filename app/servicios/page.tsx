import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Eye, Baby, Glasses, Brain, Focus, BookOpen, Activity, ArrowRight, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Servicios | Optometría y más en Ceutí, Murcia',
  description: 'Descubre todos los servicios de Aloho en Ceutí, Murcia: optometría, optometría pediátrica, control de miopía, lentes de contacto, ambliopía y baja visión.',
};

const services = [
  {
    id: 'optometria',
    icon: Eye,
    title: 'Optometría y salud visual',
    color: 'var(--teal)',
    desc: 'Realizamos revisiones visuales completas utilizando los equipos más avanzados del mercado. Detectamos y tratamos problemas de refracción, evaluamos la salud ocular y hacemos seguimiento continuo de tu visión.',
    includes: ['Agudeza visual', 'Refracción completa', 'Salud ocular', 'Presión intraocular', 'Campo visual', 'Fondo de ojo'],
  },
  {
    id: 'pediatrica',
    icon: Baby,
    title: 'Optometría pediátrica',
    color: 'var(--pink)',
    desc: 'Nos especializamos en la detección precoz de problemas visuales en niños. Una detección temprana puede cambiar el desarrollo educativo y personal de tu hijo. Hacemos revisiones desde los 6 meses de edad.',
    includes: ['Revisión desde 6 meses', 'Estimulación visual temprana', 'Detección de estrabismo', 'Ambliopía infantil', 'Miopía escolar', 'Coordinación ojo-mano'],
  },
  {
    id: 'control-miopia',
    icon: Focus,
    title: 'Control de miopía',
    color: 'var(--lime)',
    desc: 'La miopía avanza con la edad, especialmente en niños. Utilizamos las técnicas más avanzadas para frenar su progresión: lentes ortoqueratológicas, lentes de contacto especiales y tratamientos ópticos.',
    includes: ['Ortoqueratología (Orto-K)', 'Lentes MiSight®', 'Lentes Stellest®', 'Atropina 0.01%', 'Seguimiento mensual', 'Educación visual'],
  },
  {
    id: 'lentes-contacto',
    icon: Glasses,
    title: 'Lentes de contacto',
    color: 'var(--cyan)',
    desc: 'Adaptación personalizada de lentes de contacto para cada necesidad: esféricas, tóricas, multifocales, desechables, mensuales o para corrección de irregularidades corneales.',
    includes: ['Lentes blandas', 'Lentes rígidas', 'Tóricas y multifocales', 'Lentes esclerales', 'Queratocono', 'Cursos de uso y mantenimiento'],
  },
  {
    id: 'ambliopia',
    icon: Brain,
    title: 'Ambliopía y estrabismo',
    color: 'var(--salmon)',
    desc: 'Tratamos el "ojo vago" con las técnicas más efectivas. El diagnóstico y tratamiento tempranos son fundamentales para conseguir los mejores resultados funcionales.',
    includes: ['Diagnóstico temprano', 'Oclusiones terapéuticas', 'Penalización óptica', 'Terapia visual', 'Prismas', 'Seguimiento multidisciplinar'],
  },
  {
    id: 'aprendizaje',
    icon: BookOpen,
    title: 'Visión y aprendizaje',
    color: 'var(--yellow)',
    desc: 'Muchos problemas de aprendizaje están relacionados con la visión. Evaluamos la eficacia visual completa: convergencia, acomodación, movimientos oculares y procesamiento visual.',
    includes: ['Evaluación de eficacia visual', 'Dislexia visual', 'Problemas de lectura', 'Coordinación visomotriz', 'Terapia visual activa', 'Informes para colegios'],
  },
  {
    id: 'baja-vision',
    icon: Activity,
    title: 'Baja visión',
    color: 'var(--teal-light)',
    desc: 'Ayudamos a personas con discapacidad visual a mejorar su calidad de vida mediante ayudas ópticas y tecnológicas especializadas.',
    includes: ['Evaluación funcional', 'Ayudas ópticas', 'Lupas y telescopios', 'Filtros selectivos', 'Ayudas electrónicas', 'Rehabilitación visual'],
  },
];

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="badge badge-teal" style={{ marginBottom: '1rem', display: 'inline-flex' }}>Ceutí, Murcia</span>
          <h1 className="font-magical text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Nuestros servicios
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Todo lo que necesitas para tu salud visual, en un solo lugar y con la atención familiar que nos caracteriza.
          </p>
        </div>
      </section>

      {/* Schema markup servicios */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'MedicalBusiness',
          name: 'Aloho Visión y Audio',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Servicios de optometría',
            itemListElement: services.map((s, i) => ({
              '@type': 'Offer',
              position: i + 1,
              name: s.title,
              description: s.desc,
            })),
          },
        })}}
      />

      {/* Servicios */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="space-y-16">
            {services.map(({ id, icon: Icon, title, color, desc, includes }, idx) => (
              <div key={id} id={id} className={`grid lg:grid-cols-2 gap-10 items-center ${idx % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={idx % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                         style={{ background: color, opacity: 0.15, position: 'absolute' }} />
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center relative"
                         style={{ background: `${color}20` }}>
                      <Icon size={24} style={{ color }} />
                    </div>
                    <h2 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>{title}</h2>
                  </div>
                  <p className="leading-relaxed mb-6" style={{ color: 'var(--gray)' }}>{desc}</p>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {includes.map(item => (
                      <div key={item} className="flex items-center gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                        <span style={{ color: 'var(--dark)' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/cita" className="btn-primary">Reservar cita <ArrowRight size={16} /></Link>
                </div>
                <div className={`rounded-2xl overflow-hidden ${idx % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}
                     style={{ background: `${color}10`, padding: '2rem', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={120} style={{ color, opacity: 0.3 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-brand py-16 px-4 text-center">
        <h2 className="font-magical text-white text-3xl mb-3">¿Listo para cuidar tu visión?</h2>
        <p className="text-white/80 mb-6">Pide cita en Aloho, Ceutí (Murcia) · Lunes a Viernes</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/cita" className="btn-outline-white">Reservar cita gratis</Link>
          <a href="tel:+34868946046" className="btn-outline-white"><Phone size={16} /> +34 868 946 046</a>
        </div>
      </section>
    </>
  );
}
