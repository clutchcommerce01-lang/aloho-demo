export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export function truncate(text: string, max = 120): string {
  return text.length <= max ? text : text.slice(0, max).trimEnd() + '…';
}

export function getProductImage(sku: string, index = 0): string {
  return `/images/products/${sku}/${index}.jpg`;
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function parseImages(images: string): string[] {
  try { return JSON.parse(images); } catch { return []; }
}

export const WHATSAPP_URL = 'https://wa.me/34601864180';
export const WHATSAPP_MSG = (product?: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(
    product
      ? `Hola, me interesa este producto: ${product}`
      : 'Hola, me gustaría pedir información.'
  )}`;
