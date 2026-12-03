import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const rawUrl = process.env.DATABASE_URL || '';
const isLocal = rawUrl.includes('localhost') || rawUrl.includes('127.0.0.1');

// Strip sslmode/sslaccept so pg's Pool ssl option controls TLS without conflict
const cleanUrl = (() => {
  try {
    const url = new URL(rawUrl);
    url.searchParams.delete('sslmode');
    url.searchParams.delete('sslaccept');
    return url.toString();
  } catch {
    return rawUrl;
  }
})();

const pool = new Pool({
  connectionString: cleanUrl,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });
