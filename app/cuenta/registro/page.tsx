'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Lock, Mail, User, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useState } from 'react';

const schema = z.object({
  name:     z.string().min(2, 'Nombre requerido'),
  email:    z.string().email('Email inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres').regex(/(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/, 'Debe contener mayúscula, número y signo de puntuación'),
  confirm:  z.string(),
  privacy:  z.boolean().refine(v => v, 'Acepta la política de privacidad'),
}).refine(d => d.password === d.confirm, { message: 'Las contraseñas no coinciden', path: ['confirm'] });
type Form = z.infer<typeof schema>;

export default function RegistroPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: Form) => {
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, password: data.password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Error al registrarse');
      toast.success('Cuenta creada. ¡Inicia sesión!');
      router.push('/cuenta/login');
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : 'Error al registrarse');
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-12" style={{ background: 'var(--gray-light)' }}>
      <div className="card p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Image src="/images/logos/LOGO ALOHO.png" alt="Aloho" width={120} height={40} className="mx-auto mb-4" style={{ objectFit: 'contain', height: '40px', width: 'auto' }} />
          <h1 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>Crear cuenta</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--gray)' }}>Únete a la familia Aloho</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nombre *</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--gray)' }} />
              <input {...register('name')} className={`input ${errors.name ? 'input-error' : ''}`} style={{ paddingLeft: '2.25rem' }} placeholder="Tu nombre" />
            </div>
            {errors.name && <p className="error-msg">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--gray)' }} />
              <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} style={{ paddingLeft: '2.25rem' }} placeholder="tu@email.com" />
            </div>
            {errors.email && <p className="error-msg">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Contraseña *</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--gray)' }} />
              <input {...register('password')} type={show ? 'text' : 'password'} className={`input ${errors.password ? 'input-error' : ''}`} style={{ paddingLeft: '2.25rem', paddingRight: '2.25rem' }} placeholder="Mín. 8 car., mayúscula, número y signo" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--gray)' }}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="error-msg">{errors.password.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Repetir contraseña *</label>
            <input {...register('confirm')} type="password" className={`input ${errors.confirm ? 'input-error' : ''}`} placeholder="Repite la contraseña" />
            {errors.confirm && <p className="error-msg">{errors.confirm.message}</p>}
          </div>
          <div className="flex items-start gap-2">
            <input {...register('privacy')} type="checkbox" id="privacy" className="mt-1" />
            <label htmlFor="privacy" className="text-sm" style={{ color: 'var(--gray)' }}>
              Acepto la <a href="/politica-privacidad" style={{ color: 'var(--teal)' }}>política de privacidad</a>
            </label>
          </div>
          {errors.privacy && <p className="error-msg">{errors.privacy.message}</p>}
          <button type="submit" disabled={isSubmitting} className="btn-teal w-full justify-center">
            {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>
        <p className="text-center text-sm mt-6" style={{ color: 'var(--gray)' }}>
          ¿Ya tienes cuenta?{' '}
          <Link href="/cuenta/login" className="font-bold hover:underline" style={{ color: 'var(--teal)' }}>Iniciar sesión</Link>
        </p>
      </div>
    </section>
  );
}
