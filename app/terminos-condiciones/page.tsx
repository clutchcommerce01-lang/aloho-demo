import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Términos y Condiciones | Aloho Visión y Audio',
  robots: { index: false, follow: false },
};

export default function TerminosPage() {
  return (
    <section className="section">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="font-magical text-3xl mb-8" style={{ color: 'var(--dark)' }}>Términos y Condiciones de Compra</h1>
        <div className="card p-8 space-y-6 text-sm leading-relaxed" style={{ color: 'var(--gray)' }}>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>1. Objeto</h2>
            <p>Las presentes condiciones regulan la relación entre Aloho Visión y Audio y los usuarios que realicen compras a través de aloho.es.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>2. Proceso de compra</h2>
            <p>Para realizar un pedido deberás seleccionar los productos, añadirlos al carrito y completar el proceso de checkout con tus datos y método de pago.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>3. Precios y pago</h2>
            <p>Los precios incluyen IVA. Aceptamos pago con tarjeta (Stripe) y PayPal. El importe se cargará en el momento de confirmar el pedido.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>4. Envío y entrega</h2>
            <p>Realizamos envíos a toda España a través de PackLink Pro. Los plazos estimados son de 2-5 días laborables. El envío es gratuito para pedidos superiores a 60€.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>5. Devoluciones</h2>
            <p>Tienes derecho a devolver cualquier producto en un plazo de 30 días naturales desde la recepción, siempre que se encuentre en perfectas condiciones y sin usar.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>6. Garantía</h2>
            <p>Todos los productos disponen de garantía legal de conformidad según la normativa española y europea aplicable.</p>
          </div>
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: 'var(--dark)' }}>7. Contacto</h2>
            <p>Para cualquier consulta: alohovisionyaudio@gmail.com · +34 868 946 046</p>
          </div>
          <p className="text-xs italic">Términos pendientes de revisión jurídica completa.</p>
        </div>
      </div>
    </section>
  );
}
