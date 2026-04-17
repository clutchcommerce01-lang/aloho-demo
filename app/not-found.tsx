import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Home, ShoppingBag, Phone, Search } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Página no encontrada | Aloho',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-xl">
        {/* Animated eye graphic */}
        <div className="relative w-40 h-40 mx-auto mb-8">
          <Image src="/images/graphics/OJO INF-FUCSIA.png" alt="" fill style={{ objectFit: 'contain' }} className="animate-float" />
          <span className="absolute inset-0 flex items-center justify-center font-magical" style={{ fontSize: '3rem', color: 'var(--pink)' }}>404</span>
        </div>

        <h1 className="font-magical text-3xl md:text-4xl mb-3" style={{ color: 'var(--dark)' }}>
          ¡Vaya, esta página se ha perdido!
        </h1>
        <p className="text-lg mb-2" style={{ color: 'var(--gray)' }}>
          Parece que la dirección que buscas no existe o ha cambiado.
        </p>
        <p className="text-sm mb-8" style={{ color: 'var(--gray)' }}>
          Quizás necesitas unas gafas nuevas 😄 — o simplemente el enlace está roto.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6 max-w-xs mx-auto">
          <Link href="/" className="btn-teal justify-center">
            <Home size={16} /> Inicio
          </Link>
          <Link href="/tienda" className="btn-primary justify-center">
            <ShoppingBag size={16} /> Tienda
          </Link>
          <Link href="/servicios" className="btn-outline justify-center col-span-2">
            <Search size={16} /> Ver servicios
          </Link>
        </div>

        <a href="tel:+34868946046" className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--gray)' }}>
          <Phone size={14} /> ¿Necesitas ayuda? +34 868 946 046
        </a>
      </div>
    </section>
  );
}
