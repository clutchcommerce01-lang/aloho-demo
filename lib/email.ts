import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export async function sendEmail(to: string, subject: string, html: string) {
  return transporter.sendMail({ from: process.env.EMAIL_FROM, to, subject, html });
}

export function orderConfirmationEmail(order: { id: string; total: number; items: { name: string; quantity: number; price: number }[] }) {
  const rows = order.items.map(i =>
    `<tr><td>${i.name}</td><td>${i.quantity}</td><td>${i.price.toFixed(2)}€</td></tr>`
  ).join('');
  return `
    <div style="font-family:Lato,Arial,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#3baea9;padding:2rem;text-align:center;">
        <img src="https://aloho.es/images/logos/LOGO%20ALOHO.png" alt="Aloho" height="60" />
      </div>
      <div style="padding:2rem;">
        <h2 style="color:#1a1a2e;">¡Gracias por tu pedido!</h2>
        <p>Pedido <strong>#${order.id.slice(-8).toUpperCase()}</strong></p>
        <table style="width:100%;border-collapse:collapse;margin:1rem 0;">
          <thead>
            <tr style="background:#f3f4f6;">
              <th style="padding:0.5rem;text-align:left;">Producto</th>
              <th>Qty</th><th>Precio</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
          <tfoot>
            <tr><td colspan="2"><strong>Total</strong></td>
            <td><strong>${order.total.toFixed(2)}€</strong></td></tr>
          </tfoot>
        </table>
        <p>Nos pondremos en contacto contigo cuando tu pedido esté en camino.</p>
        <p style="color:#6b7280;font-size:0.875rem;">Aloho · Calle Huete, 71, Ceutí, Murcia · +34 868 946 046</p>
      </div>
    </div>
  `;
}
