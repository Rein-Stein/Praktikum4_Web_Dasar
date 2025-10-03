function tampilkanWaktu() {
  // Ambil waktu sekarang
  const sekarang = new Date();

  // Ambil jam, menit, detik
  let jam = sekarang.getHours();
  let menit = sekarang.getMinutes();
  let detik = sekarang.getSeconds();

  // Tambahkan 0 di depan jika < 10
  if (jam < 10) jam = "0" + jam;
  if (menit < 10) menit = "0" + menit;
  if (detik < 10) detik = "0" + detik;

  // Format waktu
  const waktuSekarang = jam + ":" + menit + ":" + detik;

  // Tampilkan ke elemen HTML
  document.getElementById("waktu").textContent = "Waktu sekarang: " + waktuSekarang;
}

// Event klik tombol
const tombol = document.getElementById("btn");
tombol.addEventListener("click", tampilkanWaktu);
