# Audit keamanan (31 Desember 2026)

Situs statis di GitHub Pages, tanpa server sendiri.

| Tingkat | Temuan | Status |
|---|---|---|
| Rendah | Formulir "hot deals" mengirim email pengunjung ke titik Formspree pihak ketiga, padahal tidak ada penawaran dan tidak ada pemberitahuan privasi | Formulir dihapus; `form-action 'none'` |
| Rendah | CSS memuat huruf dari server Google, sehingga alamat IP pengunjung ikut terkirim | Huruf disimpan di repo |
| Info | Tidak ada Content Security Policy | Ditambahkan lewat `<meta>`: hanya sumber sendiri |
| Info | Lebih dari 1.600 berkas Font Awesome lama ikut diterbitkan | Dihapus |

`frame-ancestors` tidak bisa diatur lewat `<meta>`, dan GitHub Pages tidak menyediakan header sendiri. Halaman ini tidak punya aksi yang bisa disalahgunakan lewat bingkai.

Pemindaian: gitleaks pada seluruh riwayat 0 temuan. Titik Formspree lama tetap ada di riwayat Git; nonaktifkan bila itu milik Anda.
