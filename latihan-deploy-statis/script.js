// Tahun di footer selalu mengikuti tahun sekarang.
document.getElementById("tahun").textContent = new Date().getFullYear();

// Bagian halaman muncul halus saat digulir sampai terlihat.
const pengamat = new IntersectionObserver(
  function (entri) {
    entri.forEach(function (item) {
      if (item.isIntersecting) {
        item.target.classList.add("tampil");
        pengamat.unobserve(item.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(function (el) {
  pengamat.observe(el);
});

// Tombol untuk menyalin alamat portofolio ini.
const tombolSalin = document.getElementById("salin-link");
const hasilSalin = document.getElementById("hasil-salin");

tombolSalin.addEventListener("click", function () {
  const alamat = window.location.href;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(alamat).then(
      function () {
        hasilSalin.textContent = "Link tersalin. Tinggal tempel di mana saja.";
      },
      function () {
        hasilSalin.textContent = alamat;
      }
    );
  } else {
    hasilSalin.textContent = alamat;
  }
});
