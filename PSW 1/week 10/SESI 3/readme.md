# Latihan Minggu 10 Sesi 3: Form, Validasi, dan Event Delegation

Nama: Mesia R J Saragih
NIM: 41426037
Kelas: D4 TRPL 2
Mata kuliah: Pengembangan Situs Web I (4141103)

## Cara menjalankan

1. Buka folder `pswi-week-10/sesi-03/` di VS Code.
2. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
3. Tekan F12 untuk membuka DevTools. Tab Console dipakai untuk melihat error.

## Isi folder

- `index.html`: halaman, form, dan daftar.
- `style.css`: tampilan halaman.
- `main.js`: kode untuk menambah dan menghapus peserta.
- `README.md`: catatan ini.
- `bukti/`: screenshot dan hasil uji.

## Apa yang saya buat

- **Form dan label.** Tulisan "Nama (wajib)" terhubung dengan kotak isian. Kalau tulisan itu diklik, kotak isian ikut aktif.
- **Tambah peserta.** Nama bisa ditambah dengan klik tombol Tambah atau dengan tekan Enter. Halaman tidak reload karena ada `preventDefault()`.
- **Cek nama kosong.** Spasi di depan dan belakang dibuang dengan `trim()`. Kalau sisanya kosong, nama ditolak.
- **Data dipisah dari tampilan.** Semua nama disimpan di array `peserta`. Fungsi `render()` menggambar ulang daftar dari array itu setiap ada perubahan.
- **Aman dari HTML.** Nama dimasukkan dengan `textContent`, bukan `innerHTML`. Jadi kalau saya mengetik `<b>tes</b>`, yang muncul hanya tulisannya, bukan huruf tebal.
- **ID unik.** Setiap peserta punya nomor `id`. Nomor yang sudah dipakai tidak dipakai lagi, walaupun peserta itu sudah dihapus.
- **Tombol hapus (×).** Tombol × dibuat ulang setiap kali daftar digambar. Pembaca layar membacakan "Hapus (nama)" lewat `aria-label`. Teks yang sama juga muncul saat kursor diarahkan ke tombol.
- **Satu penjaga untuk semua tombol.** Saya tidak memasang listener di tiap tombol. Saya memasang satu listener di daftar (`ul`). Saat ada tombol yang diklik, listener itu mencari tombol dengan `data-id` lalu menghapus peserta dengan id tersebut. Cara ini disebut *event delegation*.

## Catatan uji

Kolom "Hasil yang terlihat" diisi dari apa yang muncul di browser. Kolom "Harapan" diambil dari modul. Setiap bukti ada di folder `bukti/`.

| No | Kasus | Tindakan | Harapan | Hasil yang terlihat | Status |
|---|---|---|---|---|---|
| 1 | Normal | Ketik "rina", tekan Enter | Nama masuk daftar, kotak isian kosong lagi | | |
| 2 | Normal | Ketik "budi", klik Tambah | Nama masuk daftar | | |
| 3 | Batas | Isi tiga spasi, klik Tambah | Ditolak, muncul pesan "Nama harus diisi" | | |
| 4 | Batas | Isi "  Siti  " | Tersimpan sebagai "Siti" | | |
| 5 | Aman | Isi `<b>tes</b>` | Tampil sebagai tulisan biasa | | |
| 6 | Normal | Tambah 3 peserta, hapus yang pertama dan terakhir | Peserta di tengah tetap ada | | |
| 7 | Hapus dinamis | Tambah "wibu", lalu hapus "wibu" | Wibu hilang, peserta lain tetap ada | | |
| 8 | Gagal | Kosongkan kotak isian, klik Tambah | Nama ditolak, tidak masuk daftar | | |
| 9 | Reload | Tambah 3 peserta, tekan F5 | Daftar kosong, `peserta` = `[]` di Console | | |
| 10 | ID | Tambah 3 peserta, cek di Console | `id` 3, 4, 5; `berikutnya` = 6 | | |
