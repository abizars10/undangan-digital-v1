document.addEventListener("DOMContentLoaded", () => {
  // 1. Ambil query string mentah dari URL saat ini
  // Hasilnya akan menjadi: "?to=abizars"
  const queryString = window.location.search;
  // 2. Buat objek URLSearchParams dari string tersebut
  const params = new URLSearchParams(queryString);
  // 3. Ambil nilai dari parameter 'to'
  // Hasilnya akan menjadi: "abizars"
  let guestName = params.get("to");
  // 4. Lakukan penanganan data:
  // a. Sediakan nilai default jika parameter 'to' tidak ditemukan atau kosong
  if (!guestName || guestName.trim() === "") {
    guestName = "Tamu Undangan";
  }
  // b. (Opsional, tapi baik untuk kebersihan) Buat huruf pertama menjadi kapital
  guestName = guestName.charAt(0).toUpperCase() + guestName.slice(1);
  // 5. Temukan elemen di DOM
  const displayElement = document.getElementById("guestName");
  // 6. Tampilkan nama ke elemen HTML
  if (displayElement) {
    displayElement.textContent = guestName;
  }

  const music = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-control");
  const iconMusic = document.getElementById("icon-music");

  // Tambahkan event listener untuk tombol "Buka Undangan"
  const openButton = document.querySelector(".openInvitationBtn");
  const openingPage = document.getElementById("openingPage");
  const mainPage = document.getElementById("mainPage");
  // const OPENED_KEY = "invitationOpened";

  // Definisikan Icon dalam variabel agar mudah dipanggil
  const iconPlaySVG = `<path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347c-.75.412-1.667-.13-1.667-.986V5.653Z" />`;
  const iconPauseSVG = `<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />`;

  // 1. Fungsi Play
  function playMusic() {
    music
      .play()
      .then(() => {
        iconMusic.innerHTML = iconPauseSVG;
        musicBtn.classList.add("animate-spin-slow");
      })
      .catch((error) => console.log("Autoplay dicegah browser:", error));
  }

  // 2. Fungsi Pause
  function pauseMusic() {
    music.pause();
    iconMusic.innerHTML = iconPlaySVG;
    musicBtn.classList.remove("animate-spin-slow");
  }

  // 3. Fungsi Toggle (Cek status lagu)
  function toggleMusic() {
    if (music.paused) {
      playMusic();
    } else {
      pauseMusic();
    }
  }
  openButton.addEventListener("click", () => {
    openingPage.classList.add("hidden");
    mainPage.classList.remove("hidden");
    // Simpan status di Local Storage
    // localStorage.setItem(OPENED_KEY, "true");

    playMusic();

    musicBtn.classList.remove("hidden");
  });

  // 5. Event Listener untuk Tombol Musik (Menggantikan onclick HTML)
  musicBtn.addEventListener("click", toggleMusic);

  // Cek status di Local Storage saat halaman dimuat
  // const isOpened = localStorage.getItem(OPENED_KEY);
  // if (isOpened === "true") {
  //   openingPage.classList.add("hidden");
  //   mainPage.classList.remove("hidden");
  // }
});

// --- Fungsi untuk memuat gambar galeri ---

function loadGallery() {
  // 1. Definisikan daftar gambar (Ganti URL ini dengan path gambar Anda yang sebenarnya)
  const images = [
    "assets/img/gallery-1.jpg",
    "assets/img/gallery-2.jpg",
    "assets/img/gallery-3.jpg",
    "assets/img/gallery-4.jpg",
    "assets/img/gallery-5.jpg",
    "assets/img/gallery-6.jpg",
    // Tambahkan URL gambar lain sesuai kebutuhan
  ];

  // 2. Ambil wadah galeri
  const galleryGrid = document.getElementById("galleryGrid");

  // Pastikan wadah ditemukan
  if (galleryGrid) {
    let galleryHTML = "";

    // 3. Iterasi melalui array gambar
    images.forEach((imageURL, index) => {
      // Buat HTML untuk setiap gambar
      // Kami menyertakan div.gallery-item untuk memudahkan styling
      galleryHTML += `
                <div class="gallery-item">
                    <img 
                        src="${imageURL}" 
                        alt="Foto Pernikahan ${index + 1}"
                        loading="lazy"
                    />
                </div>
            `;
    });

    // 4. Masukkan semua HTML yang sudah dibuat ke dalam wadah
    galleryGrid.innerHTML = galleryHTML;
  }
}

// Panggil fungsi ini saat DOM sudah siap, atau integrasikan ke dalam DOMContentLoaded Anda
document.addEventListener("DOMContentLoaded", () => {
  // ... Logika Query String dan Pembukaan Halaman Lainnya ...

  // Panggil fungsi untuk memuat galeri
  loadGallery();

  // ... Logika Event Listener Tombol Buka Undangan ...
});

function copyText() {
  // 1. Ambil teks dari elemen dengan ID 'nomor-rekening'
  const textToCopy = document.getElementById("nomor-rekening").innerText;

  // 2. Gunakan Clipboard API untuk menyalin
  navigator.clipboard
    .writeText(textToCopy)
    .then(() => {
      // 3. Beri feedback ke user (opsional)
      alert("Nomor rekening berhasil disalin!");
    })
    .catch((err) => {
      console.error("Gagal menyalin: ", err);
    });
}
