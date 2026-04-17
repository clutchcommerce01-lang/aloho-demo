import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import Stripe from 'stripe';

const itemSchema = z.object({
  product: z.object({ id: z.string(), name: z.string(), price: z.number(), sku: z.string() }),
  quantity: z.number().min(1),
});
const schema = z.object({
  items:     z.array(itemSchema),
  address:   z.object({ name: z.string(), email: z.string(), street: z.string(), city: z.string(), province: z.string(), zip: z.string(), phone: z.string() }),
  payMethod: z.enum(['stripe', 'paypal']),
  total:     z.number().positive(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, address, payMethod, total } = schema.parse(body);

    if (payMethod === 'stripe') {
      if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === 'sk_test_...') {
        return NextResponse.json({ ok: true, message: 'Stripe no configurado – modo demo' });
      }
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: items.map(({ product, quantity }) => ({
          price_data: {
            currency: 'eur',
            product_data: { name: product.name, metadata: { sku: product.sku } },
            unit_amount: Math.round(product.price * 100),
          },
          quantity,
        })),
        mode: 'payment',
        customer_email: address.email,
        success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout`,
        metadata: { customerName: address.name, address: JSON.stringify(address) },
        shipping_address_collection: { allowed_countries: ['ES'] },
      });
      return NextResponse.json({ url: session.url });
    }

    if (payMethod === 'paypal') {
      return NextResponse.json({ ok: true, message: 'PayPal pendiente de configurar' });
    }

    return NextResponse.json({ error: 'Método de pago no válido' }, { status: 400 });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 });
    console.error('[checkout]', e);
    return NextResponse.json({ error: 'Error al procesar el pago' }, { status: 500 });
  }
}
