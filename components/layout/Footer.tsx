import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--dark)' }} className="text-white">
      {/* CTA Banner */}
      <div className="gradient-brand py-12 px-4 text-center">
        <p className="font-magical text-3xl md:text-4xl mb-3">¿Cuidas tu visión?</p>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">
          En Aloho te acompañamos con la mejor atención personalizada.
          Tu salud visual es nuestra prioridad.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/cita" className="btn-outline-white">Reservar cita</Link>
          <Link href="/tienda" className="btn-outline-white">Ver tienda</Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Image
              src="/images/logos/LOGO ALOHO-INF-crop.png"
              alt="Aloho"
              width={180}
              height={60}
              style={{ objectFit: 'contain', height: '55px', width: 'auto', filter: 'brightness(0) invert(1)' }}
            />
            <p className="mt-4 text-sm text-white/60 leading-relaxed">
              Centro especializado en salud visual en Ceutí, Murcia.
              Tu visión es nuestra pasión.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://instagram.com/aloho_visionaudio" target="_blank" rel="noopener"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://facebook.com/alohovisionyaudio" target="_blank" rel="noopener"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.1)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://tiktok.com/@aloho_visionaudio" target="_blank" rel="noopener"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.1)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z"/></svg>
              </a>
            </div>
          </div>

          {/* Clínica */}
          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: 'var(--teal-light)' }}>
              Clínica
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              {[
                ['/', 'Inicio'],
                ['/servicios', 'Nuestros servicios'],
                ['/acerca-de', 'Acerca de nosotros'],
                ['/blog', 'Blog de salud visual'],
                ['/contacto', 'Contacto'],
                ['/cita', 'Reservar cita'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tienda */}
          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: 'var(--teal-light)' }}>
              Tienda
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              {[
                ['/tienda', 'Toda la tienda'],
                ['/tienda/gafas-graduadas', 'Gafas graduadas'],
                ['/tienda/gafas-de-sol', 'Gafas de sol'],
                ['/carrito', 'Mi carrito'],
                ['/cuenta', 'Mi cuenta'],
                ['/cuenta/pedidos', 'Mis pedidos'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: 'var(--teal-light)' }}>
              Contacto
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--teal-light)' }} />
                <span>Calle Huete, 71<br />30562 Ceutí, Murcia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} style={{ color: 'var(--teal-light)' }} />
                <a href="tel:+34868946046" className="hover:text-white transition-colors">+34 868 946 046</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} style={{ color: '#25D366' }} />
                <a href="https://wa.me/34601864180" target="_blank" rel="noopener"
                   className="hover:text-white transition-colors">+34 601 86 41 80 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} style={{ color: 'var(--teal-light)' }} />
                <a href="mailto:alohovisionyaudio@gmail.com" className="hover:text-white transition-colors">
                  alohovisionyaudio@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={15} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--teal-light)' }} />
                <span>Lun–Vie: 10:00–13:00<br />17:00–20:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Aloho Visión y Audio · Ceutí, Murcia. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/aviso-legal" className="hover:text-white/70 transition-colors">Aviso legal</Link>
            <Link href="/politica-privacidad" className="hover:text-white/70 transition-colors">Privacidad</Link>
            <Link href="/politica-cookies" className="hover:text-white/70 transition-colors">Cookies</Link>
            <Link href="/terminos-condiciones" className="hover:text-white/70 transition-colors">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
