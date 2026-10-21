/*
Nama: Mesia Risma Juita Saragih
Program Studi:Teknologi Rekayasa Perangkat Lunak (TRPL)
Mata Kuliah: Pengembangan Situs Web I
Praktikum:Minggu 4 Sesi 2
Topik: Selector, Cascade, dan Box Model
*/

 1. Tujuan Praktikum

Praktikum ini bertujuan untuk memahami penggunaan CSS dalam mengatur tampilan halaman web, termasuk penggunaan unit, warna, tipografi, box model, dan custom properties. Praktikum juga melatih penggunaan browser DevTools untuk memeriksa dan menguji tampilan halaman web.

 2. Persiapan Lingkungan Kerja

Praktikum dikerjakan menggunakan Visual Studio Code sebagai editor kode dan browser Google Chrome untuk melihat hasil halaman web. File praktikum terdiri dari:

* `index.html` sebagai struktur halaman web.
* `CSS/style.css` sebagai pengatur tampilan halaman.
* `main.js` sebagai pengatur interaksi halaman web.
* Folder `bukti` untuk menyimpan dokumentasi praktikum.

 3. Penerapan Box Sizing dan Container

Pada CSS diterapkan aturan `box-sizing: border-box` agar ukuran elemen lebih mudah diatur. Bagian `main` juga menggunakan lebar 90% dan `max-width: 60rem`, serta `margin-inline: auto` agar konten berada di tengah halaman dan tetap nyaman dilihat pada ukuran layar yang berbeda.

 4. Penggunaan Warna dan Custom Properties

Saya menggunakan custom properties pada bagian `:root` untuk menyimpan nilai warna dan jarak, seperti `--brand`, `--space`, `--surface`, dan `--ink`. Penggunaan variabel ini membuat pengaturan tampilan lebih mudah karena nilai dapat diubah dari satu tempat.

 5. Pengaturan Typography dan Unit

Tipografi diatur menggunakan font Arial, ukuran teks berbasis `rem`, dan `line-height` agar tulisan mudah dibaca. Ukuran judul dan paragraf juga disesuaikan. Selain itu, paragraf menggunakan batas lebar agar teks tidak terlalu panjang dalam satu baris.

 6. Pengorganisasian CSS dan Aksesibilitas

CSS disusun berdasarkan bagian halaman, seperti pengaturan dasar, container, komponen, dan interaksi. Saya juga menambahkan `:focus-visible` agar elemen seperti tombol dan input memiliki tanda fokus ketika digunakan dengan keyboard.

 7. Pengujian Halaman Web

Pengujian dilakukan dengan memeriksa tampilan halaman pada ukuran layar berbeda, mengubah nilai warna pada custom properties, memperbesar tampilan browser, dan mencoba navigasi menggunakan tombol Tab. Pengujian juga dilakukan untuk memastikan formulir tetap berada di dalam area konten.

 8. Kendala dan Penyelesaian

Kendala yang ditemukan adalah pengaturan ukuran elemen dan penyesuaian tampilan agar tetap rapi pada berbagai ukuran layar. Kendala tersebut diselesaikan dengan menerapkan box sizing, penggunaan unit yang sesuai, container responsif, dan custom properties.

 
  AI Use Statement

Saya menggunakan ChatGPT sebagai alat bantu untuk memahami materi, memperbaiki penulisan kode HTML dan CSS, serta memperbaiki git commit. Kode dan hasil akhir tetap saya periksa dan sesuaikan dengan kebutuhan praktikum.
