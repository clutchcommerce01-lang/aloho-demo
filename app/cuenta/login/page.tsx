'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import Image from 'next/image';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});
type Form = z.infer<typeof schema>;

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [show, setShow] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: Form) => {
    const res = await signIn('credentials', { ...data, redirect: false });
    if (res?.error) {
      toast.error('Email o contraseña incorrectos');
    } else {
      router.push(params.get('callbackUrl') || '/cuenta');
      router.refresh();
    }
  };

  return (
    <div className="card p-8 w-full max-w-md">
      <div className="text-center mb-8">
        <Image src="/images/logos/LOGO ALOHO.png" alt="Aloho" width={120} height={40} className="mx-auto mb-4" style={{ objectFit: 'contain', height: '40px', width: 'auto' }} />
        <h1 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>Iniciar sesión</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--gray)' }}>Accede a tu cuenta de Aloho</p>
      </div>

      {params.get('error') && (
        <div className="mb-4 p-3 rounded-lg text-sm text-center" style={{ background: 'rgba(244,68,134,0.1)', color: 'var(--pink)' }}>
          Credenciales incorrectas. Inténtalo de nuevo.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--gray)' }} />
            <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} style={{ paddingLeft: '2.25rem' }} placeholder="tu@email.com" />
          </div>
          {errors.email && <p className="error-msg">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Contraseña</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--gray)' }} />
            <input {...register('password')} type={show ? 'text' : 'password'} className={`input ${errors.password ? 'input-error' : ''}`} style={{ paddingLeft: '2.25rem', paddingRight: '2.25rem' }} placeholder="••••••••" />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--gray)' }}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="error-msg">{errors.password.message}</p>}
        </div>
        <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
          {isSubmitting ? 'Entrando...' : 'Iniciar sesión'}
        </button>
      </form>

      <p className="text-center text-sm mt-6" style={{ color: 'var(--gray)' }}>
        ¿No tienes cuenta?{' '}
        <Link href="/cuenta/registro" className="font-bold hover:underline" style={{ color: 'var(--teal)' }}>Regístrate</Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-12" style={{ background: 'var(--gray-light)' }}>
      <Suspense>
        <LoginForm />
      </Suspense>
    </section>
  );
}
