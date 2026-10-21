 /*
Nama: Mesia Risma Juita Saragih
Program Studi:Teknologi Rekayasa Perangkat Lunak (TRPL)
Mata Kuliah: Pengembangan Situs Web I
Praktikum:Minggu 4 Sesi 2
Topik: Selector, Cascade, dan Box Model
*/

1. Pendahuluan dan Luaran

Pada praktikum Minggu 4 Sesi 2, saya mempelajari tiga konsep dasar dalam CSS, yaitu Selector, Cascade, dan Box Model. Praktikum ini bertujuan untuk memahami bagaimana CSS dihubungkan dengan HTML, bagaimana aturan CSS diterapkan pada elemen HTML, serta bagaimana ukuran suatu elemen website dihitung dan ditampilkan oleh browser.

Dalam praktikum ini, saya melakukan beberapa kegiatan, yaitu:
* Menghubungkan file CSS eksternal dengan HTML.
* Menggunakan class selector untuk mengatur tampilan elemen.
* Memahami aturan Cascade dan Specificity.
* Mempelajari Content, Padding, Border, dan Margin.
* Menggunakan DevTools untuk memeriksa dan menguji aturan CSS.
* Mengatur warna, ukuran, dan tampilan halaman website.

2. Persiapan Lingkungan

Pada tahap persiapan, saya menggunakan Visual Studio Code sebagai editor kode, Git untuk mengelola perubahan file, dan browser untuk menjalankan serta menguji website. Saya membuat folder baru bernama `sesi-02` agar pekerjaan praktikum sebelumnya tidak tercampur atau tertimpa.

Struktur folder yang digunakan:
pswi-week-04/
└── sesi-02/
    ├── index.html
    ├── CSS
      └── style.css
    ├── js
       └── main.js
    ├── .vscode
       └── launch.json
       └── setting.json
    ├── README.md
    └── bukti/


Langkah-langkah yang dilakukan:

1. Membuka folder proyek melalui Visual Studio Code.
2. Membuat file index.html, style.css, main.js,launch.json, setting.json dan README.md.
3. Membuat folder bukti untuk menyimpan screenshot hasil praktikum.
4. Menjalankan website menggunakan Live Server.
5. Membuka Developer Tools (DevTools) pada browser untuk memeriksa elemen HTML dan CSS.
6. Memeriksa status Git menggunakan perintah `git status`.

Hasil: Lingkungan kerja berhasil disiapkan dan halaman website dapat dijalankan melalui browser menggunakan Live Server.

3. Persiapan Stylesheet

Pada tahap ini, saya menghubungkan file CSS eksternal dengan dokumen HTML menggunakan elemen `<link>` yang diletakkan di dalam bagian `<head>`.
Kode yang digunakan:

Pada html
<link rel="stylesheet" href="css/style.css">


Selanjutnya, saya menambahkan kode CSS berikut untuk menguji apakah stylesheet sudah terhubung dengan benar.

Pada css
body {
    background: #f4f6fa;
}

Langkah-langkah yang dilakukan:
1. Membuat file CSS pada folder css.
2. Menghubungkan file CSS dengan HTML menggunakan elemen link.
3. Menyimpan perubahan pada file HTML dan CSS.
4. Menjalankan halaman melalui Live Server.
5. Memeriksa perubahan warna latar belakang pada browser.
6. Memeriksa tab Network pada DevTools untuk memastikan file CSS berhasil dimuat.

Hasil: File CSS berhasil dihubungkan dengan HTML sehingga perubahan warna latar belakang dapat ditampilkan pada halaman website.

4. Selector dan Class

Pada tahap ini, saya mempelajari penggunaan class selector untuk memberikan aturan CSS pada elemen HTML tertentu.

Saya menambahkan class `card` pada elemen form dan class `notice` pada paragraf petunjuk pendaftaran.

Contoh HTML:

```html
<p class="notice">
    Kolom bertanda wajib harus diisi.
</p>

<form class="card" action="#" method="get">
    <!-- Isi formulir -->
</form>
```

Kemudian, saya menggunakan CSS berikut:

.card {
  padding: 1rem;
  background: rgb(234, 240, 240);
}

.notice {
  color: #141bee;
}


Langkah-langkah yang dilakukan:
1. Menambahkan class card pada elemen form.
2. Menambahkan class notice pada paragraf petunjuk.
3. Membuat aturan CSS menggunakan selector form.card dan .notice.
4. Membuka DevTools pada tab Elements.
5. Memilih elemen form untuk memeriksa aturan CSS pada bagian Styles.
6. Mengubah sementara nama class pada HTML untuk melihat apakah aturan CSS masih diterapkan.
7. Mengembalikan nama class seperti semula.

Hasil:Selector CSS dapat diterapkan pada elemen HTML yang memiliki class sesuai dengan nama selector yang digunakan.

 5. Konflik Specificity

