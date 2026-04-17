'use client';
export const dynamic = 'force-dynamic';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';

const schema = z.object({
  name:  z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
});
type Form = z.infer<typeof schema>;

export default function PerfilPage() {
  const { data: session, status } = useSession();
  const [saved, setSaved] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (session?.user) {
      reset({ name: session.user.name ?? '', email: session.user.email ?? '', phone: '' });
    }
  }, [session, reset]);

  if (status === 'loading') return <div className="section text-center">Cargando...</div>;
  if (status === 'unauthenticated') { redirect('/cuenta/login'); }

  const onSubmit = async (data: Form) => {
    try {
      const res = await fetch('/api/cuenta/perfil', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      toast.success('Datos actualizados');
      setSaved(true);
    } catch {
      toast.error('Error al guardar');
    }
  };

  return (
    <section className="section">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/cuenta" className="text-sm hover:underline" style={{ color: 'var(--gray)' }}>← Mi cuenta</Link>
          <span style={{ color: 'var(--gray)' }}>/</span>
          <h1 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>Mis datos</h1>
        </div>
        <div className="card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nombre completo</label>
              <input {...register('name')} className={`input ${errors.name ? 'input-error' : ''}`} />
              {errors.name && <p className="error-msg">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} />
              {errors.email && <p className="error-msg">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Teléfono</label>
              <input {...register('phone')} type="tel" className="input" placeholder="+34 000 000 000" />
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-teal">
              <Save size={16} /> {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
