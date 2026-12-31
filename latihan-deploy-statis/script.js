const tombol = document.getElementById("tombol-sapa");
const hasil = document.getElementById("hasil-sapa");

let jumlahKlik = 0;

tombol.addEventListener("click", function () {
  jumlahKlik = jumlahKlik + 1;

  if (jumlahKlik === 1) {
    hasil.textContent = "Nah, JavaScript-nya jalan. Baru diklik 1 kali.";
  } else {
    hasil.textContent = "Sudah diklik " + jumlahKlik + " kali. Mantap bos.";
  }
});