Pada tahap ini, saya mempelajari konsep Specificity, yaitu tingkat prioritas suatu selector CSS ketika terdapat beberapa aturan yang mengatur elemen yang sama.

Saya membuat dua aturan CSS untuk mengatur warna paragraf di dalam elemen form.

Kode CSS:

.card p {
  color: rgb(254, 9, 9);
}

.notice {
  color: rgb(21, 73, 129);
}

Langkah-langkah yang dilakukan:
1. Menambahkan kedua aturan CSS tersebut ke dalam file stylesheet.
2. Memprediksi warna yang akan ditampilkan sebelum menjalankan website.
3. Membuka halaman website melalui browser.
4. Memeriksa aturan CSS pada DevTools bagian Styles.
5. Mengamati aturan yang aktif dan aturan yang dicoret.
6. Mengubah urutan kedua aturan untuk menguji apakah hasilnya berubah.

Hasil: Paragraf yang memiliki class notice dan berada di dalam elemen dengan class card tetap menampilkan warna ungu.

Hal tersebut terjadi karena selector `.card p` memiliki specificity lebih tinggi dibandingkan selector `.notice`. Oleh karena itu, perubahan urutan kedua aturan tidak mengubah hasil selama tidak ada aturan lain dengan prioritas lebih tinggi.

 6. Ukuran Kotak (Box Model)

Pada tahap ini, saya mempelajari konsep Box Model yang terdiri dari empat bagian utama, yaitu Content, Padding, Border, dan Margin.

Saya melakukan percobaan menggunakan kode CSS berikut:

.card {
  box-sizing: border-box;
  width: 240px;
  padding: 16px;
  border: 2px solid #445;
  margin: 12px 0;
}

Selanjutnya, saya memeriksa ukuran elemen menggunakan DevTools pada bagian Computed.

* Percobaan: Content-box

Secara default, CSS menggunakan `content-box` sebagai nilai box-sizing.
Perhitungan lebar elemen:
* Content: 240px
* Padding kiri dan kanan: 16px
* Border kiri dan kanan: 2px

Total lebar elemen:

240 + 16 + 2 = 258px.


Hasil: Terjadi perubahan ukuran total elemen dari 276px menjadi 240px setelah menggunakan `box-sizing: border-box`.

 7. Latihan Mandiri dan Matriks Uji

Pada tahap ini, saya mengulangi percobaan yang telah dilakukan sebelumnya tanpa hanya menyalin hasil dari modul. Saya menguji beberapa kondisi untuk memastikan bahwa kode HTML dan CSS dapat berjalan sesuai dengan yang diharapkan.

 A. Pengujian Stylesheet

Input/kondisi: File CSS terhubung dengan HTML.
Tindakan: Mengubah warna background pada elemen body.
Hasil: Warna latar belakang halaman berubah sesuai dengan kode CSS.
Status: Berhasil.

 B. Pengujian Selector

Input/kondisi: Elemen form memiliki class card dan paragraf memiliki class notice.
Tindakan: Memeriksa penerapan selector melalui DevTools dan mengubah nama class sementara.
Hasil: Aturan CSS diterapkan ketika nama class sesuai dengan selector.
Status: Berhasil.

 C. Pengujian Specificity

Input/kondisi: Terdapat dua aturan CSS dengan tingkat specificity berbeda.
Tindakan: Mengubah urutan aturan CSS dan mengamati hasilnya.
Hasil: Selector `.card p` tetap memiliki prioritas lebih tinggi dibandingkan `.notice`.
Status: Berhasil.

 D. Pengujian Box Model

Input/kondisi: Elemen form memiliki width 240px, padding 16px, dan border 2px.
Tindakan: Membandingkan content-box dan border-box melalui DevTools.
Hasil: Lebar total berubah dari 276px menjadi 240px ketika menggunakan border-box.
Status: Berhasil.

 8. Troubleshooting dan AI Use Statement

 A. Troubleshooting

Selama mengerjakan praktikum, saya melakukan pemeriksaan terhadap kode HTML dan CSS menggunakan DevTools untuk mengetahui penyebab apabila hasil tampilan tidak sesuai dengan yang diharapkan. Salah satu hal yang saya pelajari adalah pentingnya memeriksa penyebab masalah terlebih dahulu sebelum mengubah kode secara keseluruhan.

 B. AI Use Statement

Dalam pengerjaan praktikum ini, saya menggunakan ChatGPT sebagai alat bantu pembelajaran.
Penggunaan AI bertujuan untuk: memeriksa codingan yang terdeteksi error di validator dan menganalisis apa saja yang salah lalu saya memperbaiki nya secara mandiri.

Saya tetap mempelajari dan memahami setiap bagian kode yang digunakan agar dapat menjelaskan hasil praktikum secara mandiri.
