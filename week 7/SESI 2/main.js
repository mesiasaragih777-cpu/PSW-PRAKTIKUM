document.addEventListener("DOMContentLoaded", function () {
  // Tombol pindah halaman (atribut data-url)
  const navButtons = document.querySelectorAll("[data-url]");
  navButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      window.location.href = button.dataset.url;
    });
  });

  // Form pendaftaran (hanya ada di daftar.html)
  const form = document.getElementById("form-pendaftaran");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Pendaftaran berhasil! Terima kasih sudah mendaftar.");
      form.reset();
    });
  }
});