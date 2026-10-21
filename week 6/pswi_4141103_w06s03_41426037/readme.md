# Lingkungan Pengembangan

Pengerjaan website dilakukan menggunakan Visual Studio Code dan browser Microsoft Edge dengan bantuan Developer Tools. Live Server digunakan untuk menjalankan website secara lokal dan memeriksa pemuatan file.

# Gambar Responsif

Gambar pada website menggunakan atribut alt sebagai teks alternatif. CSS digunakan untuk menyesuaikan gambar dengan lebar wadahnya agar gambar tidak melebihi ukuran kartu.

Versi gambar dengan ukuran berbeda juga disiapkan untuk mempelajari penggunaan srcset dan sizes. Dengan fitur tersebut, browser dapat memilih kandidat gambar berdasarkan kondisi tampilan.

# Penggunaan srcset dan sizes

Atribut srcset menyediakan beberapa pilihan sumber gambar, sedangkan sizes memberikan petunjuk mengenai ukuran tampilan gambar pada kondisi viewport tertentu.

Pemeriksaan dilakukan melalui Console dan Network pada Developer Tools. Pada hasil pemeriksaan Network, file gambar yang berhasil dimuat menunjukkan status HTTP 200. Status 101 pada permintaan ws menunjukkan koneksi WebSocket Live Server berhasil dibuat.

# Fluid Font dan Container Query

CSS clamp() digunakan untuk mengatur ukuran tulisan secara fleksibel sesuai kebutuhan tampilan. Container query digunakan agar tampilan kartu dapat menyesuaikan lebar wadahnya.

Pengaturan ini bertujuan membuat tampilan website lebih fleksibel ketika ukuran layar atau wadah berubah.

# Reduced Motion dan Aksesibilitas

Media query prefers-reduced-motion ditambahkan untuk mengurangi animasi dan transisi ketika pengguna memilih pengaturan pengurangan gerakan pada perangkatnya.

Website juga perlu diperiksa menggunakan keyboard dan pembesaran halaman untuk memastikan teks, tautan, dan tombol tetap dapat digunakan dengan nyaman.

# Tambahan Pengujian Responsif dan Aksesibilitas

Saya menambahkan beberapa penyesuaian pada website Kegiatan Mahasiswa agar tampilannya lebih nyaman digunakan.

- Fluid Typography: Ukuran judul menyesuaikan ukuran layar menggunakan `clamp()`.
- Responsive Grid: Kartu kegiatan berubah menjadi 1, 2, atau 3 kolom sesuai lebar layar.
- Container Query: Padding kartu menyesuaikan lebar container.
- Responsive Image: Gambar kelima menggunakan `srcset` dan `sizes` agar browser bisa memilih gambar yang sesuai.
- Keyboard Focus: Tautan navigasi memiliki tanda fokus saat dipilih menggunakan keyboard.
- Reduced Motion: Mengurangi animasi ketika pengguna mengaktifkan pengaturan pengurangan gerakan.
- Overflow: Menguji apakah teks panjang tetap berada di dalam kartu.

Pengujian dilakukan melalui browser dan DevTools. Hasil setiap pengujian dicatat sesuai kondisi yang benar-benar ditemukan, bukan hanya berdasarkan perkiraan.

# Latihan Mandiri dan Matriks Uji

# 1. Latihan Mandiri

Pada latihan ini, saya menguji website Kegiatan Mahasiswa yang dibuat menggunakan HTML, CSS, dan JavaScript. Pengujian dilakukan untuk melihat apakah gambar dapat dimuat, tampilan menyesuaikan ukuran layar, dan fitur CSS berjalan sesuai pengaturannya.

Sebelum melakukan pengujian, saya menuliskan perkiraan hasil terlebih dahulu. Setelah itu, hasilnya diperiksa melalui browser dan Developer Tools.

# 2. Prediksi Pengujian

| Kasus | Prediksi |
|---|---|
| Gambar | Gambar tampil jika nama dan lokasi file benar. |
| Container sempit dan lebar | Padding kartu berubah sesuai aturan container query. |
| Zoom | Teks dan tombol tetap bisa dibaca saat halaman diperbesar. |
| Aset termuat | File gambar berhasil dimuat jika path benar. |
| Query container | Perubahan lebar container dapat mengubah padding kartu. |
| Reduced motion | Animasi dan transisi berkurang saat pilihan `reduce` diaktifkan. |

# 3. Matriks Uji

| Kasus | Input/Kondisi | Tindakan | Hasil Aktual | Status/Bukti |
|---|---|---|---|---|
| Normal | File gambar tersedia dan path benar | Membuka website melalui Live Server | Gambar berhasil dimuat dengan status 200 pada Network. | Lulus, berdasarkan hasil Network. |
| Batas | Gambar dengan ukuran 320 px dan 640 px | Memeriksa `srcset` dan `currentSrc` | Diisi sesuai hasil pemeriksaan browser. | Belum diuji sepenuhnya. |
| Batas | Container berukuran 400 px dan 500 px | Mengubah lebar container melalui DevTools | Diisi berdasarkan perubahan padding kartu. | Belum diuji. |
| Batas | Browser dengan zoom 200% | Memperbesar halaman dan memeriksa teks serta tombol | Diisi setelah pengujian. | Belum diuji. |
| Normal | Preferensi reduced motion aktif | Mengaktifkan `reduce` pada DevTools | Diisi setelah memeriksa animasi dan transisi. | Belum diuji. |
| Gagal | Nama atau path gambar tidak sesuai | Memeriksa gambar yang gagal dimuat, memperbaiki path, lalu menguji kembali | Diisi berdasarkan hasil sebelum dan sesudah perbaikan. | Diisi setelah retest. |

### 4. Hasil dan Pembahasan

Pada pemeriksaan Network, beberapa file website berhasil dimuat dengan status 200. Status 101 pada file `ws` menunjukkan koneksi WebSocket Live Server berhasil dibuat dan bukan merupakan kesalahan pemuatan gambar.

Untuk gambar responsif, browser menggunakan `srcset` dan `sizes` untuk memilih sumber gambar yang sesuai. Pengujian lebih lanjut diperlukan untuk memastikan apakah browser memilih gambar 320 px atau 640 px pada ukuran viewport yang berbeda.

Pada container query, perubahan lebar container seharusnya memengaruhi padding kartu sesuai aturan CSS yang digunakan. Pengujian zoom dilakukan untuk memastikan konten tetap terbaca ketika halaman diperbesar. Sementara itu, pengujian reduced motion dilakukan untuk melihat apakah animasi dan transisi berkurang ketika preferensi tersebut diaktifkan.

Hasil akhir setiap pengujian dicatat berdasarkan kondisi yang benar-benar terlihat di browser, bukan hanya berdasarkan perkiraan awal.

# 5. Perbaikan dan Pengujian Ulang

Jika ditemukan kesalahan, saya akan memeriksa penyebabnya terlebih dahulu. Contohnya, jika gambar tidak muncul, saya memeriksa nama file, lokasi gambar, dan penulisan path pada HTML.

Setelah perbaikan dilakukan, website dimuat ulang dan pengujian diulangi untuk memastikan gambar dapat ditampilkan dengan benar.

AI Use Statement : saya menggunaka AI dalam memperbaiki kode css saya pada bagian Reduced Motion dan saya menggunaka AI dalam mencari arti kode network 101 yang berarti menghubungkan kedua server atau koneksi berhasil.