Nama : Mesia Risma Juita Saragih
NIM : 41426037
Prodi : D4 TRPL 2 

1. Starter Mobile (Katalog Grid Minggu 5)

## Tujuan
Menyalin katalog Grid Minggu 5 sebagai dasar versi mobile, dengan tampilan satu kolom yang tetap lengkap pada lebar 320px.

## Tindakan
1. Menyalin berkas katalog Grid Minggu 5 sebagai titik awal versi mobile.
2. Memastikan meta viewport sudah benar di bagian `<head>`:
   <meta name="viewport" content="width=device-width, initial-scale=1">
3. Membuka halaman dengan lebar viewport 320px (DevTools > Responsive/Device Toolbar).
4. Menggunakan satu kolom sebagai dasar tata letak (`grid-template-columns: 1fr` / tanpa multi-kolom).
5. Memeriksa bahwa seluruh konten (judul, gambar, deskripsi, harga/info) dan semua link tetap tersedia dan dapat diklik.

## Hasil Nyata
- Viewport 320px tampil dalam satu kolom, tanpa scroll horizontal.
- Semua konten dan link pada versi desktop **tetap muncul** di versi kecil.
- [Tuliskan jika ada kendala, misalnya: gambar terlalu lebar / teks terpotong, beserta cara memperbaikinya.]



2. Breakpoint Konten (Layout Dua Kolom)

## Tujuan
Menambahkan layout dua kolom pada katalog ketika ruang layar cukup, dengan dasar satu kolom untuk layar kecil.

## Tindakan
1. Menambahkan aturan dasar satu kolom pada `.catalog`:
   .catalog {
     display: grid;
     gap: 1rem;
     grid-template-columns: 1fr;
   }
2. Menambahkan media query untuk dua kolom:

   @media (min-width: 48rem) {
     .catalog {
       grid-template-columns: repeat(2, 1fr);
     }
   }
3. Menguji layout pada lebar viewport 767px, 768px, dan 769px menggunakan DevTools (Responsive Mode).
4. Mencatat breakpoint dalam satuan rem dan nilai viewport aktualnya.

## Hasil Nyata

| Lebar viewport| Jumlah kolom | Keterangan 
|---------------|--------------|------------
| 767px         | 1 kolom      | Kondisi `min-width: 48rem` belum terpenuhi 
| 768px         | 2 kolom      | Kondisi terpenuhi tepat di batas 
| 769px         | 2 kolom      | Kondisi terpenuhi 

- Breakpoint: `48rem` = 48 × 16px = 768px (root font-size default browser 16px).
- Catatan: nilai rem mengikuti font-size root/pengaturan browser. Jika pengguna mengubah ukuran font default, titik pindah layout dalam piksel akan ikut bergeser. 


3. Navigasi dan Form

## Tujuan
Memastikan navigasi dapat membungkus (wrap) ke baris berikutnya dan kontrol form tidak keluar dari wadah pada viewport kecil, sehingga interaksi tetap tersedia.

## Tindakan
1. Menambahkan aturan navigasi agar item dapat turun ke baris baru:
   .nav-list {
     display: flex;
     flex-wrap: wrap;
     gap: .75rem;
   }
2. Membatasi lebar kontrol form agar tidak melebihi wadah:
   input, select, textarea {
     max-width: 100%;
   }
3. Menguji dengan label navigasi dan label form yang panjang pada viewport kecil (320px).
4. Memeriksa tombol dan input tidak keluar dari wadah.
5. Menekan tombol Tab pada viewport kecil untuk memeriksa urutan fokus dan akses ke semua kontrol.

## Hasil Nyata
| Pengujian                   | Hasil 
|-----------------------------|-------
| Label panjang               | Item navigasi turun ke baris baru, teks tidak terpotong 
| Tombol dan input            | Tetap berada di dalam wadah, tanpa scroll horizontal 
| Navigasi dengan Tab (320px) | Fokus berpindah berurutan ke semua link dan kontrol, indikator fokus terlihat 


4. Matriks Viewport

## Tujuan
Memeriksa tampilan pada ukuran kecil, sedang, dan besar, serta memastikan tidak ada scroll horizontal akibat elemen yang terlalu lebar. Hasil disimpan dalam bentuk tabel, bukan hanya gambar.

## Tindakan
1. Menambahkan aturan agar item tidak mempertahankan lebar minimum besar:
   .card {
     min-width: 0;
   }
2. Menguji layout pada 320px, 768px, dan 1200px.
3. Menguji zoom browser 200%.
4. Sengaja membuat overflow dengan `width: 900px` pada elemen `[nama elemen]`, mencatat gejalanya, lalu memperbaikinya.
5. Menyimpan bukti before-after.


# Latihan Mandiri dan Matriks Uji

## Tujuan
Mengulang contoh terarah secara mandiri, menguji data yang tidak biasa (panjang/kosong/invalid), mencatat prediksi sebelum uji, memperbaiki kegagalan.

## Tindakan
1. Mengulang contoh terarah (katalog grid, breakpoint, navigasi, form) tanpa melihat hasil teman.
2. Menambahkan satu data uji relevan
3. Menulis prediksi sebelum menjalankan eksperimen.
4. Menjalankan uji, memperbaiki hasil gagal, lalu retest.
5. Meminta teman memeriksa satu alasan teknis (bukan hanya tampilan).


## Matriks Uji

| Kasus | Harapan | 320px | Sekitar breakpoint | Zoom 200% | Keyboard |
|-------|---------|-------|--------------------|-----------|----------|
| Konten lengkap | Semua konten dan link tampil | Lulus, 6 kartu dan semua link tampil | 767px: 6 kartu, 768px: 6 kartu | Lulus, semua tampil | - |
| Query aktif sesuai kondisi | 1 kolom < 48rem, 2 kolom ≥ 48rem | 1 kolom | 767px: 1 kolom, 768px: 2 kolom | 1 kolom | - |
| Tidak terpotong | Tidak ada teks terpotong atau scroll horizontal | Lulus, scrollWidth 320 = clientWidth 320 | Lulus | Gagal: judul panjang meluber, sudah diperbaiki | - |
| Fokus terlihat | Indikator fokus jelas saat Tab | - | - | - | Lulus, outline terlihat di semua link dan input |