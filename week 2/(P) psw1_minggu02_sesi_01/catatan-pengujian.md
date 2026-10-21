1. Pengujian Tampilan Halaman
Pengujian dilakukan dengan membuka file index.html
lalu membuka browser melalui "Open with Live Server"
Hasil:
- Halaman berhasil ditampilkan.
- Semua bagian seperti header, navigasi, konten,
  artikel, aside, dan footer muncul dengan baik.
Status:
BERHASIL

2. Pengujian Developer Tools (DevTools)
Langkah:
1. Membuka browser.
2. Menekan tombol F12.
3. Membuka tab Elements.

Hasil pemeriksaan DOM:
Struktur HTML terbaca dengan benar:
html, body, header, main section, section, article, footer 

3. Pengujian Validator HTML
Validator : check validasi menggunakan web https://validator.w3.org/nu/.
Ditemukan error:
- Stray start tag header.
- Struktur HTML tidak valid.

Penyebab:
Tag header, main, aside, dan footer berada
di luar elemen body.

Sesudah Perbaikan
Hasil:
- Tidak terdapat error HTML.
- Struktur sesuai standar HTML5.