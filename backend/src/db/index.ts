import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// Mengambil URL dari .env atau docker-compose
const connectionString = process.env.DATABASE_URL || 'postgres://admin:rahasia@localhost:5433/comic_db';

// Membuat antrean (pool) koneksi ke PostgreSQL
const pool = new Pool({
  connectionString,
});

export const db = drizzle(pool, { schema });