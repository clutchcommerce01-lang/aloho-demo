'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, Clock, CheckCircle, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import { SERVICES } from '@/types';

const schema = z.object({
  name:    z.string().min(2, 'Nombre requerido'),
  email:   z.string().email('Email inválido'),
  phone:   z.string().min(9, 'Teléfono requerido'),
  service: z.string().min(1, 'Selecciona un servicio'),
  date:    z.string().min(1, 'Selecciona una fecha'),
  time:    z.string().min(1, 'Selecciona una hora'),
  notes:   z.string().optional(),
  privacy: z.boolean().refine(v => v, 'Debes aceptar la política de privacidad'),
});
type FormData = z.infer<typeof schema>;

const times = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'];

export default function CitaPage() {
  const [sent, setSent] = useState(false);
  const [step, setStep] = useState(1);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, trigger, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const selectedService = watch('service');
  const selectedDate    = watch('date');
  const selectedTime    = watch('time');

  const nextStep = async () => {
    const fields: (keyof FormData)[] = step === 1 ? ['name', 'email', 'phone'] : ['service', 'date', 'time'];
    const valid = await trigger(fields);
    if (valid) setStep(s => s + 1);
  };

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      reset();
    } catch {
      toast.error('Error al reservar. Por favor llámanos al +34 868 946 046');
    }
  };

  // Min date = tomorrow
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  if (sent) {
    return (
      <section className="section">
        <div className="max-w-xl mx-auto px-4 text-center">
          <CheckCircle size={72} className="mx-auto mb-6" style={{ color: 'var(--teal)' }} />
          <h1 className="font-magical text-3xl mb-3" style={{ color: 'var(--dark)' }}>¡Cita reservada!</h1>
          <p className="mb-2" style={{ color: 'var(--gray)' }}>
            Hemos recibido tu solicitud para el <strong>{selectedDate}</strong> a las <strong>{selectedTime}</strong>.
          </p>
          <p className="mb-6" style={{ color: 'var(--gray)' }}>Te confirmaremos la cita por email o teléfono en breve.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => { setSent(false); setStep(1); }} className="btn-teal">Reservar otra cita</button>
            <a href="https://wa.me/34601864180" target="_blank" rel="noopener" className="btn-outline">Confirmar por WhatsApp</a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-magical text-white mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Reserva tu cita
          </h1>
          <p className="text-white/75 text-lg">Rápido, fácil y gratuito. Te atendemos de Lunes a Viernes.</p>
        </div>
      </section>

      <section className="section">
        <div className="max-w-2xl mx-auto px-4">
          {/* Steps */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step === s ? 'step-active' : step > s ? 'step-done' : 'step-idle'}`}>
                  {s}
                </div>
                <span className="text-xs hidden sm:block" style={{ color: step >= s ? 'var(--teal)' : 'var(--gray)' }}>
                  {s === 1 ? 'Tus datos' : s === 2 ? 'Servicio y fecha' : 'Confirmar'}
                </span>
                {s < 3 && <div className="w-8 h-0.5 ml-1" style={{ background: step > s ? 'var(--teal)' : '#e5e7eb' }} />}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="card p-8 space-y-4">
              {/* Paso 1 */}
              {step === 1 && (
                <>
                  <h2 className="font-magical text-xl mb-4" style={{ color: 'var(--dark)' }}>Tus datos de contacto</h2>
                  <div>
                    <label className="block text-sm font-medium mb-1">Nombre completo *</label>
                    <input {...register('name')} className={`input ${errors.name ? 'input-error' : ''}`} placeholder="Tu nombre" />
                    {errors.name && <p className="error-msg">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input {...register('email')} type="email" className={`input ${errors.email ? 'input-error' : ''}`} placeholder="tu@email.com" />
                    {errors.email && <p className="error-msg">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Teléfono *</label>
                    <input {...register('phone')} type="tel" className={`input ${errors.phone ? 'input-error' : ''}`} placeholder="+34 000 000 000" />
                    {errors.phone && <p className="error-msg">{errors.phone.message}</p>}
                  </div>
                </>
              )}

              {/* Paso 2 */}
              {step === 2 && (
                <>
                  <h2 className="font-magical text-xl mb-4" style={{ color: 'var(--dark)' }}>Servicio y disponibilidad</h2>
                  <div>
                    <label className="block text-sm font-medium mb-1">Servicio *</label>
                    <select {...register('service')} className={`input ${errors.service ? 'input-error' : ''}`}>
                      <option value="">Selecciona un servicio...</option>
                      {SERVICES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                    {errors.service && <p className="error-msg">{errors.service.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Fecha *</label>
                    <input {...register('date')} type="date" min={minDateStr} className={`input ${errors.date ? 'input-error' : ''}`} />
                    {errors.date && <p className="error-msg">{errors.date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Hora *</label>
                    <div className="grid grid-cols-4 gap-2">
                      {times.map(t => (
                        <label key={t} className={`flex items-center justify-center py-2 rounded-lg cursor-pointer text-sm font-medium transition-all border ${watch('time') === t ? 'border-teal-500 text-white' : 'border-gray-200 hover:border-teal-300'}`}
                               style={watch('time') === t ? { background: 'var(--teal)', borderColor: 'var(--teal)' } : {}}>
                          <input {...register('time')} type="radio" value={t} className="sr-only" />
                          {t}
                        </label>
                      ))}
                    </div>
                    {errors.time && <p className="error-msg">{errors.time.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Notas adicionales</label>
                    <textarea {...register('notes')} rows={3} className="input" placeholder="¿Algún motivo específico o información que debamos saber?" />
                  </div>
                </>
              )}

              {/* Paso 3 */}
              {step === 3 && (
                <>
                  <h2 className="font-magical text-xl mb-4" style={{ color: 'var(--dark)' }}>Confirma tu cita</h2>
                  <div className="rounded-xl p-4 space-y-2 text-sm" style={{ background: 'var(--gray-light)' }}>
                    {[
                      { label: 'Servicio', value: SERVICES.find(s => s.id === selectedService)?.label },
                      { label: 'Fecha',    value: selectedDate },
                      { label: 'Hora',     value: selectedTime },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between">
                        <span style={{ color: 'var(--gray)' }}>{label}</span>
                        <span className="font-medium" style={{ color: 'var(--dark)' }}>{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-start gap-2">
                    <input {...register('privacy')} type="checkbox" id="privacy" className="mt-1" />
                    <label htmlFor="privacy" className="text-sm" style={{ color: 'var(--gray)' }}>
                      Acepto la <a href="/politica-privacidad" style={{ color: 'var(--teal)' }}>política de privacidad</a>.
                    </label>
                  </div>
                  {errors.privacy && <p className="error-msg">{errors.privacy.message}</p>}
                </>
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-4">
              {step > 1 ? (
                <button type="button" onClick={() => setStep(s => s - 1)} className="btn-outline">← Anterior</button>
              ) : <div />}
              {step < 3 ? (
                <button type="button" onClick={nextStep} className="btn-teal">Siguiente →</button>
              ) : (
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Reservando...' : <><Calendar size={16} /> Confirmar cita</>}
                </button>
              )}
            </div>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--gray)' }}>
            También puedes llamarnos al{' '}
            <a href="tel:+34868946046" className="font-bold" style={{ color: 'var(--teal)' }}>+34 868 946 046</a>{' '}
            o escribirnos por{' '}
            <a href="https://wa.me/34601864180" target="_blank" rel="noopener" className="font-bold" style={{ color: '#25D366' }}>WhatsApp</a>.
          </p>
        </div>
      </section>
    </>
  );
}
