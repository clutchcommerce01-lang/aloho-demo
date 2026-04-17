import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import path from 'path';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function getDbUrl() {
  const rawPath = path.join(process.cwd(), 'prisma', 'dev.db');
  return 'file:/' + rawPath.replace(/\\/g, '/');
}

function createPrisma(): PrismaClient {
  const adapter = new PrismaLibSql({ url: getDbUrl() });
  return new PrismaClient({ adapter, log: process.env.NODE_ENV === 'development' ? ['error'] : [] } as never);
}

export const prisma: PrismaClient = globalForPrisma.prisma ?? createPrisma();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
