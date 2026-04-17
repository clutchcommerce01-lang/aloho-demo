import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const schema = z.object({
  name:    z.string().min(2).max(100),
  email:   z.string().email().max(200),
  phone:   z.string().min(9).max(20),
  service: z.string().min(1).max(100),
  date:    z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time:    z.string().regex(/^\d{2}:\d{2}$/),
  notes:   z.string().max(500).optional(),
  privacy: z.boolean(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    if (!data.privacy) return NextResponse.json({ error: 'Acepta la política de privacidad' }, { status: 400 });

    const dateObj = new Date(`${data.date}T${data.time}:00`);
    if (isNaN(dateObj.getTime())) return NextResponse.json({ error: 'Fecha inválida' }, { status: 400 });
    if (dateObj < new Date()) return NextResponse.json({ error: 'La fecha debe ser futura' }, { status: 400 });

    const appointment = await prisma.appointment.create({
      data: { name: data.name, email: data.email, phone: data.phone, service: data.service, date: dateObj, time: data.time, notes: data.notes },
    });

    return NextResponse.json({ id: appointment.id }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 });
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
