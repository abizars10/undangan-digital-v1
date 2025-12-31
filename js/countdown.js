// --- Fungsi Countdown Timer ---
function initializeCountdown() {
  // 1. Tentukan Tanggal Target Pernikahan (Ganti tahun jika perlu)
  // Tanggal: Sabtu, 01 Juni 2026, Pukul 09:00 WIB
  const targetDate = new Date("June 1, 2026 09:00:00").getTime();

  // Ambil elemen HTML
  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");
  const messageElement = document.getElementById("countdownMessage");

  // Interval yang berjalan setiap 1 detik
  const countdownInterval = setInterval(function () {
    // Ambil waktu dan tanggal sekarang
    const now = new Date().getTime();

    // Hitung jarak waktu antara sekarang dan tanggal target (dalam milidetik)
    const distance = targetDate - now;

    // --- Logika Perhitungan Waktu ---

    // Konstanta waktu dalam milidetik
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    // Hitung unit waktu yang tersisa
    const days = Math.floor(distance / day);
    const hours = Math.floor((distance % day) / hour);
    const minutes = Math.floor((distance % hour) / minute);
    const seconds = Math.floor((distance % minute) / second);

    // --- Tampilkan ke HTML ---

    // Hanya tampilkan jika elemen ada
    if (daysElement) daysElement.textContent = days.toString().padStart(2, "0");
    if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, "0");
    if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, "0");
    if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, "0");
  }, 1000); // Interval diperbarui setiap 1000 milidetik (1 detik)
}

// Panggil fungsi countdown di dalam DOMContentLoaded Anda
document.addEventListener("DOMContentLoaded", () => {
  // ... Logika Lainnya (Query String, Buka Undangan) ...

  // Panggil fungsi inisialisasi Countdown Timer
  initializeCountdown();
});
