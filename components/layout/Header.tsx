'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useCart } from '@/store/cart';
import { ShoppingBag, Menu, X, User, Phone } from 'lucide-react';

const navCorporate = [
  { href: '/servicios',  label: 'Servicios' },
  { href: '/acerca-de', label: 'Acerca de' },
  { href: '/blog',       label: 'Blog' },
  { href: '/contacto',   label: 'Contacto' },
];

const navTienda = [
  { href: '/tienda',                    label: 'Tienda' },
  { href: '/tienda/gafas-graduadas',    label: 'Graduadas' },
  { href: '/tienda/gafas-de-sol',       label: 'Sol' },
];

export default function Header() {
  const pathname  = usePathname();
  const { count } = useCart();
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted,  setMounted]  = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      {/* Top bar */}
      <div style={{ background: 'var(--teal)', color: 'white', fontSize: '0.8rem' }}
           className="hidden md:flex items-center justify-between px-8 py-1.5">
        <span>Lunes–Viernes · 10:00–13:00 / 17:00–20:00 · Calle Huete, 71, Ceutí (Murcia)</span>
        <div className="flex items-center gap-4">
          <a href="tel:+34868946046" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
            <Phone size={13} /> +34 868 946 046
          </a>
          <a href="https://wa.me/34601864180" target="_blank" rel="noopener" className="hover:opacity-80 transition-opacity">
            WhatsApp: +34 601 86 41 80
          </a>
        </div>
      </div>

      {/* Main header */}
      <header
        style={{
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'white',
          boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : '0 1px 0 #f0f0f0',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
        className="sticky top-0 z-40 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/logos/LOGO ALOHO-INF-crop.png"
                alt="Aloho – Visión y Audio"
                width={200}
                height={64}
                priority
                style={{ objectFit: 'contain', height: '64px', width: 'auto' }}
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navCorporate.map(({ href, label }) => (
                <Link key={href} href={href}
                  className={`nav-link text-sm ${isActive(href) ? 'active' : ''}`}>
                  {label}
                </Link>
              ))}
              <div className="w-px h-4 bg-gray-200" />
              <div className="flex items-center gap-3">
                {navTienda.map(({ href, label }) => (
                  <Link key={href} href={href}
                    className={`nav-link text-sm ${isActive(href) ? 'active' : ''}`}>
                    {label}
                  </Link>
                ))}
              </div>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <Link href="/cita" className="btn-primary btn-sm hidden md:inline-flex">
                Pedir cita
              </Link>
              <Link href="/cuenta" aria-label="Mi cuenta"
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--dark)' }}>
                <User size={20} />
              </Link>
              <Link href="/carrito" aria-label="Carrito"
                className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--dark)' }}>
                <ShoppingBag size={20} />
                {mounted && count() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold"
                        style={{ background: 'var(--pink)' }}>
                    {count() > 9 ? '9+' : count()}
                  </span>
                )}
              </Link>
              {/* Mobile menu button */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Menú"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-30 pt-20"
          style={{ background: 'rgba(0,0,0,0.4)' }}
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute top-0 right-0 h-full w-72 bg-white shadow-2xl p-6 overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1 mb-6">
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--gray)' }}>
                Clínica
              </p>
              {navCorporate.map(({ href, label }) => (
                <Link key={href} href={href}
                  className="py-2.5 px-3 rounded-xl font-medium transition-colors hover:bg-gray-50"
                  style={{ color: isActive(href) ? 'var(--teal)' : 'var(--dark)' }}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-1 mb-6">
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--gray)' }}>
                Tienda
              </p>
              {navTienda.map(({ href, label }) => (
                <Link key={href} href={href}
                  className="py-2.5 px-3 rounded-xl font-medium transition-colors hover:bg-gray-50"
                  style={{ color: isActive(href) ? 'var(--teal)' : 'var(--dark)' }}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2">
              <Link href="/cita" className="btn-primary w-full text-center">Pedir cita</Link>
              <a href="tel:+34868946046"
                className="flex items-center gap-2 py-2 px-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                style={{ color: 'var(--dark)' }}>
                <Phone size={16} style={{ color: 'var(--teal)' }} /> +34 868 946 046
              </a>
              <a href="https://wa.me/34601864180" target="_blank" rel="noopener"
                className="flex items-center gap-2 py-2 px-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                style={{ color: 'var(--dark)' }}>
                <span style={{ color: '#25D366' }}>●</span> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
