// backend/drizzle.config.ts
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    // Karena dijalankan dari host komputermu, arahkan ke localhost
    url: 'postgres://admin:rahasia@localhost:5433/comic_db',
  },
});