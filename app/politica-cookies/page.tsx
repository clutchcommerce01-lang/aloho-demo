import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Cookies | Aloho Visión y Audio',
  robots: { index: false, follow: false },
};

export default function CookiesPage() {
  return (
    <section className="section">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="font-magical text-3xl mb-8" style={{ color: 'var(--dark)' }}>Política de Cookies</h1>
        <div className="card p-8 space-y-6 text-sm leading-relaxed" style={{ color: 'var(--gray)' }}>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>¿Qué son las cookies?</h2>
            <p>Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas una web.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>Cookies que utilizamos</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--gray-light)' }}>
                  <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--dark)' }}>Cookie</th>
                  <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--dark)' }}>Tipo</th>
                  <th style={{ padding: '0.5rem', textAlign: 'left', color: 'var(--dark)' }}>Finalidad</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['aloho-cart', 'Técnica', 'Guardar el carrito de compra'],
                  ['next-auth.session-token', 'Técnica', 'Sesión de usuario autenticado'],
                  ['_ga', 'Analítica', 'Google Analytics – estadísticas anónimas'],
                ].map(([name, type, purpose]) => (
                  <tr key={name} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '0.5rem', fontFamily: 'monospace' }}>{name}</td>
                    <td style={{ padding: '0.5rem' }}>{type}</td>
                    <td style={{ padding: '0.5rem' }}>{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>Gestión de cookies</h2>
            <p>Puedes configurar tu navegador para bloquear o eliminar cookies. Ten en cuenta que algunas funcionalidades de la web pueden dejar de funcionar.</p>
          </div>
          <p className="text-xs italic">Política pendiente de completar.</p>
        </div>
      </div>
    </section>
  );
}
