import * as cheerio from 'cheerio';
import type { StandardComic } from './types'; // Import standar yang baru
import { downloadCover } from '../utils/downloader';

export const scrapeAsuraBrowse = async (page: number = 1): Promise<StandardComic[]> => {
    const targetUrl = `https://asurascans.com/browse?page=${page}`;
    const SOURCE_NAME = 'Asura Scans'; // Penanda web
    
    try {
        const response = await fetch(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });

        if (!response.ok) throw new Error(`Failed to fetch: ${response.statusText}`);

        const html = await response.text();
        const $ = cheerio.load(html);
        
        const elements = $('#series-grid .series-card').toArray();
        const comics: StandardComic[] = [];

        for (const element of elements) {
            const $el = $(element);
            const rawUrl = $el.find('a').first().attr('href') || '';
            const sourceUrl = rawUrl.startsWith('/') ? `https://asurascans.com${rawUrl}` : rawUrl;
            
            // Trik mengambil "slug" asli dari URL untuk dijadikan ID
            const urlParts = rawUrl.split('/').filter(Boolean);
            const sourceId = urlParts[urlParts.length - 1] || ''; 

            const title = $el.find('h3').text().trim();
            const rawCoverUrl = $el.find('img').attr('src') || '';
            const rating = $el.find('.absolute.top-2.right-2 span').text().trim() || null;
            const status = $el.find('span.capitalize').text().trim() || null;

            // Jika judul valid, masukkan ke array dengan format STANDAR
            if (title && sourceId) {
                const localCoverPath = await downloadCover(rawCoverUrl, sourceId);

                comics.push({
                    id: `asura-${sourceId}`, // Bikin ID Unik
                    source: SOURCE_NAME,
                    sourceId: sourceId,
                    sourceUrl: sourceUrl,
                    title: title,
                    cover: localCoverPath,
                    rating: rating,
                    status: status,
                    scrapedAt: new Date()
                });
            }
        }

        return comics;

    } catch (error) {
        console.error("Error scraping Asura Browse:", error);
        return [];
    }
}