*/
Nama : Mesia Risma Juita Saragih
NIM  : 414126037
Prodi : D4 TRPL 2
/*

## Laporan Hasil Praktikum

1. Mengubah Container Menjadi Grid

Pada praktikum ini, saya memulai dengan menyalin hasil pekerjaan dari Sesi 2 agar dapat melanjutkan pengembangan halaman web yang sudah dibuat sebelumnya. Setelah itu, saya membuka file HTML dan mengubah class container dari `cards` menjadi `catalog` agar sesuai dengan selector pada CSS. Selanjutnya, saya membuka file `style.css`, menghapus pengaturan Flexbox pada container, lalu menggantinya dengan `display: grid`, `gap: 1rem`, dan `grid-template-columns: 1fr 1fr`. Setelah menyimpan perubahan, saya menjalankan halaman web melalui Live Server untuk melihat hasilnya. Saya mengamati bahwa container dibagi menjadi dua kolom dengan ukuran yang sama dan memiliki jarak antaritem sebesar `1rem`. Kemudian, saya memeriksa container melalui Developer Tools dan mengaktifkan Grid Overlay untuk melihat pembagian kolom serta memahami bahwa elemen anak langsung dari container menjadi Grid Item. Dari pengujian ini, saya memahami bahwa nama class pada HTML harus sesuai dengan selector CSS agar aturan tata letak dapat diterapkan dengan benar. Saya juga belajar bahwa CSS Grid memudahkan pengaturan kartu dalam bentuk baris dan kolom sehingga susunan halaman menjadi lebih terstruktur.

2. Grid Adaptif

Setelah berhasil membuat container menggunakan CSS Grid dengan dua kolom, saya melanjutkan praktikum dengan mengubah pengaturan kolom agar tampilannya dapat menyesuaikan ukuran layar. Saya membuka file style.css dan mengganti nilai `grid-template-columns` menjadi `repeat(auto-fit, minmax(min(100%, 15rem), 1fr))`. Setelah menyimpan perubahan, saya menjalankan halaman web melalui Live Server dan menguji tampilannya pada viewport 320 px, 768 px, dan 1200 px. Saya mengamati perubahan jumlah kolom pada setiap ukuran layar untuk memahami bagaimana Grid menyesuaikan susunan kartu berdasarkan ruang yang tersedia. Pada layar yang lebih sempit, kartu menyesuaikan ukurannya agar tetap muat, sedangkan pada layar yang lebih lebar, beberapa kartu dapat ditampilkan dalam satu baris. Selanjutnya, saya menambahkan item kelima ke dalam katalog dan mengamati bahwa item tersebut akan menempati posisi berikutnya sesuai ruang yang tersedia, termasuk membentuk baris baru jika kolom pada baris sebelumnya sudah terisi. Dari praktikum ini, saya memahami bahwa penggunaan auto-fit  dan minmax() membuat tata letak Grid lebih fleksibel dan responsif terhadap berbagai ukuran layar.

3. Card Internal dan Gap

Setelah mengatur Grid agar dapat menyesuaikan ukuran layar, saya melanjutkan praktikum dengan memperbaiki susunan elemen di dalam setiap card. Saya menambahkan link detail pada setiap card agar pengguna dapat melihat informasi lebih lanjut mengenai kegiatan yang ditampilkan. Selanjutnya, saya membuka file style.css dan menggunakan Flexbox hanya pada elemen `.card` dengan menambahkan `display: flex`, `flex-direction: column`, dan `gap: .5rem` agar isi card tersusun secara vertikal dengan jarak yang teratur. Saya juga mengatur margin pada judul dan paragraf menggunakan `.card h2, .card p { margin: 0; }` untuk menghindari jarak yang berlebihan karena margin bawaan browser. Kemudian, saya menggunakan `.card a { align-self: start; }` agar link detail menyesuaikan ukuran teksnya dan tidak meregang memenuhi lebar card. Saya memastikan semua item menggunakan class `card` yang sama tanpa membuat class khusus untuk setiap item. Setelah menyimpan perubahan, saya memeriksa tampilan halaman melalui browser untuk memastikan jarak antarisi card terlihat konsisten dan link detail berada pada posisi yang sesuai. Dari praktikum ini, saya memahami bahwa CSS Grid digunakan untuk mengatur susunan card secara keseluruhan, sedangkan Flexbox digunakan untuk mengatur elemen di dalam setiap card. Saya juga belajar bahwa pengaturan margin dan gap perlu diperhatikan agar jarak antar elemen tidak berlebihan.

4. Review Layout
Selanjutnya, saya menambahkan padding: var(--space-2, 1rem) pada .card agar setiap card memiliki ruang di bagian dalam yang cukup dan isi tidak terlalu dekat dengan batas card. Saya kemudian menguji katalog dengan nol, satu, dan lima card menggunakan versi percobaan agar dapat membandingkan perubahan tampilannya. Setelah pengujian, saya memvalidasi HTML dan CSS untuk memeriksa apakah terdapat kesalahan pada kode. 

5. Latihan Mandiri dan Matriks Uji

Pada latihan mandiri ini, saya menguji kembali katalog yang telah dibuat untuk memastikan tampilannya tetap berfungsi pada berbagai ukuran layar dan jumlah card. Saya melakukan pengujian secara mandiri tanpa melihat hasil teman terlebih dahulu. Sebelum menjalankan setiap pengujian, saya menuliskan prediksi hasilnya, kemudian membandingkannya dengan hasil aktual yang terlihat pada browser. Jika ditemukan kesalahan, saya memperbaiki kode dan melakukan pengujian ulang. Saya juga meminta teman memeriksa salah satu alasan teknis dari pemilihan CSS Grid dan Flexbox.

### Matriks Pengujian


| Input/Kondisi | Prediksi Sebelum Uji | Tindakan Pengujian | Hasil Aktual | Status/Bukti |
|---|---|---|---|---|
| Viewport 320 px | Diisi sebelum pengujian | Mengubah viewport menjadi 320 px | Diisi setelah uji | Diisi setelah uji |
| Viewport 768 px | Diisi sebelum pengujian | Mengubah viewport menjadi 768 px | Diisi setelah uji | Diisi setelah uji |
| Viewport 1200 px | Diisi sebelum pengujian | Mengubah viewport menjadi 1200 px | Diisi setelah uji | Diisi setelah uji |
| Katalog satu card | Diisi sebelum pengujian | Menampilkan satu card | Diisi setelah uji | Diisi setelah uji |
| Katalog lima card | Diisi sebelum pengujian | Menampilkan lima card | Diisi setelah uji | Diisi setelah uji |
| Judul card sangat panjang | Diisi sebelum pengujian | Mengubah judul salah satu card menjadi teks panjang | Diisi setelah uji | Diisi setelah uji |
| Tidak terjadi overflow | Diisi sebelum pengujian | Memeriksa apakah halaman melebar secara horizontal | Diisi setelah uji | Diisi setelah uji |
| Urutan navigasi Tab | Diisi sebelum pengujian | Menekan Tab untuk memeriksa urutan fokus elemen interaktif | Diisi setelah uji | Diisi setelah uji |
### Pengujian Kasus Normal, Batas, dan Gagal

**Kasus normal:** Saya menguji katalog dengan lima card dan ukuran layar 1200 px. Prediksi saya adalah .... Hasil aktual yang saya peroleh adalah .... Status pengujian: .... Bukti yang saya simpan: ....

**Kasus batas:** Saya menguji katalog pada viewport 320 px dan menggunakan judul card yang sangat panjang. Prediksi saya adalah .... Hasil aktual yang saya peroleh adalah .... Jika ditemukan masalah, perbaikan yang saya lakukan adalah .... Bukti yang saya simpan: ....

**Kasus gagal:** Pada pengujian ini, saya memeriksa apakah terdapat kondisi yang membuat tampilan tidak sesuai dengan harapan. Kondisi yang diuji adalah .... Hasil aktual yang saya peroleh adalah .... Perbaikan dan hasil pengujian ulang adalah .... Bukti yang saya simpan: ....

Jika tidak ditemukan kegagalan, saya mencatat bahwa seluruh kondisi yang diuji berjalan sesuai harapan dan tidak membuat hasil gagal yang tidak benar-benar terjadi.

### Review Teknis Bersama Teman

Saya meminta teman memeriksa alasan penggunaan CSS Grid pada container `.catalog` dan Flexbox pada bagian dalam `.card`. Alasan teknis yang diperiksa adalah .... Hasil review dari teman adalah .... Perbaikan atau kesimpulan yang saya peroleh dari review tersebut adalah ....

### Kesimpulan Latihan Mandiri

Berdasarkan hasil pengujian, saya mengetahui bahwa .... Kondisi yang paling menantang selama pengujian adalah .... Perbaikan yang saya lakukan adalah .... Dari latihan ini, saya memahami bahwa pengujian perlu dilakukan pada berbagai ukuran layar dan kondisi konten agar layout katalog dapat bekerja sesuai kebutuhan.

### Bukti Pengujian

Bukti pengujian disimpan pada folder `bukti/` dengan nama file dan keterangan berikut:

| Nama File Screenshot | Keterangan |
|---|---|
| `uji-320px.png` | Diisi sesuai hasil pengujian |
| `uji-768px.png` | Diisi sesuai hasil pengujian |
| `uji-1200px.png` | Diisi sesuai hasil pengujian |
| `uji-satu-card.png` | Diisi sesuai hasil pengujian |
| `uji-lima-card.png` | Diisi sesuai hasil pengujian |
| `uji-judul-panjang.png` | Diisi sesuai hasil pengujian |
| `uji-tab-order.png` | Diisi sesuai hasil pengujian |
