import { PrismaClient } from '@prisma/client';
import Database from 'better-sqlite3';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

let prisma;

function getPrisma() {
  if (!prisma) {
    const rawUrl = process.env.DATABASE_URL;
    if (!rawUrl) {
      throw new Error('DATABASE_URL environment variable is not set');
    }
    const adapter = new PrismaBetterSqlite3({
      url: rawUrl
    });
    prisma = new PrismaClient({ adapter });
  }
  return prisma;
}

export default new Proxy({}, {
  get(target, prop) {
    const client = getPrisma();
    return client[prop];
  }
});