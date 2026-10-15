const Click = document.getElementById('Click');
const Klik = document.getElementById('Klik');
const Tekan = document.getElementById('Tekan');
const JS = document.getElementById('JS');
const Proyek = document.getElementById('Proyek');
const labelPanjang = document.getElementById("labelPanjang");
const btnAman = document.getElementById("btnAman");
const btnKeluar = document.getElementById("btnKeluar");

Click.addEventListener('click', () => {
  alert('Lokakarya HTML adalah pelatihan interaktif yang dirancang untuk mempelajari pembuatan struktur halaman website menggunakan HTML');
});
Klik.addEventListener('click', () => {
  alert('CSS adalah singkatan dari cascading style sheet yang berfungsi untuk membuat tampilan website lebih menarik');
});
Tekan.addEventListener('click', () => {
  alert('Auditorium Web sebagai tempat berjalannya Kegiatan Mahasiswa');
});
JS.addEventListener('click', () => {
  alert('JavaScript (JS) adalah bahasa pemrograman yang membuat halaman web menjadi lebih interaktif dan dinamis.');
});
Proyek.addEventListener('click', () => {
  alert('HTML, CSS, dan JavaScript saling berkaitan erat karena ketiganya bekerja sama membentuk satu kesatuan aplikasi atau halaman web yang utuh');
});
btnAman.addEventListener("click", function () {
  labelPanjang.classList.remove("label-keluar");
});

btnKeluar.addEventListener("click", function () {
  labelPanjang.classList.add("label-keluar");
});
