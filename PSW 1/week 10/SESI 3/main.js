const form = document.querySelector("#form-peserta");
const pesan = document.querySelector("#pesan");
const daftar = document.querySelector("#daftar");
const inputNama = document.querySelector("#nama");

let peserta = [];
let berikutnya = 1; 

function render() {
  daftar.replaceChildren(); 

  for (const p of peserta) {
    const li = document.createElement("li");

    const nama = document.createElement("span");
    nama.textContent = p.nama; 
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "×";
   btn.setAttribute("aria-label", `Hapus ${p.nama}`);
    btn.dataset.id = String(p.id);

    li.append(nama, " ", btn);
    daftar.append(li);
  }
}

form.addEventListener("submit", event => {
  event.preventDefault(); 
  const nama = String(new FormData(form).get("nama") ?? "").trim();
  if (!nama) {
    pesan.textContent = "Nama harus diisi";
    inputNama.focus();
    return;
  }

  peserta.push({ id: berikutnya++, nama });
  render();
  form.reset();
  pesan.textContent = `${peserta.length} peserta di memori`;
  inputNama.focus();
});

daftar.addEventListener("click", event => {
  const btn = event.target.closest("button[data-id]");
  if (!btn || !daftar.contains(btn)) return;

  const id = Number(btn.dataset.id); 
  peserta = peserta.filter(p => p.id !== id);
  render();
  pesan.textContent = peserta.length ? "Peserta dihapus" : "Belum ada peserta";
  inputNama.focus();
});

render();
pesan.textContent = "Belum ada peserta";
