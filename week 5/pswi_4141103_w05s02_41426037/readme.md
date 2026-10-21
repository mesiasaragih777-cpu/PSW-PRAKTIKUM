*/
Nama : Mesia Risma Juita Saragih
NIM  : 414126037
Prodi : D4 TRPL 2

/*

## Laporan Hasil Praktikum

1. Starter Catalog 
Memasukkan 3 card dan navigasi pada halaman website yang diambil dari week 2 
navigasi yaitu link yang ada di kegiatan dan kontak sebagai penghubung halaman utama (Beranda) dengan halaman Kegiatan dan kontak 
Saya memasukkan code yang ada pada modul di codingan week 2 dan hasil nya sesuai dengan ekspetasi yaitu halaman web menampilkan navigasi Beranda, Kegiatan dan Kontak lalu dibawahnya diikuti oleh 3 card yang tersusun ke samping, agar terlihat lebih menarik saya menambahkan gambar, button serta pop up pada masing-masing card.

2. Navigasi flexibel 
Saya menambahkan code di style.css yaitu display: flex; guna menyusun navigasi beranda, kegiatan dan kontak berjejer ke samping lalu saya menambahkan flex-wrap: wrap; yang berfungsi untuk mengizinkan navigasi berpindah ke bawah jika ruang sudah tidak tersedia lagi (ukuran layar kecil), selanjutnya saya menambahkan gap: 1rem; yang berfungsi untuk memberikan jarak 1 rem (16 pixel) antar navigasi kemudian saya juga menambahkan code list-style: none; yang berfungsi menghapus simbol bawaan list dari browser dan yang terakhir saya menambahkan padding: 0; untuk menghilangkan padding bawaan dan hasilnya sesuai dengan apa yang saya harapkan yaitu navigasi berjejer ke samping tanpa adanya simbol bawaan browser lalu ketika layar diperkecil navigasi otomatis berpindah kebawah

3. Card Flexibel 
disini saya menggunakan display: flex, flex-wrap: wrap, gap: 1rem, dan flex: 1 1 15rem untuk mengatur ukuran serta jarak antarkartu, dengan box-sizing: border-box agar perhitungan ukuran mencakup padding dan border. Pengujian dilakukan pada viewport 360px dan 1200px dengan menambahkan kartu keempat untuk mengamati perubahan ukuran dan jumlah baris sesuai ruang yang tersedia. Hasil pengujian didokumentasikan melalui tangkapan layar dan dicatat dalam README.
 
4. KONTEN PANJANG DAN PENGUKURAN
Pada praktikum ini, dilakukan pengujian responsivitas kartu dengan memperpanjang salah satu judul dan menerapkan overflow-wrap: anywhere agar teks panjang tetap terbaca. Overlay Flexbox digunakan untuk mengamati susunan kartu serta membandingkan nilai flex-basis dengan ukuran akhir kartu. Pengujian juga dilakukan pada zoom browser 200% untuk memastikan informasi penting tidak terpotong. Hasil pengamatan, alasan teknis, dan dua screenshot pengujian dicantumkan sebagai bukti dokumentasi.

5. Latihan Mandiri dan Matriks Uji
Saya mengulangi pengujian tata letak card menggunakan CSS Flexbox tanpa melihat hasil pekerjaan teman. Pengujian dilakukan untuk memastikan bahwa setiap card tersusun dengan rapi dan dapat menyesuaikan ukuran layar.
Saya menambahkan beberapa kondisi pengujian, yaitu ukuran layar kecil, jumlah card yang lebih banyak, judul yang panjang, dan navigasi menggunakan tombol Tab. Kondisi tersebut digunakan untuk mengetahui apakah website tetap berfungsi dengan baik dalam berbagai situasi.
* Pada lebar layar 360px, card diperkirakan menyesuaikan ruang yang tersedia tanpa menyebabkan horizontal overflow.
* Ketika terdapat empat card, seluruh card diperkirakan tetap ditampilkan.
* Judul yang panjang diperkirakan berpindah ke baris berikutnya tanpa keluar dari kotak card.
* Navigasi menggunakan tombol Tab diperkirakan dapat memindahkan fokus ke setiap link yang tersedia.
Jika ditemukan card yang keluar dari container, judul yang terpotong, atau link yang tidak dapat dijangkau menggunakan keyboard, saya akan memeriksa aturan CSS dan struktur HTML yang berkaitan. Setelah melakukan perbaikan, saya mengulangi pengujian untuk memastikan masalah telah teratasi.

Pemeriksaan dilakukan tidak hanya berdasarkan tampilan, tetapi juga dengan memeriksa aturan CSS Flexbox, nilai `flex-wrap`, ukuran elemen, `overflow-wrap`, dan urutan fokus keyboard. Hal ini bertujuan memastikan bahwa hasil pengujian didukung oleh alasan teknis yang sesuai.

 Matriks Uji

| Kasus             | Tindakan Pengujian                                                            | Hasil Aktual                         | Status/Bukti                                      |
| ----------------- | ----------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------- |
| Kasus normal      | Membuka website pada ukuran layar normal dan memeriksa susunan card.          | Diisi setelah pengujian.             | Diisi dengan status dan screenshot.               |
| Lebar layar 360px | Mengubah ukuran viewport menjadi 360px melalui DevTools.                      | Diisi setelah pengujian.             | Diisi dengan status dan screenshot.               |
| Empat item        | Menambahkan atau menggunakan empat card dan memeriksa apakah semuanya tampil. | Diisi setelah pengujian.             | Diisi dengan status dan screenshot.               |
| Judul panjang     | Mengganti salah satu judul dengan teks yang lebih panjang.                    | Diisi setelah pengujian.             | Diisi dengan status dan screenshot.               |
| Navigasi Tab      | Menekan tombol Tab untuk memeriksa perpindahan fokus pada link.               | Diisi setelah pengujian.             | Diisi dengan status dan screenshot.               |
| Kasus gagal       | Mencatat masalah yang benar-benar ditemukan selama pengujian.                 | Diisi sesuai masalah yang ditemukan. | Diisi dengan bukti sebelum dan sesudah perbaikan. |

AI USE STATEMENT 
Saya menggunakan AI dalam pengecekkan coding yang error dan meminta penjelasan mengapa error lalu memperbaikinya sesuai instruksi.