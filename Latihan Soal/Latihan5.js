// Ambil elemen
const paragraf = document.getElementById("paragraf");
const btnUbah = document.getElementById("ubah");
const btnReset = document.getElementById("reset");

// Event klik tombol Ubah
btnUbah.addEventListener("click", function () {
  paragraf.textContent = "Teks paragraf sudah diubah!";
  paragraf.style.color = "red";
  paragraf.style.fontWeight = "bold";
  paragraf.style.fontSize = "20px";
  paragraf.style.fontFamily = "Arial";
  paragraf.style.backgroundColor = "yellow";
  paragraf.style.padding = "10px";
  paragraf.style.border = "2px solid black";
  paragraf.style.borderRadius = "5px";
});

// Event klik tombol Reset
btnReset.addEventListener("click", function () {
  paragraf.textContent = "Ini adalah teks awal paragraf";
  paragraf.removeAttribute("style"); // hapus semua styling
});
