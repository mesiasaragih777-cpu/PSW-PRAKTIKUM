Nama : Mesia R J Saragih 
NIM : 41426037
Kelas : D4 TRPL 2

# Praktikum PSWI Minggu 11 Sesi 2
## JSON Lokal, Promise, dan Fetch

### 1. Deskripsi
Proyek ini dibuat untuk praktikum PSWI Minggu 11 Sesi 2. Pada praktikum ini, saya belajar cara mengambil dan menampilkan data dari file JSON menggunakan JavaScript dan Fetch API.

Website ini memiliki tombol **Muat Kegiatan** yang digunakan untuk menampilkan daftar kegiatan dari file `kegiatan.json`.

### 2. Struktur Folder

SESI 2/
├── index.html
├── style.css
├── main.js
├── Readme.md
├── AI-USE-STATEMENT.md
├── data/
│   └── kegiatan.json
└── bukti/


### 3. Teknologi yang Digunakan
- HTML untuk membuat struktur halaman.
- CSS untuk mengatur tampilan website.
- JavaScript untuk mengambil dan menampilkan data.
- JSON untuk menyimpan data kegiatan.
- Fetch API untuk membaca file JSON.

### 4. Cara Menjalankan Program
1. Buka folder proyek menggunakan Visual Studio Code.
2. Pastikan file `kegiatan.json` berada di dalam folder `data`.
3. Jalankan file `index.html` menggunakan Live Server.
4. Buka halaman website melalui browser.
5. Klik tombol **Muat Kegiatan** untuk menampilkan data.

### 5. Hasil Pengujian

| No. | Pengujian | Hasil |
|---|---|---|
| 1 | Membaca JSON yang benar | Berhasil |
| 2 | File JSON tidak ditemukan (404) | Berhasil |
| 3 | Struktur JSON bukan array | Berhasil |
| 4 | Judul mengandung kode HTML | Berhasil |

Semua pengujian berjalan sesuai dengan hasil yang diharapkan.

### 6. Kesimpulan
Dari praktikum ini, saya belajar cara membaca data JSON menggunakan Fetch API, memeriksa kesalahan saat mengambil data, dan menampilkan data ke halaman website. Saya juga belajar bahwa JavaScript dapat menampilkan teks dengan aman menggunakan `textContent`.
 
### AI USE STATEMENT 
Saya menggunakan AI sebagai panduan dalam melakukan pengujian dalam modul seperti mengganti isi kegiatan.json dengan yang bukan array lalu pada saat di Devtools Browse pada bagian console muncul peringatan bahwa `data harus array` saya juga menggunakan ai dalam pengujian 4 yaitu dengan mengubah isi json seperti isi html dan saya mengamati pada tampilan website bahwa judul tetap seperti tampilan html karena saya menggunakan textContent yang membuat isi sebagai teks biasa, bukan menganggap sebagai kode html.