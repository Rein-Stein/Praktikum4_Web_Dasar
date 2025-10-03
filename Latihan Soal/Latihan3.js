function cekKelulusan() {
  // Ambil nilai dari input
  let nilai = document.getElementById("nilai").value;

  // Validasi input
  if (nilai === "") {
    console.log("Silakan masukkan nilai terlebih dahulu!");
    return;
  }

  nilai = parseInt(nilai);

  // Logika kelulusan
  if (nilai >= 75) {
    console.log("Nilai Anda: " + nilai + ", Status: Lulus ✅");
  } else {
    console.log("Nilai Anda: " + nilai + ", Status: Tidak Lulus ❌");
  }
}
