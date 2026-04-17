import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { formatDate, truncate } from '@/lib/utils';
import { BookOpen, ArrowRight, Tag } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog | Salud visual – Aloho Ceutí, Murcia',
  description: 'Artículos sobre salud visual, optometría pediátrica, control de miopía y gafas. El blog de Aloho, tu óptica en Ceutí, Murcia.',
};

const seedPosts = [
  { id: '1', slug: 'control-miopia-ninos', title: '¿Por qué es tan importante el control de miopía en niños?', excerpt: 'La miopía infantil está en aumento. Descubre cómo podemos frenar su avance con las técnicas más modernas y por qué actuar a tiempo es clave.', image: '/images/shop/IMG_7384.jpg', published: true, authorName: 'Almudena Guillén', tags: ['["miopía","niños","salud visual"]'], createdAt: new Date('2024-09-15'), updatedAt: new Date('2024-09-15'), content: '', metaTitle: null, metaDesc: null },
  { id: '2', slug: 'gafas-sol-proteccion-uv', title: 'Gafas de sol: mucho más que moda, protección UV esencial', excerpt: 'No todas las gafas de sol protegen igual. Te explicamos qué debes buscar y por qué proteger tus ojos del sol es fundamental para tu salud ocular.', image: '/images/shop/IMG_7377.jpg', published: true, authorName: 'Almudena Guillén', tags: ['["gafas de sol","UV","salud"]'], createdAt: new Date('2024-10-02'), updatedAt: new Date('2024-10-02'), content: '', metaTitle: null, metaDesc: null },
  { id: '3', slug: 'primera-revision-visual-bebe', title: 'Primera revisión visual del bebé: ¿cuándo y por qué?', excerpt: 'Muchos padres no saben que sus hijos deben tener una revisión visual antes de los 6 meses. Te explicamos todo lo que necesitas saber.', image: '/images/shop/IMG_7382.jpg', published: true, authorName: 'Almudena Guillén', tags: ['["bebé","revisión","pediatría"]'], createdAt: new Date('2024-10-20'), updatedAt: new Date('2024-10-20'), content: '', metaTitle: null, metaDesc: null },
  { id: '4', slug: 'vision-aprendizaje-escolar', title: 'Problemas de visión que afectan al rendimiento escolar', excerpt: '¿Tu hijo tiene dificultades para leer o concentrarse? Puede haber una causa visual detrás. Descubre cómo la visión impacta el aprendizaje.', image: '/images/shop/IMG_7380.jpg', published: true, authorName: 'Almudena Guillén', tags: ['["aprendizaje","escolar","visión"]'], createdAt: new Date('2024-11-05'), updatedAt: new Date('2024-11-05'), content: '', metaTitle: null, metaDesc: null },
  { id: '5', slug: 'ergonomia-visual-pantallas', title: 'Cómo proteger tu vista si trabajas frente a pantallas', excerpt: 'El síndrome visual informático afecta a millones de personas. Te damos las claves para reducir la fatiga ocular y cuidar tu visión en el trabajo.', image: '/images/shop/IMG_7392.jpg', published: true, authorName: 'Almudena Guillén', tags: ['["fatiga ocular","pantallas","salud visual"]'], createdAt: new Date('2024-11-18'), updatedAt: new Date('2024-11-18'), content: '', metaTitle: null, metaDesc: null },
  { id: '6', slug: 'lentes-contacto-guia-completa', title: 'Guía completa para elegir tus primeras lentes de contacto', excerpt: 'Empezar con las lentes de contacto puede parecer intimidante. Te guiamos paso a paso para que elijas la mejor opción para tus ojos.', image: '/images/shop/IMG_7406.jpg', published: true, authorName: 'Almudena Guillén', tags: ['["lentes de contacto","guía"]'], createdAt: new Date('2024-12-01'), updatedAt: new Date('2024-12-01'), content: '', metaTitle: null, metaDesc: null },
];

export default async function BlogPage() {
  let posts = seedPosts;
  try {
    const dbPosts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } });
    if (dbPosts.length > 0) posts = dbPosts.map(p => ({ ...p, tags: [p.tags] })) as typeof seedPosts;
  } catch { /* use seed */ }

  return (
    <>
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-magical text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Blog de salud visual</h1>
          <p className="text-white/75 text-lg">Consejos, novedades y todo lo que necesitas saber sobre tu salud visual.</p>
        </div>
      </section>

      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen size={64} className="mx-auto mb-4" style={{ color: 'var(--gray-light)' }} />
              <p style={{ color: 'var(--gray)' }}>Próximamente publicaremos artículos sobre salud visual.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(post => {
                const parsedTags: string[] = (() => { try { return JSON.parse(Array.isArray(post.tags) ? post.tags[0] : post.tags); } catch { return []; } })();
                return (
                  <Link key={post.id} href={`/blog/${post.slug}`} className="card group block">
                    {post.image && (
                      <div className="overflow-hidden" style={{ aspectRatio: '16/9' }}>
                        <Image src={post.image} alt={post.title} width={600} height={338} style={{ objectFit: 'cover', width: '100%', height: '100%', transition: 'transform 0.4s' }}
                               className="group-hover:scale-105 transition-transform" />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {parsedTags.slice(0, 2).map(t => (
                          <span key={t} className="badge badge-teal">{t}</span>
                        ))}
                      </div>
                      <h2 className="font-bold mb-2 leading-snug group-hover:text-teal-600 transition-colors" style={{ color: 'var(--dark)' }}>
                        {post.title}
                      </h2>
                      <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--gray)' }}>
                        {truncate(post.excerpt ?? '', 120)}
                      </p>
                      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--gray)' }}>
                        <span>{post.authorName}</span>
                        <span>{formatDate(post.createdAt)}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Schema Blog */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Blog de Aloho Visión y Audio',
        description: 'Artículos sobre salud visual por Almudena Guillén, optometrista en Ceutí, Murcia.',
        url: 'https://aloho.es/blog',
        publisher: { '@type': 'Organization', name: 'Aloho Visión y Audio' },
      })}} />
    </>
  );
}
