# DolanGan

Halaman statis tentang tempat untuk dolan (bahasa Jawa: pergi main), dibuat untuk latihan HTML, CSS, dan JavaScript. Tidak ada paket wisata yang dijual.

Situs: https://jossman14.github.io/jossman.github.io/

## Isi

- Enam tempat yang bisa disaring menurut jenisnya.
- Galeri foto dengan penampil bawaan peramban (`<dialog>`), bisa dipakai dengan tombol panah dan Esc.
- Daftar bawaan yang centangnya tersimpan di peramban pengunjung (`localStorage`).

Tema terang dan gelap mengikuti pengaturan perangkat. Tanpa JavaScript, semua isi tetap terbaca dan fotonya tetap bisa dibuka.

## Susunan

- `index.html`, `css/style.css`, `js/app.js`: seluruh halaman, tanpa langkah build.
- `img/`: foto, ikon, dan gambar pratinjau tautan. Asal dan lisensi foto lama tidak tercatat.
- `fonts/`: Familjen Grotesk (SIL OFL 1.1).
- `tools/periksa.py`: memeriksa tautan, jangkar, id, teks alternatif, dan sumber luar.

## Menjalankan dan memeriksa

```bash
python3 -m http.server 8000 --bind 127.0.0.1
python3 tools/periksa.py
```

Push ke `master` langsung menerbitkan situs lewat GitHub Pages.
