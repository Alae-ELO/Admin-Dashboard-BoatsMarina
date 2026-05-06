import { PrismaClient } from '@prisma/client';
import Database from 'better-sqlite3';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const rawUrl = process.env.DATABASE_URL;
const adapter = new PrismaBetterSqlite3({
  url: rawUrl
});
const prisma = new PrismaClient({ adapter });
export default prisma;