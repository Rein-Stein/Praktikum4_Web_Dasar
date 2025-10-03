// Ubah teks 1 sama menggunakan getElementById
function ubahTeks() {
  const paragraf1 = document.getElementById("paragraf1");
  paragraf1.textContent = "Paragraf 1 berhasil diubah dengan getElementById()";

  console.log("Isi teks 1:", paragraf1.textContent);

  // Ubah teks 2 sama menggunakan getElementsByClassName
  const paragrafKedua = document.getElementsByClassName("paragraf")[0];
  paragrafKedua.textContent = "Paragraf 2 berhasil diubah dengan getElementsByClassName()";

  console.log("Isi teks 2:", paragrafKedua.textContent);

  // Ubah teks 3 sama menggunakan querySelector
  const paragrafKetiga = document.querySelector(".paragraf:last-child");
  paragrafKetiga.textContent = "Paragraf 3 berhasil diubah dengan querySelector()";

  console.log("Isi teks 3:", paragrafKetiga.textContent);
}
