import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  name:    z.string().min(2).max(100),
  email:   z.string().email().max(200),
  phone:   z.string().max(20).optional(),
  subject: z.string().min(3).max(200),
  message: z.string().min(10).max(2000),
  privacy: z.boolean(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    if (!data.privacy) return NextResponse.json({ error: 'Acepta la política de privacidad' }, { status: 400 });

    await prisma.contactMessage.create({
      data: { name: data.name, email: data.email, phone: data.phone, subject: data.subject, message: data.message },
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 });
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
