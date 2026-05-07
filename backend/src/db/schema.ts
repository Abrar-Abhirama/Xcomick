// backend/src/db/schema.ts
import { pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core';

// Ini akan membuat tabel bernama 'comics' di PostgreSQL
export const comics = pgTable('comics', {
  // ID unik buatan kita (misal: "asura-the-dark-magician")
  id: varchar('id', { length: 255 }).primaryKey(),
  
  // Informasi Sumber
  source: varchar('source', { length: 50 }).notNull(),
  sourceId: varchar('source_id', { length: 255 }).notNull(),
  sourceUrl: text('source_url').notNull(),
  
  // Data Komik Utama
  title: text('title').notNull(),
  cover: text('cover').notNull(), // Nanti ini bisa URL asli atau URL lokal
  rating: varchar('rating', { length: 10 }),
  status: varchar('status', { length: 50 }),
  
  // Waktu Scraping
  scrapedAt: timestamp('scraped_at').defaultNow().notNull(),
});