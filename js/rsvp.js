// 1. Inisialisasi Element
const form = document.getElementById("wishesForm");
const areaTampil = document.getElementById("wishesDisplayArea");
const pagination = document.getElementById("pagination");

let currentPage = 1;
const itemsperPage = 3;

// --- PERBAIKAN: Fungsi formatWaktu diletakkan di luar agar bisa diakses renderUcapan ---
const formatWaktu = (timestamp) => {
  if (!timestamp) return "Beberapa saat lalu";

  const sekarang = Date.now();
  const selisih = Math.floor((sekarang - timestamp) / 1000);

  if (selisih < 60) return `Baru saja`;

  const menit = Math.floor(selisih / 60);
  if (menit < 60) return `${menit} menit yang lalu`;

  const jam = Math.floor(menit / 60);
  if (jam < 24) return `${jam} jam yang lalu`;

  const hari = Math.floor(jam / 24);
  if (hari < 7) return `${hari} hari yang lalu`;

  const d = new Date(timestamp);
  const tgl = d.getDate().toString().padStart(2, "0");
  const bln = (d.getMonth() + 1).toString().padStart(2, "0");
  const thn = d.getFullYear();

  return `${tgl}/${bln}/${thn}`;
};

// 2. Fungsi untuk Menampilkan Data
function renderUcapan() {
  const dataLokal = localStorage.getItem("dataUcapan");
  let daftarUcapan = dataLokal ? JSON.parse(dataLokal) : [];

  // Gunakan slice().reverse() agar tidak merusak urutan asli di localStorage
  const urutanTerbaru = [...daftarUcapan].reverse();

  const totalItems = urutanTerbaru.length;
  const totalPages = Math.ceil(totalItems / itemsperPage);

  const startIndex = (currentPage - 1) * itemsperPage;
  const endIndex = startIndex + itemsperPage;
  const paginatedItems = urutanTerbaru.slice(startIndex, endIndex);

  areaTampil.innerHTML = "";
  paginatedItems.forEach((item) => {
    // --- PERBAIKAN: Panggil fungsi formatWaktu di sini ---
    const waktuRelatif = formatWaktu(item.waktu);

    const div = document.createElement("div");
    div.style.cssText = "background:#f9f9f9; padding:5px; border-radius:8px; margin-top:10px; margin-bottom:5px; border-left:4px solid #b19470; box-shadow: 0 2px 4px rgba(0,0,0,0.1)";
    div.innerHTML = `
            <h4 class="item-header" style="margin:0; color:#333; font-size:clamp(0.7rem, 2vw, 1rem);">
                ${item.nama}
                <small class="item-waktu" style="color:#999; font-size:clamp(0.5rem, 1.5vw, 0.8rem); font-weight: normal; align-items: center; display: inline-flex; ">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 inline-block mr-1" style="width: clamp(10px, 1.5vw, 14px); height: clamp(10px, 1.5vw, 14px); vertical-align: middle; margin-right:4px;">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                ${waktuRelatif}
                </small>
                </h4>
                <p style="margin: 1px 0 0; color:#444; line-height:1.4; font-size:clamp(0.5rem, 1.5vw, 0.9rem);">${item.pesan}</p>
                `;
    // <small style="color:#666; font-size:clamp(0.6rem, 1.5vw, 0.8rem); margin-left:5px;">($item.kehadiran)</small>
    areaTampil.appendChild(div);
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  pagination.innerHTML = "";
  if (totalPages <= 1) return;

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.style.cssText = `
            padding: 8px 12px;
            margin: 0 1px;
            border: none;
            border-radius: 4px;
            background-color: ${i === currentPage ? "#b19470" : "#e0e0e0"};
            color: ${i === currentPage ? "#fff" : "#000"};
            cursor: pointer;
        `;
    btn.onclick = () => {
      currentPage = i;
      renderUcapan();
      // areaTampil.scrollIntoView({ behavior: "smooth" });
    };
    pagination.appendChild(btn);
  }
}

// 3. Event Listener saat Form di-Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const namaValue = document.getElementById("nama").value;
  const pesanValue = document.getElementById("pesan").value;
  // const kehadiranValue = document.getElementById("kehadiran").value;

  const ucapanBaru = {
    nama: namaValue,
    pesan: pesanValue,
    // kehadiran: kehadiranValue,
    waktu: Date.now(), // Simpan angka timestamp
  };

  const listLama = JSON.parse(localStorage.getItem("dataUcapan")) || [];
  listLama.push(ucapanBaru);
  localStorage.setItem("dataUcapan", JSON.stringify(listLama));

  form.reset();
  currentPage = 1; // Kembali ke halaman 1 agar pesan baru terlihat
  renderUcapan();
});

// 4. Jalankan fungsi render
document.addEventListener("DOMContentLoaded", renderUcapan);

setInterval(() => {
  renderUcapan();
}, 60000);
