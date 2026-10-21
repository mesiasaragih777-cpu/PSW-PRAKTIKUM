
// Tombol tampilkan profil
const tombolProfil = document.getElementById("tombolProfil");
const deskripsi = document.getElementById("deskripsi");

tombolProfil.addEventListener("click", function () {

    if (deskripsi.style.display === "none") {
        deskripsi.style.display = "block";
        tombolProfil.textContent = "Tampilkan lebih";
    } else {
        deskripsi.style.display = "none";
        tombolProfil.textContent = "Tampilkan kembali";
    }

});

// Formulir pendaftaran
const form = document.getElementById("formPendaftaran");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Pendaftaran berhasil dikirim!");

    form.reset();

});