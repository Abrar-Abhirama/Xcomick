import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const COVER_DIR = './public/covers';

// Pastikan folder tujuan ada
if (!existsSync(COVER_DIR)) {
  mkdirSync(COVER_DIR, { recursive: true });
}

export const downloadCover = async (url: string, fileName: string): Promise<string> => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Gagal fetch gambar: ${response.statusText}`);

    const arrayBuffer = await response.arrayBuffer();
    const filePath = join(COVER_DIR, `${fileName}.webp`);

    // Bun.write sangat cepat untuk menulis file ke disk
    await Bun.write(filePath, arrayBuffer);

    // Kembalikan path yang akan disimpan di DB (nanti bisa diakses via /static/covers/...)
    return `/static/covers/${fileName}.webp`;
  } catch (error) {
    console.error(`Error downloading cover ${fileName}:`, error);
    return url; // Jika gagal, balikkan URL asli sebagai fallback
  }
};