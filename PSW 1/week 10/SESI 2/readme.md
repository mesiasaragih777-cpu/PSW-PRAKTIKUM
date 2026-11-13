# Sesi 2: Selection, Elemen, dan Render DOM
Praktikum Pengembangan Situs Web I, Minggu 10 Sesi 2.

## Isi folder
sesi-02/
├── index.html
├── main.js
├── style.css
├── README.md
└── bukti/
    ├── selector-salah.png
    ├── markup-sebagai-nama.png
    ├── render-dua-kali.png
    ├── array-kosong.png
    ├── latihan-teks-literal.png
    └── latihan-render-ganti-isi.png


## Cara menjalankan

1. Buka folder `sesi-02` di VS Code.
2. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
3. Tekan F12 dan buka tab **Console**.

Alat yang dipakai: VS Code, Live Server, dan Microsoft Edge.

## Yang saya buat

- `index.html` berisi judul, daftar, dan tempat pesan.
- `main.js` menyimpan nama peserta di array `peserta`. Fungsi `render()` menampilkan isi array ke daftar.
- `render()` memakai `replaceChildren()`, jadi daftar tidak bertambah saat fungsi dipanggil dua kali.
- Kalau array kosong, muncul tulisan "Belum ada peserta".
- `style.css` membuat pesan itu berwarna abu-abu dan miring.

## Latihan

**Teks atau HTML?** Saya menulis `<b>Rina</b>` memakai `textContent`. Hasilnya muncul sebagai tulisan biasa, tidak tebal. Ini sesuai harapan, karena `textContent` menganggap isinya teks, bukan HTML. Lihat `latihan-teks-literal.png`.

**Render ulang.** Setelah `peserta = []; render();` lalu `peserta = [{ id: 1, nama: "Rina" }]; render();`, daftar hanya berisi Rina. Ini sesuai harapan, karena `replaceChildren()` menghapus isi lama dulu. Lihat `latihan-render-ganti-isi.png`.

## Hasil uji
## Hasil uji

| No | Kasus | Yang dijalankan | Harapan | Hasil | Status/bukti |
|---|---|---|---|---|---|
| 1 | Selector salah | `document.querySelector("#daftarr").append("x")` | `null`, lalu error TypeError | Muncul error merah `Cannot read properties of null (reading 'append')` | Sesuai, selector-salah.png |
| 2 | Nama berisi HTML | `peserta = [{ id: 9, nama: "<b>Rina</b>" }]; render();` lalu `document.querySelectorAll("#daftar b").length` | Tampil sebagai tulisan, tidak tebal, hitungan 0 | Di halaman tampil `<b>Rina</b>` sebagai tulisan. Hitungan `#daftar b` = 0 | Sesuai, markup-sebagai-nama.png |
| 3 | Render dua kali | `render(); render();` lalu `document.querySelectorAll("#daftar li").length` | 2 nama, tidak dobel | Rina dan Budi tampil masing-masing sekali. Hitungan 2 | Sesuai, render-dua-kali.png |
| 4 | Daftar kosong | `peserta = []; render();` | Muncul "Belum ada peserta" | Daftar kosong dan tulisan "Belum ada peserta" tampil | Sesuai, array-kosong.png |
| 5 | Nama panjang | `peserta = [{ id: 3, nama: "A".repeat(200) }]; render();` | Teks keluar dari kotak | Belum diuji | Belum ada |

Penjelasan singkat:

## Catatan

- Di Console ada tulisan 404 untuk `favicon.ico`. Itu dibuat browser, bukan dari kode saya, dan tidak memengaruhi hasil.
- Data tidak disimpan. Kalau halaman dimuat ulang, daftar kembali ke Rina dan Budi.
- Lebar layar saat uji nama panjang: (isi) px.
- Halaman ini belum punya form. Rancangannya ada di bawah.

## Rancangan Sesi 3

Form nama:

```html
<form>
  <label for="nama">Nama</label>
  <input id="nama" type="text" required>
  <button type="submit">Tambah</button>
</form>
```

Tombol hapus:

```html
<button type="button" aria-label="Hapus Rina">Hapus</button>
```

Nanti tombol hapus akan mengubah array `peserta`, lalu memanggil `render()`.

## AI Use Statement

- Alat: (isi, atau tulis "tidak memakai AI")
- Tujuan: (isi)
- Bagian yang dibantu: (isi)
- Cara cek: saya menjalankan sendiri setiap kode di browser.

## Referensi

- MDN, Document Object Model (DOM) introduction: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction
- W3C WAI, Forms Tutorial: https://www.w3.org/WAI/tutorials/forms/