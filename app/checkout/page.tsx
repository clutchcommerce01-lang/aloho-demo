'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/lib/utils';
import { Shield, Lock, CheckCircle, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';

const addressSchema = z.object({
  name:     z.string().min(2, 'Nombre requerido'),
  email:    z.string().email('Email inválido'),
  phone:    z.string().min(9, 'Teléfono requerido'),
  street:   z.string().min(5, 'Dirección requerida'),
  city:     z.string().min(2, 'Ciudad requerida'),
  province: z.string().min(2, 'Provincia requerida'),
  zip:      z.string().regex(/^\d{5}$/, 'CP de 5 dígitos'),
  notes:    z.string().optional(),
  privacy:  z.boolean().refine(v => v, 'Acepta la política de privacidad'),
});
type AddressForm = z.infer<typeof addressSchema>;

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [step, setStep]       = useState<'address' | 'payment' | 'done'>('address');
  const [address, setAddress] = useState<AddressForm | null>(null);
  const [payMethod, setPayMethod] = useState<'stripe' | 'paypal'>('stripe');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
  });

  const subtotal   = total();
  const shipping   = subtotal >= 60 ? 0 : 4.99;
  const totalFinal = subtotal + shipping;

  if (items.length === 0 && step !== 'done') {
    return (
      <section className="section text-center">
        <h1 className="font-magical text-2xl mb-4" style={{ color: 'var(--dark)' }}>Tu carrito está vacío</h1>
        <Link href="/tienda" className="btn-primary">Ir a la tienda</Link>
      </section>
    );
  }

  const onAddress = (data: AddressForm) => {
    setAddress(data);
    setStep('payment');
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, address, payMethod, total: totalFinal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (payMethod === 'stripe' && data.url) {
        window.location.href = data.url;
      } else if (payMethod === 'paypal' && data.approvalUrl) {
        window.location.href = data.approvalUrl;
      } else {
        clearCart();
        setStep('done');
      }
    } catch (e) {
      toast.error('Error al procesar el pago. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'done') {
    return (
      <section className="section">
        <div className="max-w-xl mx-auto px-4 text-center">
          <CheckCircle size={72} className="mx-auto mb-6" style={{ color: 'var(--teal)' }} />
          <h1 className="font-magical text-3xl mb-3" style={{ color: 'var(--dark)' }}>¡Pedido confirmado!</h1>
          <p className="mb-2" style={{ color: 'var(--gray)' }}>Hemos recibido tu pedido. Te enviaremos un email de confirmación en breve.</p>
          <p className="mb-6 text-sm" style={{ color: 'var(--gray)' }}>¿Preguntas? Llámanos al <a href="tel:+34868946046" style={{ color: 'var(--teal)' }}>+34 868 946 046</a></p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/cuenta/pedidos" className="btn-teal">Ver mis pedidos</Link>
            <Link href="/tienda" className="btn-outline">Seguir comprando</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-2 mb-8">
          <Lock size={16} style={{ color: 'var(--teal)' }} />
          <h1 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>Checkout seguro</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Forms */}
          <div className="lg:col-span-2">
            {/* Steps */}
            <div className="flex gap-4 mb-8">
              {[['address', '1', 'Dirección'], ['payment', '2', 'Pago']].map(([s, n, label]) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === s || (step as string) === 'done' ? 'text-white' : ''}`}
                       style={{ background: step === s ? 'var(--teal)' : step === 'payment' && s === 'address' ? 'var(--lime)' : '#e5e7eb' }}>
                    {n}
                  </div>
                  <span className="text-sm font-medium" style={{ color: step === s ? 'var(--dark)' : 'var(--gray)' }}>{label}</span>
                </div>
              ))}
            </div>

            {step === 'address' && (
              <form onSubmit={handleSubmit(onAddress)} className="card p-6 space-y-4">
                <h2 className="font-bold text-lg mb-2" style={{ color: 'var(--dark)' }}>Dirección de envío</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Nombre completo *</label>
                    <input {...register('name')} className={`input ${errors.name ? 'input-error' : ''}`} />
                    {errors.name && <p className="error-msg">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} />
                    {errors.email && <p className="error-msg">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Teléfono *</label>
                    <input {...register('phone')} type="tel" className={`input ${errors.phone ? 'input-error' : ''}`} />
                    {errors.phone && <p className="error-msg">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Dirección *</label>
                    <input {...register('street')} className={`input ${errors.street ? 'input-error' : ''}`} placeholder="Calle, número, piso..." />
                    {errors.street && <p className="error-msg">{errors.street.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Ciudad *</label>
                    <input {...register('city')} className={`input ${errors.city ? 'input-error' : ''}`} />
                    {errors.city && <p className="error-msg">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Provincia *</label>
                    <input {...register('province')} className={`input ${errors.province ? 'input-error' : ''}`} />
                    {errors.province && <p className="error-msg">{errors.province.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Código postal *</label>
                    <input {...register('zip')} className={`input ${errors.zip ? 'input-error' : ''}`} maxLength={5} />
                    {errors.zip && <p className="error-msg">{errors.zip.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Notas del pedido</label>
                  <textarea {...register('notes')} rows={2} className="input" placeholder="Instrucciones especiales..." />
                </div>
                <div className="flex items-start gap-2">
                  <input {...register('privacy')} type="checkbox" id="privacy" className="mt-1" />
                  <label htmlFor="privacy" className="text-sm" style={{ color: 'var(--gray)' }}>
                    Acepto la <a href="/politica-privacidad" style={{ color: 'var(--teal)' }}>política de privacidad</a> y los{' '}
                    <a href="/terminos-condiciones" style={{ color: 'var(--teal)' }}>términos y condiciones</a>.
                  </label>
                </div>
                {errors.privacy && <p className="error-msg">{errors.privacy.message}</p>}
                <button type="submit" className="btn-teal w-full justify-center">Continuar al pago →</button>
              </form>
            )}

            {step === 'payment' && (
              <div className="card p-6 space-y-6">
                <h2 className="font-bold text-lg" style={{ color: 'var(--dark)' }}>Método de pago</h2>
                <div className="space-y-3">
                  {[
                    { id: 'stripe' as const, label: 'Tarjeta de crédito / débito', sub: 'Powered by Stripe – 100% seguro', color: '#635bff' },
                    { id: 'paypal' as const, label: 'PayPal', sub: 'Paga con tu cuenta PayPal', color: '#003087' },
                  ].map(({ id, label, sub, color }) => (
                    <label key={id}
                      className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer border-2 transition-all ${payMethod === id ? 'border-teal-400' : 'border-gray-200 hover:border-gray-300'}`}
                      style={payMethod === id ? { borderColor: 'var(--teal)', background: 'rgba(59,174,169,0.04)' } : {}}>
                      <input type="radio" name="pay" value={id} checked={payMethod === id} onChange={() => setPayMethod(id)} className="accent-teal-500" />
                      <div className="flex-1">
                        <p className="font-medium text-sm" style={{ color: 'var(--dark)' }}>{label}</p>
                        <p className="text-xs" style={{ color: 'var(--gray)' }}>{sub}</p>
                      </div>
                      <CreditCard size={20} style={{ color }} />
                    </label>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs p-3 rounded-lg" style={{ background: 'var(--gray-light)', color: 'var(--gray)' }}>
                  <Shield size={14} style={{ color: 'var(--teal)' }} />
                  Tus datos de pago están protegidos con cifrado SSL de 256 bits.
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep('address')} className="btn-outline flex-1">← Volver</button>
                  <button onClick={handlePayment} disabled={loading} className="btn-primary flex-1 justify-center">
                    {loading ? 'Procesando...' : `Pagar ${formatPrice(totalFinal)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Resumen */}
          <div>
            <div className="card p-5 sticky top-24">
              <h2 className="font-bold mb-4" style={{ color: 'var(--dark)' }}>Resumen</h2>
              <div className="space-y-2 text-sm mb-4 max-h-48 overflow-y-auto">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between gap-2">
                    <span className="truncate text-xs" style={{ color: 'var(--gray)' }}>{product.name} ×{quantity}</span>
                    <span className="flex-shrink-0 text-xs font-medium" style={{ color: 'var(--dark)' }}>{formatPrice(product.price * quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 space-y-1 text-sm">
                <div className="flex justify-between"><span style={{ color: 'var(--gray)' }}>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span style={{ color: 'var(--gray)' }}>Envío</span><span style={{ color: shipping === 0 ? 'var(--teal)' : undefined }}>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span></div>
                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                  <span>Total</span><span style={{ color: 'var(--pink)' }}>{formatPrice(totalFinal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
