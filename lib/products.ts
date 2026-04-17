import { prisma } from '@/lib/prisma';
import { Product } from '@/types';
import { parseImages } from '@/lib/utils';

function mapProduct(p: {
  id: string; sku: string; name: string; description?: string | null;
  price: number; stock: number; inStock: boolean; category: string;
  material?: string | null; gender?: string | null; brand?: string | null;
  images: string; slug: string; featured: boolean;
  createdAt: Date; updatedAt: Date;
}): Product {
  return { ...p, images: parseImages(p.images) };
}

export async function getProducts(params?: {
  category?: string; brand?: string; material?: string;
  gender?: string; minPrice?: number; maxPrice?: number;
  search?: string; featured?: boolean; take?: number; skip?: number;
  sort?: string;
}) {
  const where: Record<string, unknown> = { inStock: true };
  if (params?.category) where.category = params.category;
  if (params?.brand)    where.brand    = { contains: params.brand, mode: 'insensitive' };
  if (params?.material) where.material = params.material;
  if (params?.gender)   where.gender   = params.gender;
  if (params?.featured) where.featured = true;
  if (params?.search)   where.name     = { contains: params.search, mode: 'insensitive' };
  if (params?.minPrice !== undefined || params?.maxPrice !== undefined) {
    where.price = {};
    if (params?.minPrice !== undefined) (where.price as Record<string, number>).gte = params.minPrice;
    if (params?.maxPrice !== undefined) (where.price as Record<string, number>).lte = params.maxPrice;
  }

  const orderBy: Record<string, string> =
    params?.sort === 'price_asc'  ? { price: 'asc' }  :
    params?.sort === 'price_desc' ? { price: 'desc' } :
    params?.sort === 'name_asc'   ? { name: 'asc' }   :
    { createdAt: 'desc' };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where, orderBy,
      take: params?.take ?? 24,
      skip: params?.skip ?? 0,
    }),
    prisma.product.count({ where }),
  ]);

  return { products: products.map(mapProduct), total };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const p = await prisma.product.findUnique({ where: { slug } });
  return p ? mapProduct(p) : null;
}

export async function getRelatedProducts(product: Product, take = 4): Promise<Product[]> {
  const products = await prisma.product.findMany({
    where: {
      inStock: true,
      OR: [{ brand: product.brand }, { category: product.category }],
      NOT: { id: product.id },
    },
    take,
    orderBy: { createdAt: 'desc' },
  });
  return products.map(mapProduct);
}

export async function getBrands(): Promise<string[]> {
  const result = await prisma.product.findMany({
    where: { inStock: true, brand: { not: null } },
    select: { brand: true },
    distinct: ['brand'],
    orderBy: { brand: 'asc' },
  });
  return result.map(r => r.brand!).filter(Boolean);
}
