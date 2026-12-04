import { createHash, randomUUID } from 'node:crypto';
import type { VercelRequest } from '@vercel/node';
import prisma from './prisma';

// Rate limits that hold across serverless instances, stored in Postgres.
// Keys are hashed, so no IP address or email address is stored in clear text.

let tableReady: Promise<unknown> | null = null;

// The table is also in prisma/schema.prisma (model RateLimitHit), so `prisma db push` keeps it.
// Creating it here as well means a deploy works without a separate migration step.
function ensureTable() {
  tableReady ??= prisma
    .$executeRawUnsafe(
      `CREATE TABLE IF NOT EXISTS "RateLimitHit" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "key" TEXT NOT NULL,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
      )`
    )
    .then(() =>
      prisma.$executeRawUnsafe(
        `CREATE INDEX IF NOT EXISTS "RateLimitHit_key_createdAt_idx" ON "RateLimitHit"("key", "createdAt")`
      )
    )
    .catch(error => {
      tableReady = null;
      throw error;
    });
  return tableReady;
}

export function hashKey(kind: string, value: string): string {
  const salt = process.env['RATE_LIMIT_SALT'] || process.env['JWT_SECRET'] || 'p41-rate-limit';
  return kind + ':' + createHash('sha256').update(salt + '|' + value.trim().toLowerCase()).digest('hex').slice(0, 40);
}

/** The visitor's IP as Vercel reports it. */
export function clientIp(req: VercelRequest): string {
  const header = (name: string) => {
    const v = req.headers[name];
    return (Array.isArray(v) ? v[0] : v) || '';
  };
  return (
    header('x-real-ip') ||
    header('x-vercel-forwarded-for').split(',')[0].trim() ||
    header('x-forwarded-for').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown'
  );
}

/**
 * Counts hits for each key in the window. Returns the first key that is over the limit,
 * or null when every key is under it. A hit is recorded for every key only when all pass.
 */
export async function overLimit(keys: string[], limit: number, windowMs: number): Promise<string | null> {
  await ensureTable();
  const since = new Date(Date.now() - windowMs);
  for (const key of keys) {
    const rows = await prisma.$queryRawUnsafe<{ n: bigint | number }[]>(
      `SELECT COUNT(*) AS n FROM "RateLimitHit" WHERE "key" = $1 AND "createdAt" > $2`,
      key,
      since
    );
    if (Number(rows[0]?.n ?? 0) >= limit) return key;
  }
  return null;
}

export async function recordHits(keys: string[]): Promise<void> {
  await ensureTable();
  for (const key of keys) {
    await prisma.$executeRawUnsafe(
      `INSERT INTO "RateLimitHit" ("id", "key", "createdAt") VALUES ($1, $2, CURRENT_TIMESTAMP)`,
      randomUUID(),
      key
    );
  }
  // Housekeeping: drop hits older than a day, now and then.
  if (Math.random() < 0.05) {
    await prisma.$executeRawUnsafe(`DELETE FROM "RateLimitHit" WHERE "createdAt" < NOW() - INTERVAL '1 day'`);
  }
}
