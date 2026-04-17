import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Aloho Visión y Audio',
  robots: { index: false, follow: false },
};

export default function PrivacidadPage() {
  return (
    <section className="section">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="font-magical text-3xl mb-8" style={{ color: 'var(--dark)' }}>Política de Privacidad</h1>
        <div className="card p-8 space-y-6 text-sm leading-relaxed" style={{ color: 'var(--gray)' }}>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>1. Responsable del tratamiento</h2>
            <p>Aloho Visión y Audio · Calle Huete, 71, Ceutí, Murcia · alohovisionyaudio@gmail.com</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>2. Finalidad del tratamiento</h2>
            <p>Los datos personales facilitados se tratarán para: gestión de citas, gestión de pedidos de tienda online, envío de comunicaciones comerciales con consentimiento, y atención al cliente.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>3. Base jurídica</h2>
            <p>Ejecución de contrato, interés legítimo y consentimiento del interesado, según el Reglamento (UE) 2016/679 (RGPD) y la LOPDGDD.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>4. Conservación</h2>
            <p>Los datos se conservarán el tiempo necesario para la relación contractual y las obligaciones legales derivadas.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>5. Derechos</h2>
            <p>Tienes derecho de acceso, rectificación, supresión, limitación, portabilidad y oposición. Puedes ejercerlos escribiendo a alohovisionyaudio@gmail.com.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>6. Seguridad</h2>
            <p>Adoptamos medidas técnicas y organizativas adecuadas para garantizar la seguridad y confidencialidad de tus datos.</p>
          </div>
          <p className="text-xs italic">Política pendiente de revisión completa por asesoría jurídica especializada en protección de datos.</p>
        </div>
      </div>
    </section>
  );
}
