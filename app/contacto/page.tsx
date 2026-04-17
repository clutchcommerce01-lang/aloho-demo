'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = z.object({
  name:    z.string().min(2, 'Nombre requerido'),
  email:   z.string().email('Email inválido'),
  phone:   z.string().optional(),
  subject: z.string().min(3, 'Asunto requerido'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
  privacy: z.boolean().refine(v => v, 'Debes aceptar la política de privacidad'),
});
type FormData = z.infer<typeof schema>;

export default function ContactoPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      reset();
    } catch {
      toast.error('Error al enviar. Prueba por WhatsApp o teléfono.');
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-magical text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Contacto</h1>
          <p className="text-white/75 text-lg">Estamos aquí para ayudarte. Escríbenos o llámanos.</p>
        </div>
      </section>

      <section className="section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>Encuéntranos</h2>
              {[
                { icon: MapPin, label: 'Dirección',  value: 'Calle Huete, 71\n30562 Ceutí, Murcia', href: 'https://maps.google.com/?q=Calle+Huete+71+Ceuti+Murcia' },
                { icon: Phone,  label: 'Teléfono',   value: '+34 868 946 046', href: 'tel:+34868946046' },
                { icon: Phone,  label: 'WhatsApp',   value: '+34 601 86 41 80', href: 'https://wa.me/34601864180' },
                { icon: Mail,   label: 'Email',      value: 'alohovisionyaudio@gmail.com', href: 'mailto:alohovisionyaudio@gmail.com' },
                { icon: Clock,  label: 'Horario',    value: 'Lun–Vie: 10:00–13:00\nLun–Vie: 17:00–20:00', href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'var(--teal)' }}>
                    <Icon size={18} color="white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--gray)' }}>{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener"
                         className="font-medium hover:underline" style={{ color: 'var(--dark)', whiteSpace: 'pre-line' }}>
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium" style={{ color: 'var(--dark)', whiteSpace: 'pre-line' }}>{value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Redes sociales */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--gray)' }}>Síguenos</p>
                <div className="flex gap-3">
                  <a href="https://instagram.com/aloho_visionaudio" target="_blank" rel="noopener"
                     className="w-9 h-9 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
                     style={{ background: 'var(--pink)', color: 'white' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                  <a href="https://facebook.com/alohovisionyaudio" target="_blank" rel="noopener"
                     className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                     style={{ background: '#1877f2', color: 'white' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href="https://tiktok.com/@aloho_visionaudio" target="_blank" rel="noopener"
                     className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                     style={{ background: 'var(--dark)', color: 'white' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z"/></svg>
                  </a>
                </div>
              </div>

              {/* Mapa embed */}
              <div className="rounded-xl overflow-hidden" style={{ height: '200px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.0!2d-1.2782!3d38.0769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDA0JzM2LjgiTiAxwrAxNicwMS41Ilc!5e0!3m2!1ses!2ses!4v1"
                  width="100%" height="200" style={{ border: 0 }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Aloho en Ceutí, Murcia"
                />
              </div>
            </div>

            {/* Formulario */}
            <div className="lg:col-span-3">
              {sent ? (
                <div className="card p-10 text-center">
                  <CheckCircle size={56} className="mx-auto mb-4" style={{ color: 'var(--teal)' }} />
                  <h3 className="font-magical text-2xl mb-2" style={{ color: 'var(--dark)' }}>¡Mensaje enviado!</h3>
                  <p style={{ color: 'var(--gray)' }}>Te responderemos lo antes posible. También puedes llamarnos o escribirnos por WhatsApp.</p>
                  <button onClick={() => setSent(false)} className="btn-teal mt-6">Enviar otro mensaje</button>
                </div>
              ) : (
                <div className="card p-8">
                  <h2 className="font-magical text-2xl mb-6" style={{ color: 'var(--dark)' }}>Escríbenos</h2>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--dark)' }}>Nombre *</label>
                        <input {...register('name')} className={`input ${errors.name ? 'input-error' : ''}`} placeholder="Tu nombre" />
                        {errors.name && <p className="error-msg">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--dark)' }}>Email *</label>
                        <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="tu@email.com" />
                        {errors.email && <p className="error-msg">{errors.email.message}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--dark)' }}>Teléfono</label>
                        <input {...register('phone')} type="tel" className="input" placeholder="+34 000 000 000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--dark)' }}>Asunto *</label>
                        <input {...register('subject')} className={`input ${errors.subject ? 'input-error' : ''}`} placeholder="¿En qué podemos ayudarte?" />
                        {errors.subject && <p className="error-msg">{errors.subject.message}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1" style={{ color: 'var(--dark)' }}>Mensaje *</label>
                      <textarea {...register('message')} rows={5} className={`input ${errors.message ? 'input-error' : ''}`} placeholder="Cuéntanos cómo podemos ayudarte..." />
                      {errors.message && <p className="error-msg">{errors.message.message}</p>}
                    </div>
                    <div className="flex items-start gap-2">
                      <input {...register('privacy')} type="checkbox" id="privacy" className="mt-1" />
                      <label htmlFor="privacy" className="text-sm" style={{ color: 'var(--gray)' }}>
                        He leído y acepto la{' '}
                        <a href="/politica-privacidad" style={{ color: 'var(--teal)' }}>política de privacidad</a>.
                      </label>
                    </div>
                    {errors.privacy && <p className="error-msg">{errors.privacy.message}</p>}
                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
                      {isSubmitting ? 'Enviando...' : <><Send size={16} /> Enviar mensaje</>}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
