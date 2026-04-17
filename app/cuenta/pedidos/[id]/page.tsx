import { auth } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { formatPrice, formatDate } from '@/lib/utils';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

interface Props { params: Promise<{ id: string }> }

export default async function PedidoDetailPage({ params }: Props) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect('/cuenta/login');

  const order = await prisma.order.findFirst({
    where: { id, userId: session.user.id! },
    include: {
      items: { include: { product: { select: { name: true, images: true, slug: true, sku: true } } } },
      address: true,
    },
  });

  if (!order) notFound();

  const steps = [
    { key: 'PENDING',    icon: Clock,        label: 'Pedido recibido' },
    { key: 'PAID',       icon: CheckCircle,  label: 'Pago confirmado' },
    { key: 'PROCESSING', icon: Package,      label: 'Preparando envío' },
    { key: 'SHIPPED',    icon: Truck,        label: 'En camino' },
    { key: 'DELIVERED',  icon: CheckCircle,  label: 'Entregado' },
  ];
  const stepIdx = steps.findIndex(s => s.key === order.status);

  return (
    <section className="section">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <Link href="/cuenta/pedidos" className="text-sm hover:underline" style={{ color: 'var(--gray)' }}>← Mis pedidos</Link>
          <span style={{ color: 'var(--gray)' }}>/</span>
          <h1 className="font-magical text-xl" style={{ color: 'var(--dark)' }}>Pedido #{order.id.slice(-8).toUpperCase()}</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {/* Timeline */}
            {order.status !== 'CANCELLED' && order.status !== 'REFUNDED' && (
              <div className="card p-5">
                <h2 className="font-bold mb-4" style={{ color: 'var(--dark)' }}>Estado del pedido</h2>
                <div className="flex items-center">
                  {steps.map(({ key, icon: Icon, label }, i) => (
                    <div key={key} className="flex items-center flex-1">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i <= stepIdx ? 'text-white' : ''}`}
                             style={{ background: i <= stepIdx ? 'var(--teal)' : '#e5e7eb' }}>
                          <Icon size={14} />
                        </div>
                        <p className="text-xs mt-1 text-center" style={{ color: i <= stepIdx ? 'var(--teal)' : 'var(--gray)', maxWidth: '60px' }}>{label}</p>
                      </div>
                      {i < steps.length - 1 && (
                        <div className="flex-1 h-0.5 mx-1" style={{ background: i < stepIdx ? 'var(--teal)' : '#e5e7eb' }} />
                      )}
                    </div>
                  ))}
                </div>
                {order.trackingCode && (
                  <p className="text-sm mt-4" style={{ color: 'var(--gray)' }}>
                    Código de seguimiento: <strong style={{ color: 'var(--dark)' }}>{order.trackingCode}</strong>
                  </p>
                )}
              </div>
            )}

            {/* Productos */}
            <div className="card p-5">
              <h2 className="font-bold mb-4" style={{ color: 'var(--dark)' }}>Artículos</h2>
              <div className="space-y-3">
                {order.items.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex-1">
                      <Link href={`/producto/${item.product.slug}`} className="text-sm font-medium hover:underline" style={{ color: 'var(--dark)' }}>
                        {item.product.name}
                      </Link>
                      <p className="text-xs" style={{ color: 'var(--gray)' }}>Ref: {item.product.sku} · ×{item.quantity}</p>
                    </div>
                    <p className="font-medium text-sm" style={{ color: 'var(--dark)' }}>{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Resumen */}
          <div className="space-y-4">
            <div className="card p-5">
              <h2 className="font-bold mb-3" style={{ color: 'var(--dark)' }}>Resumen</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span style={{ color: 'var(--gray)' }}>Fecha</span><span>{formatDate(order.createdAt)}</span></div>
                <div className="flex justify-between"><span style={{ color: 'var(--gray)' }}>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
                <div className="flex justify-between"><span style={{ color: 'var(--gray)' }}>Envío</span><span>{order.shipping === 0 ? 'Gratis' : formatPrice(order.shipping)}</span></div>
                <div className="flex justify-between font-bold border-t pt-2 mt-2">
                  <span>Total</span><span style={{ color: 'var(--pink)' }}>{formatPrice(order.total)}</span>
                </div>
              </div>
            </div>
            {order.address && (
              <div className="card p-5">
                <h2 className="font-bold mb-3" style={{ color: 'var(--dark)' }}>Dirección de envío</h2>
                <address className="text-sm not-italic" style={{ color: 'var(--gray)' }}>
                  {order.address.name}<br />
                  {order.address.street}<br />
                  {order.address.zip} {order.address.city}<br />
                  {order.address.province}
                </address>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
