# GarudaScore Live

MVP original situs jadwal pertandingan, live score, hasil, dan klasemen sepak bola berbahasa Indonesia.

Live: https://windre1.github.io/garudascore-live/

## Fitur demo

- Pertandingan live, jadwal, dan hasil dengan data contoh yang dibuat relatif terhadap waktu pengunjung
- Filter status, tanggal, liga, pencarian tim, dan favorit tersimpan di browser
- Detail pertandingan: timeline, statistik, venue, dan info siaran resmi
- Klasemen multi-liga, top skor, sorotan editorial, dan catatan pertandingan
- Tema gelap/terang, navigasi bawah mobile, SEO dasar, Open Graph, schema WebSite, sitemap, dan robots
- Tanpa popup iklan, tanpa tautan streaming tidak resmi, tanpa aset/logo pihak ketiga

## Menjalankan lokal

Buka `index.html`, atau jalankan server statis:

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000

## Jalan ke produksi

1. Sambungkan API data berlisensi (mis. API-Football, Sportmonks, atau football-data.org).
2. Pindahkan pemanggilan API ke backend/worker agar API key tidak terekspos.
3. Tambahkan cache dan polling/SSE untuk live score.
4. Buat halaman SEO programmatic per liga, tanggal, dan pertandingan.
5. Tautkan info nonton hanya ke pemegang hak siar resmi.
