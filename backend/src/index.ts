import { Hono } from 'hono'
import { serveStatic } from 'hono/bun'
import { scrapeAsuraBrowse } from './scrapers/asura'
import { db } from './db'
import { comics } from './db/schema'
import { sql } from 'drizzle-orm'

const app = new Hono()
app.use('/static/*', serveStatic({ root: './public' }))

app.get('/api/manga', async (c) => {
  const pageParam = c.req.query('page');
  const page = pageParam ? parseInt(pageParam) : 1;

  console.log(`Mengambil data dari Asura page ${page}...`);
  
  // 1. Dapatkan data JSON dari scraper
  const data = await scrapeAsuraBrowse(page);

  // 2. Simpadocker-compose downn ke PostgreSQL (dengan fitur Upsert)
  if (data.length > 0) {
    try {
      await db.insert(comics)
        .values(data)
        .onConflictDoUpdate({
          target: comics.id, // Jika ID sudah ada di database...
          set: {             // ...maka update data terbarunya saja
            title: sql`excluded.title`,
            cover: sql`excluded.cover`,
            rating: sql`excluded.rating`,
            status: sql`excluded.status`,
            scrapedAt: sql`excluded.scraped_at`,
          }
        });
      console.log(`${data.length} komik berhasil disimpan/diupdate di DB!`);
    } catch (error) {
      console.error("Gagal menyimpan ke database:", error);
    }
  }

  return c.json({
    success: true,
    page: page,
    totalData: data.length,
    data: data
  })
})

export default {
  port: 8000,
  hostname: '0.0.0.0',
  fetch: app.fetch,
}