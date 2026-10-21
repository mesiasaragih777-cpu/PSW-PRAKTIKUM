const greetingButton =
 document.querySelector('#greeting-button');
// Ini untuk menampilkan salam pembuka
greetingButton.addEventListener('click', () => {
 alert('Halo, Selamat Berkunjung ke Web saya');
 console. log('main.js berhasil dijalankan');
});

// Ini untuk menampilkan salam diatas setelah pendaftaran dilakukan
const form = document.querySelector('form');

form.addEventListener('submit', (event) =>{ 
    event.preventDefault();

    alert('Pendaftaran Anda Berhasil');

});