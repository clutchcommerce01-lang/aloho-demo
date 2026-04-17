import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Award, Users, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Acerca de Aloho | Óptica familiar en Ceutí, Murcia',
  description: 'Conoce la historia de Aloho y a Almudena Guillén Vigueras, optometrista apasionada que revoluciona la salud visual en Ceutí, Murcia.',
};

const values = [
  { icon: Heart,  title: 'Amabilidad y empatía',    desc: 'Te escuchamos de verdad. Cada persona es única y merece una atención personalizada.' },
  { icon: Award,  title: 'Excelencia e innovación', desc: 'Utilizamos los últimos avances en optometría para darte los mejores resultados.' },
  { icon: Users,  title: 'Confianza familiar',      desc: 'Somos esa óptica de barrio donde todos te conocen por tu nombre y cuidan tu salud.' },
];

const archetypes = [
  { title: 'El Cuidador',  color: 'var(--teal)',   desc: 'Protegemos y acompañamos a nuestros pacientes con dedicación y cariño genuino.' },
  { title: 'El Inocente',  color: 'var(--lime)',   desc: 'Vemos el mundo con optimismo. Creemos que una buena visión transforma vidas.' },
  { title: 'El Realista',  color: 'var(--yellow)', desc: 'Somos cercanos, honestos y directos. Sin tecnicismos innecesarios.' },
];

export default function AcercaDePage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-magical text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Nuestra historia
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            &ldquo;Lo esencial es invisible a los ojos&rdquo; — El Principito
          </p>
        </div>
      </section>

      {/* Almudena */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge badge-pink" style={{ marginBottom: '1rem', display: 'inline-flex' }}>Fundadora & Optometrista</span>
              <h2 className="font-magical mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'var(--dark)', lineHeight: 1.2 }}>
                Hola, soy Almudena
              </h2>
              <p className="text-lg mb-4 leading-relaxed" style={{ color: 'var(--gray)' }}>
                Optometrista de vocación y fundadora de Aloho. Siempre he creído que detrás de cada par de gafas hay una historia, una persona y una vida que merece ver el mundo con claridad.
              </p>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--gray)' }}>
                Fundé Aloho con una misión clara: crear un centro de referencia en salud visual donde la tecnología se combine con el trato humano. Un lugar donde las familias de Ceutí y toda la región de Murcia se sientan en casa.
              </p>
              <p className="mb-6 leading-relaxed" style={{ color: 'var(--gray)' }}>
                Me especialicé en optometría pediátrica porque creo que detectar y tratar los problemas visuales a tiempo puede cambiar el futuro de un niño. Es la parte de mi trabajo que más me llena.
              </p>
              <Link href="/cita" className="btn-teal">Pedir cita con Almudena <ArrowRight size={16} /></Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl overflow-hidden aspect-square col-span-2" style={{ height: '280px' }}>
                <Image src="/images/shop/IMG_7384.jpg" alt="Almudena Guillén - Optometrista en Aloho" width={800} height={280} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <Image src="/images/shop/IMG_7385.jpg" alt="Interior óptica Aloho Ceutí" width={400} height={400} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <Image src="/images/shop/IMG_7392.jpg" alt="Gafas en Aloho" width={400} height={400} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* El nombre */}
      <section className="section" style={{ background: 'var(--gray-light)' }}>
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 animate-float">
            <Image src="/images/graphics/OJO INF-FUCSIA.png" alt="" width={80} height={80} style={{ objectFit: 'contain' }} />
          </div>
          <h2 className="section-title">¿Por qué Aloho?</h2>
          <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--gray)' }}>
            El nombre <strong style={{ color: 'var(--teal)' }}>Aloho</strong> nace de la palabra hawaiana <em>Aloha</em>, que significa tanto &ldquo;hola&rdquo; como &ldquo;adiós&rdquo; y representa una filosofía de vida basada en el amor y el respeto. Nos identificamos con esos valores desde el primer día.
          </p>
          <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--gray)' }}>
            Además, en <strong style={{ color: 'var(--pink)' }}>Aloho</strong> vive la palabra <strong>OJO</strong> — nuestra razón de ser. Y como el hechizo <em>Alohomora</em> de Harry Potter, nosotros abrimos puertas: las de una vida con mejor visión y calidad de vida.
          </p>
          <blockquote className="text-xl font-magical italic" style={{ color: 'var(--teal)' }}>
            &ldquo;Lo esencial es invisible a los ojos&rdquo;
          </blockquote>
          <p className="text-sm mt-2" style={{ color: 'var(--gray)' }}>— Antoine de Saint-Exupéry, El Principito</p>
        </div>
      </section>

      {/* Valores */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="section-title">Nuestros valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                     style={{ background: 'linear-gradient(135deg, var(--teal), var(--teal-light))' }}>
                  <Icon size={24} color="white" />
                </div>
                <h3 className="font-bold mb-2" style={{ color: 'var(--dark)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--gray)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Arquetipos de marca */}
      <section className="section" style={{ background: 'var(--dark)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="section-title" style={{ color: 'white' }}>Nuestra personalidad</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Tres arquetipos que definen quiénes somos y cómo te tratamos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {archetypes.map(({ title, color, desc }) => (
              <div key={title} className="rounded-2xl p-6 text-center" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 font-magical text-2xl"
                     style={{ background: color, color: 'var(--dark)' }}>A</div>
                <h3 className="font-bold mb-2 text-white">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería */}
      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="section-title">Nuestra óptica</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {['IMG_7377','IMG_7379','IMG_7380','IMG_7382','IMG_7406','IMG_7410'].map(img => (
              <div key={img} className="rounded-xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image src={`/images/shop/${img}.jpg`} alt={`Aloho óptica Ceutí`} width={600} height={450} style={{ objectFit: 'cover', width: '100%', height: '100%', transition: 'transform 0.4s' }}
                       className="hover:scale-105 transition-transform" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-brand py-16 px-4 text-center">
        <h2 className="font-magical text-white text-3xl mb-3">¿Quieres conocernos en persona?</h2>
        <p className="text-white/80 mb-6">Estamos en Calle Huete, 71 · Ceutí, Murcia. Ven a visitarnos.</p>
        <Link href="/cita" className="btn-outline-white btn-lg">Reservar cita</Link>
      </section>
    </>
  );
}
