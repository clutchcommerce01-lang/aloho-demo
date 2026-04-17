import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aviso Legal | Aloho Visión y Audio',
  robots: { index: false, follow: false },
};

export default function AvisoLegalPage() {
  return (
    <section className="section">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="font-magical text-3xl mb-8" style={{ color: 'var(--dark)' }}>Aviso Legal</h1>
        <div className="card p-8 space-y-6 text-sm leading-relaxed" style={{ color: 'var(--gray)' }}>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>1. Titular del sitio web</h2>
            <p>[Razón social / nombre completo del titular]<br />NIF/CIF: [XXXXXXXXX]<br />Domicilio: Calle Huete, 71, 30562 Ceutí, Murcia<br />Email: alohovisionyaudio@gmail.com<br />Teléfono: +34 868 946 046</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>2. Objeto</h2>
            <p>[Texto de aviso legal pendiente de redacción por asesoría jurídica]</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>3. Propiedad intelectual</h2>
            <p>Todos los contenidos de este sitio web son propiedad de Aloho Visión y Audio o sus licenciantes. Queda prohibida su reproducción sin autorización expresa.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>4. Limitación de responsabilidad</h2>
            <p>[Texto pendiente de completar]</p>
          </div>
          <p className="text-xs italic">Este aviso legal está pendiente de revisión por asesoría jurídica.</p>
        </div>
      </div>
    </section>
  );
}
