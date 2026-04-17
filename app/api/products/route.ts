import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/products';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const result = await getProducts({
      category:  sp.get('category') ?? undefined,
      brand:     sp.get('brand') ?? undefined,
      material:  sp.get('material') ?? undefined,
      gender:    sp.get('gender') ?? undefined,
      search:    sp.get('q') ?? undefined,
      featured:  sp.get('featured') === 'true',
      sort:      (sp.get('sort') as 'price_asc') ?? undefined,
      take:      Number(sp.get('take')) || 24,
      skip:      Number(sp.get('skip')) || 0,
    });
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}
