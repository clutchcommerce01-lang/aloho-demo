import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { formatPrice, formatDate } from '@/lib/utils';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export default async function PedidosPage() {
  const session = await auth();
  if (!session?.user) redirect('/cuenta/login?callbackUrl=/cuenta/pedidos');

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id! },
    include: { items: { include: { product: { select: { name: true, images: true } } } } },
    orderBy: { createdAt: 'desc' },
  });

  const statusColor: Record<string, string> = {
    PENDING: 'badge-yellow', PAID: 'badge-teal', PROCESSING: 'badge-teal',
    SHIPPED: 'badge-lime', DELIVERED: 'badge-lime', CANCELLED: 'badge-red', REFUNDED: 'badge-yellow',
  };
  const statusLabel: Record<string, string> = {
    PENDING: 'Pendiente', PAID: 'Pagado', PROCESSING: 'Procesando',
    SHIPPED: 'Enviado', DELIVERED: 'Entregado', CANCELLED: 'Cancelado', REFUNDED: 'Reembolsado',
  };

  return (
    <section className="section">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/cuenta" className="text-sm hover:underline" style={{ color: 'var(--gray)' }}>← Mi cuenta</Link>
          <span style={{ color: 'var(--gray)' }}>/</span>
          <h1 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>Mis pedidos</h1>
        </div>

        {orders.length === 0 ? (
          <div className="card p-16 text-center">
            <ShoppingBag size={64} className="mx-auto mb-4" style={{ color: 'var(--gray-light)' }} />
            <h2 className="font-magical text-xl mb-2" style={{ color: 'var(--dark)' }}>Aún no tienes pedidos</h2>
            <p className="mb-6" style={{ color: 'var(--gray)' }}>Descubre nuestra tienda y realiza tu primer pedido.</p>
            <Link href="/tienda" className="btn-primary">Ver tienda <ArrowRight size={16} /></Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <Link key={order.id} href={`/cuenta/pedidos/${order.id}`} className="card p-5 block hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                  <div>
                    <p className="font-bold" style={{ color: 'var(--dark)' }}>Pedido #{order.id.slice(-8).toUpperCase()}</p>
                    <p className="text-sm" style={{ color: 'var(--gray)' }}>{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`badge ${statusColor[order.status] ?? 'badge-teal'}`}>{statusLabel[order.status]}</span>
                    <span className="font-bold" style={{ color: 'var(--pink)' }}>{formatPrice(order.total)}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {order.items.slice(0, 3).map(item => (
                    <div key={item.id} className="text-xs p-2 rounded-lg" style={{ background: 'var(--gray-light)', color: 'var(--gray)', maxWidth: '160px' }}>
                      <span className="truncate block">{item.product.name}</span>
                      <span>×{item.quantity}</span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div className="text-xs p-2 rounded-lg" style={{ background: 'var(--gray-light)', color: 'var(--gray)' }}>
                      +{order.items.length - 3} más
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
