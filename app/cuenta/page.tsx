import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { formatPrice, formatDate } from '@/lib/utils';
import { ShoppingBag, User, MapPin, Heart, LogOut, ArrowRight, Truck, Package } from 'lucide-react';

export default async function CuentaPage() {
  const session = await auth();
  if (!session?.user) redirect('/cuenta/login?callbackUrl=/cuenta');

  const [orders, user] = await Promise.all([
    prisma.order.findMany({
      where: { userId: session.user.id! },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.user.findUnique({ where: { id: session.user.id! } }),
  ]);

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
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="card p-6 text-center mb-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-3"
                   style={{ background: 'linear-gradient(135deg, var(--teal), var(--pink))' }}>
                {user?.name?.[0] ?? session.user.email?.[0] ?? 'U'}
              </div>
              <p className="font-bold" style={{ color: 'var(--dark)' }}>{user?.name ?? 'Mi cuenta'}</p>
              <p className="text-xs" style={{ color: 'var(--gray)' }}>{session.user.email}</p>
            </div>
            <div className="card divide-y">
              {[
                { href: '/cuenta',          icon: User,        label: 'Mi cuenta',  active: true },
                { href: '/cuenta/pedidos',  icon: ShoppingBag, label: 'Mis pedidos' },
                { href: '/cuenta/perfil',   icon: User,        label: 'Mis datos' },
              ].map(({ href, icon: Icon, label, active }) => (
                <Link key={href} href={href}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors hover:bg-gray-50"
                  style={{ color: active ? 'var(--teal)' : 'var(--dark)' }}>
                  <Icon size={16} /> {label}
                </Link>
              ))}
              <form action="/api/auth/signout" method="post">
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-medium w-full text-left hover:bg-gray-50 transition-colors" style={{ color: 'var(--gray)' }}>
                  <LogOut size={16} /> Cerrar sesión
                </button>
              </form>
            </div>
          </aside>

          {/* Main */}
          <div className="lg:col-span-3 space-y-6">
            <h1 className="font-magical text-2xl" style={{ color: 'var(--dark)' }}>
              Hola, {user?.name?.split(' ')[0] ?? 'amigo/a'} 👋
            </h1>

            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: 'Pedidos totales', value: orders.length },
                { label: 'En camino', value: orders.filter(o => o.status === 'SHIPPED').length },
                { label: 'Completados', value: orders.filter(o => o.status === 'DELIVERED').length },
              ].map(({ label, value }) => (
                <div key={label} className="card p-4 text-center">
                  <p className="font-magical text-3xl" style={{ color: 'var(--teal)' }}>{value}</p>
                  <p className="text-xs" style={{ color: 'var(--gray)' }}>{label}</p>
                </div>
              ))}
            </div>

            {/* Seguimiento PackLink */}
            {(() => {
              const shippedOrders = orders.filter(o => o.status === 'SHIPPED' && o.trackingCode);
              if (shippedOrders.length === 0) return null;
              return (
                <div className="card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Truck size={18} style={{ color: 'var(--teal)' }} />
                    <h2 className="font-bold" style={{ color: 'var(--dark)' }}>Seguimiento de envíos</h2>
                  </div>
                  <div className="space-y-3">
                    {shippedOrders.map(order => (
                      <div key={order.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'var(--gray-light)' }}>
                        <div className="flex items-center gap-3">
                          <Package size={16} style={{ color: 'var(--teal)' }} />
                          <div>
                            <p className="text-sm font-medium" style={{ color: 'var(--dark)' }}>
                              Pedido #{order.id.slice(-8).toUpperCase()}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--gray)' }}>
                              Código: <span className="font-mono font-bold">{order.trackingCode}</span>
                            </p>
                          </div>
                        </div>
                        <a
                          href={`https://app.packlink.com/es-ES/tracking/${order.trackingCode}`}
                          target="_blank"
                          rel="noopener"
                          className="btn-teal text-xs py-1.5 px-3"
                          style={{ fontSize: '0.75rem' }}
                        >
                          Rastrear
                        </a>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs mt-3" style={{ color: 'var(--gray)' }}>
                    El seguimiento se actualiza a través de PackLink Pro. Puede tardar unas horas en reflejarse.
                  </p>
                </div>
              );
            })()}

            {/* Últimos pedidos */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold" style={{ color: 'var(--dark)' }}>Últimos pedidos</h2>
                <Link href="/cuenta/pedidos" className="text-sm flex items-center gap-1" style={{ color: 'var(--teal)' }}>
                  Ver todos <ArrowRight size={14} />
                </Link>
              </div>
              {orders.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingBag size={40} className="mx-auto mb-3" style={{ color: 'var(--gray-light)' }} />
                  <p style={{ color: 'var(--gray)' }}>Aún no tienes pedidos</p>
                  <Link href="/tienda" className="btn-teal mt-3 inline-flex btn-sm">Ir a la tienda</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map(order => (
                    <Link key={order.id} href={`/cuenta/pedidos/${order.id}`}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="font-medium text-sm" style={{ color: 'var(--dark)' }}>
                          Pedido #{order.id.slice(-8).toUpperCase()}
                        </p>
                        <p className="text-xs" style={{ color: 'var(--gray)' }}>{formatDate(order.createdAt)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`badge ${statusColor[order.status] ?? 'badge-teal'}`}>
                          {statusLabel[order.status]}
                        </span>
                        <span className="font-bold text-sm" style={{ color: 'var(--pink)' }}>{formatPrice(order.total)}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
