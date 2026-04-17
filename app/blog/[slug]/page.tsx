import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/utils';
import { ArrowLeft, Calendar, User, Phone } from 'lucide-react';

interface Props { params: Promise<{ slug: string }> }

const seedContent: Record<string, { title: string; excerpt: string; content: string; image: string; tags: string; author: string }> = {
  'control-miopia-ninos': {
    title: '¿Por qué es tan importante el control de miopía en niños?',
    excerpt: 'La miopía infantil está en aumento. Descubre cómo podemos frenar su avance.',
    image: '/images/shop/IMG_7384.jpg',
    author: 'Almudena Guillén',
    tags: '["miopía","niños","salud visual"]',
    content: `
## La epidemia de miopía infantil

La miopía se ha convertido en uno de los problemas de salud visual más importantes del siglo XXI. Se estima que para 2050, el 50% de la población mundial será miope. En España, la tendencia es similar: cada año más niños desarrollan miopía a edades más tempranas.

## ¿Qué es la miopía y por qué avanza?

La miopía es un defecto refractivo que hace que los objetos lejanos se vean borrosos. En los niños, el ojo sigue creciendo hasta los 18-20 años, lo que significa que sin tratamiento, la miopía puede aumentar significativamente.

Los factores que más influyen son:
- **Genéticos**: si los padres son miopes, el riesgo aumenta
- **Tiempo en interiores**: pasar poco tiempo al aire libre
- **Trabajo en cerca**: exceso de pantallas y lectura
- **Inicio temprano**: cuanto antes empieza, más tiempo tiene para avanzar

## ¿Cómo frenamos la miopía en Aloho?

En nuestra clínica en Ceutí (Murcia), ofrecemos las técnicas más avanzadas para el control de miopía:

### Ortoqueratología (Orto-K)
Lentes de contacto rígidas que se usan solo por la noche. Mientras el niño duerme, remodelan suavemente la córnea para que durante el día vea bien sin gafas. Además, frenan el avance de la miopía hasta un 50%.

### Lentes MiSight® y Stellest®
Lentes de contacto y gafas especialmente diseñadas para controlar la progresión miópica. Son cómodas, seguras y aprobadas para niños desde los 6 años.

### Atropina en dosis bajas
Gotas oftálmicas al 0.01% que, usadas cada noche, reducen la progresión de la miopía sin efectos secundarios significativos.

## ¿A qué edad hacer la primera revisión?

**Recomendamos la primera revisión visual antes de los 6 meses.** Si hay historial familiar de miopía, antes incluso. No esperes a que tu hijo tenga síntomas: muchos niños se adaptan tan bien a su visión defectuosa que no se quejan.

## ¿Tienes dudas?

En Aloho te atendemos sin compromiso. Llámanos al **+34 868 946 046** o pide tu cita online. La primera revisión es gratuita.
    `,
  },
  'gafas-sol-proteccion-uv': {
    title: 'Gafas de sol: mucho más que moda, protección UV esencial',
    excerpt: 'No todas las gafas de sol protegen igual.',
    image: '/images/shop/IMG_7377.jpg',
    author: 'Almudena Guillén',
    tags: '["gafas de sol","UV","salud"]',
    content: `
## ¿Por qué son importantes las gafas de sol?

Las radiaciones ultravioleta (UV) del sol son invisibles pero peligrosas para nuestros ojos. La exposición acumulada a lo largo de los años aumenta el riesgo de cataratas, degeneración macular y otros problemas oculares graves.

## No todas las gafas protegen igual

Un cristal oscuro no garantiza protección UV. Lo que importa es el **filtro UV400**, que bloquea el 100% de los rayos UVA y UVB. Sin este filtro, las gafas oscuras pueden ser peor que no llevar nada: la pupila se dilata por la oscuridad, dejando entrar más radiación UV.

## Cómo elegir tus gafas de sol

1. **Busca el marcaje CE y UV400** en la montura
2. **Protección lateral**: los ojos también reciben UV por los lados
3. **Categoría del filtro**: del 0 (casi transparente) al 4 (para alta montaña)
4. **En niños, especialmente importantes**: sus ojos son más vulnerables

## En Aloho te ayudamos a elegir

En nuestra tienda en Ceutí (Murcia) tenemos una amplia selección de gafas de sol con protección certificada. Te asesoramos según tu actividad y estilo de vida.
    `,
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let title = seedContent[slug]?.title ?? 'Artículo del blog';
  let description = seedContent[slug]?.excerpt ?? '';
  try {
    const post = await prisma.blogPost.findUnique({ where: { slug } });
    if (post) { title = post.metaTitle ?? post.title; description = post.metaDesc ?? post.excerpt ?? ''; }
  } catch {}
  return { title: `${title} | Blog Aloho`, description };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  let post: { title: string; content: string; image: string; author: string; tags: string; createdAt: Date } | null = null;

  try {
    const db = await prisma.blogPost.findUnique({ where: { slug } });
    if (db) post = { title: db.title, content: db.content, image: db.image ?? '', author: db.authorName, tags: db.tags, createdAt: db.createdAt };
  } catch {}

  if (!post && seedContent[slug]) {
    const s = seedContent[slug];
    post = { title: s.title, content: s.content, image: s.image, author: s.author, tags: s.tags, createdAt: new Date('2024-10-01') };
  }

  if (!post) notFound();

  const tags: string[] = (() => { try { return JSON.parse(post.tags); } catch { return []; } })();

  const contentHtml = post.content
    .replace(/## (.+)/g, '<h2 style="font-family:MagicalTime,serif;font-size:1.5rem;color:#1a1a2e;margin:2rem 0 1rem">$1</h2>')
    .replace(/### (.+)/g, '<h3 style="font-weight:700;color:#1a1a2e;margin:1.5rem 0 0.75rem">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p style="margin-bottom:1rem;color:#6b7280;line-height:1.8">')
    .replace(/^/, '<p style="margin-bottom:1rem;color:#6b7280;line-height:1.8">')
    .replace(/$/, '</p>')
    .replace(/- (.+)/g, '<li style="margin-bottom:0.25rem">$1</li>');

  return (
    <>
      {/* Header */}
      <div className="gradient-hero py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm mb-6">
            <ArrowLeft size={16} /> Blog
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map(t => <span key={t} className="badge badge-teal">{t}</span>)}
          </div>
          <h1 className="font-magical text-white" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)', lineHeight: 1.2 }}>{post.title}</h1>
          <div className="flex items-center gap-4 mt-4 text-white/60 text-sm">
            <span className="flex items-center gap-1"><User size={13} /> {post.author}</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> {formatDate(post.createdAt)}</span>
          </div>
        </div>
      </div>

      <article className="section">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-4 gap-10">
            <div className="lg:col-span-3">
              {post.image && (
                <div className="rounded-2xl overflow-hidden mb-8" style={{ aspectRatio: '16/9' }}>
                  <Image src={post.image} alt={post.title} width={800} height={450} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                </div>
              )}
              <div dangerouslySetInnerHTML={{ __html: contentHtml }} className="prose max-w-none" />
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="card p-5 sticky top-24">
                <h3 className="font-bold mb-3" style={{ color: 'var(--dark)' }}>¿Tienes dudas?</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--gray)' }}>Consúltanos sin compromiso. Somos tus especialistas en Ceutí, Murcia.</p>
                <Link href="/cita" className="btn-primary w-full justify-center mb-2 text-sm">Pedir cita</Link>
                <a href="tel:+34868946046" className="btn-outline w-full justify-center text-sm">
                  <Phone size={14} /> Llamar
                </a>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Schema Article */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        image: post.image ? `https://aloho.es${post.image}` : undefined,
        author: { '@type': 'Person', name: post.author },
        publisher: { '@type': 'Organization', name: 'Aloho Visión y Audio', logo: { '@type': 'ImageObject', url: 'https://aloho.es/images/logos/LOGO%20ALOHO.png' } },
        datePublished: post.createdAt.toISOString(),
        description: tags.join(', '),
      })}} />
    </>
  );
}
