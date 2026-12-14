// Langkah 1 : Ambil elemen HTML yang akan dipakai
// ==========================================================================
const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");
const tombolKembali = document.getElementById("tombolKembali");

const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");

// Data paket wisata (key harus sama persis dengan value di <option>)
const dataPaket = {
  "Bali Escape": { durasi: "3 Hari 2 Malam", malam: 2, harga: 2450000 },
  "Bromo Sunrise Trip": { durasi: "2 Hari 1 Malam", malam: 1, harga: 1350000 },
  "Raja Ampat Discovery": { durasi: "4 Hari 3 Malam", malam: 3, harga: 5750000 },
  "Labuan Bajo Explorer": { durasi: "3 Hari 2 Malam", malam: 2, harga: 3950000 },
};

// Langkah 2 : formatting
// ==========================================================================
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Langkah 3 : perintah saat form di-submit
// ==========================================================================
formBooking.addEventListener("submit", function (event) {
  event.preventDefault();

  // Ambil isi setiap input
  const nama = inputNama.value.trim();
  const paket = inputPaket.value;
  const jumlahInput = inputJumlah.value;
  const berangkat = inputBerangkat.value;

  // Siapkan tanggal SEBELUM validasi (karena dipakai di validasi)
  // "T00:00:00" membuat tanggal dibaca sebagai waktu lokal, bukan UTC
  const tglBerangkat = new Date(berangkat + "T00:00:00");
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);

  const jumlah = Number(jumlahInput);
  const daftarError = [];
  pesanError.classList.add("d-none");

  // 1. Nama
  if (nama === "") {
    daftarError.push("Nama pemesan wajib diisi !");
  } else if (nama.length < 3) {
    daftarError.push("Nama pemesan minimal 3 karakter !");
  }

  // 2. Paket
  if (paket === "") {
    daftarError.push("Paket wisata wajib dipilih !");
  }

  // 3. Jumlah orang
  if (jumlahInput === "") {
    daftarError.push("Jumlah orang wajib diisi !");
  } else if (jumlah < 1) {
    daftarError.push("Jumlah orang minimal 1 !");
  } else if (jumlah > 20) {
    daftarError.push("Jumlah orang maksimal 20 !");
  }

  // 4. Tanggal berangkat
  if (berangkat === "") {
    daftarError.push("Tanggal berangkat wajib diisi !");
  } else if (tglBerangkat < hariIni) {
    daftarError.push("Tanggal berangkat tidak boleh sebelum hari ini.");
  }

  // Jika ada error, tampilkan dan berhenti
  if (daftarError.length > 0) {
    pesanError.innerHTML = daftarError.join("<br>");
    pesanError.classList.remove("d-none");
    return;
  }

  // Langkah 4 : hitung dan tampilkan invoice
  // ========================================================================
  const detail = dataPaket[paket];
  const total = detail.harga * jumlah;

  document.getElementById("outNama").textContent = nama;
  document.getElementById("outPaket").textContent = paket;
  document.getElementById("outBerangkat").textContent = formatTanggal(tglBerangkat);
  document.getElementById("outDurasi").textContent = detail.durasi;
  document.getElementById("outPeserta").textContent = jumlah + " orang";
  document.getElementById("outHarga").textContent = formatRupiah(detail.harga);
  document.getElementById("outTotal").textContent = formatRupiah(total);

  bagianForm.classList.add("d-none");
  bagianInvoice.classList.remove("d-none");
});

// Langkah 5 : tombol "Booking Lagi"
// ==========================================================================
tombolKembali.addEventListener("click", function () {
  formBooking.reset();
  pesanError.classList.add("d-none");
  bagianInvoice.classList.add("d-none");
  bagianForm.classList.remove("d-none");
});