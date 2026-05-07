// backend/src/scrapers/types.ts

export interface StandardComic {
    id: string;           // ID unik buatan kita (misal: "asura-the-dark-magician")
    source: string;       // Nama web sumber (misal: "Asura Scans", "Komikcast")
    sourceId: string;     // Kunci identitas dari web tersebut (sering dipakai untuk routing backend)
    sourceUrl: string;    // URL asli komiknya

    // 2. Data Utama Komik
    title: string;
    cover: string;
    rating: string | null;
    status: string | null;
    
    // 3. Info Tambahan (Opsional tapi penting untuk halaman depan)
    latestChapter?: string; 

    // 4. Timestamp
    scrapedAt: Date;      // Waktu data ini diambil (penting untuk sistem Cache nanti)
}