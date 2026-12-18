// ===== ELVORA: seluruh logika aplikasi =====
// Produk tidak ditulis di sini: admin menambahkannya lewat admin.html, lalu tersimpan di localStorage.
let PRODUK = [];
try { PRODUK = JSON.parse(localStorage.getItem("produk")) || []; } catch (e) {}
const ikonKategori = {
  fashion: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4 4 6 2.5 11l4 1.5L8 9v11h8V9l1.5 3.5 4-1.5L20 6l-4-2-2 2h-4L8 4Z"/></svg>',
  elektronik: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M8 11h8M8 15h5"/></svg>',
  rumah: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8v9H3v-9Z"/><path d="M9 20v-6h6v6M3 11h18"/></svg>',
  kecantikan: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6v3H9zM8 6h8l1 15H7L8 6Z"/><path d="M10 10h4M10 14h4"/></svg>',
  gaya: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M12 2v3"/></svg>',
  olahraga: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 15 6-6 4 4 3-3 5 5-6 6H9l-6-6Z"/><path d="m9 9 3-3 4 4M3 15l6 6"/></svg>',
  bayi: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V5a3 3 0 0 1 6 0v3M9 13h.01M15 13h.01M10 16c1.2 1 2.8 1 4 0"/></svg>',
  dapur: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v9H4zM2 7h20M7 7V4h10v3M8 13v3M12 13v3M16 13v3"/></svg>',
  buku: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4z"/><path d="M20 4h-3a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h3z"/></svg>',
  otomotif: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 11 2-5h10l2 5 2 2v5H3v-5l2-2Z"/><path d="M7 11h10M6 18v2M18 18v2"/><circle cx="7" cy="15" r="1"/><circle cx="17" cy="15" r="1"/></svg>',
  hewan: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10 5 5l5 2h4l5-2-2 5c2 1.5 3 3.5 3 6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4c0-2.5 1-4.5 3-6Z"/><path d="M9 14h.01M15 14h.01M10 17h4"/></svg>',
  harian: '<svg class="ik-kategori" width="24" height="24" style="width:1.5em;height:1.5em;vertical-align:middle;flex-shrink:0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.5 11h10L20 8H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>'
};

const KATEGORI = [
  ['Fashion & Aksesori', ikonKategori.fashion],
  ['Elektronik', ikonKategori.elektronik],
  ['Rumah & Dekorasi', ikonKategori.rumah],
  ['Kecantikan & Perawatan', ikonKategori.kecantikan],
  ['Gaya Hidup', ikonKategori.gaya],
  ['Olahraga & Outdoor', ikonKategori.olahraga],
  ['Ibu & Bayi', ikonKategori.bayi],
  ['Dapur & Peralatan Masak', ikonKategori.dapur],
  ['Buku & Alat Tulis', ikonKategori.buku],
  ['Otomotif', ikonKategori.otomotif],
  ['Hewan Peliharaan', ikonKategori.hewan],
  ['Kebutuhan Sehari-hari', ikonKategori.harian]
];

// ===== Fungsi yang dipakai di semua halaman =====

// Ambil & simpan data di localStorage (localStorage hanya menyimpan teks, jadi pakai JSON)
function ambil(kunci, bawaan) {
  try { return JSON.parse(localStorage.getItem(kunci)) ?? bawaan; } catch (e) { return bawaan; }
}
function simpan(kunci, nilai) { localStorage.setItem(kunci, JSON.stringify(nilai)); }

function rupiah(angka) { return "Rp" + angka.toLocaleString("id-ID"); }

// Mengamankan teks ketikan admin supaya tidak terbaca sebagai kode HTML
function aman(teks) {
  return String(teks).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

// Membuat HTML satu kartu produk
function kartuProduk(p) {
  const suka = ambil("wishlist", []).includes(p.id);
  return `<article class="kartu">
    <div class="foto"><img src="${aman(p.gambar)}" alt="${aman(p.nama)}">
      <button class="hati ${suka ? "suka" : ""}" data-suka="${p.id}" aria-label="Wishlist">${suka ? "♥" : "♡"}</button>
    </div>
    <small>${aman(p.kategori)}</small>
    <a class="nama" href="detail.html?id=${p.id}">${aman(p.nama)}</a>
    <span class="bintang">${p.ulasan ? `<i>★</i> ${p.rating.toLocaleString("id-ID")} (${p.ulasan.toLocaleString("id-ID")} ulasan)` : "Belum ada ulasan"}</span>
    <span class="harga">${rupiah(p.harga)}</span>
    <button class="btn" data-beli="${p.id}">+ Keranjang</button>
  </article>`;
}

function pesan(teks) {
  const t = document.querySelector(".toast");
  t.textContent = teks;
  t.classList.add("muncul");
  clearTimeout(t._waktu);
  t._waktu = setTimeout(() => t.classList.remove("muncul"), 1800);
}

function perbaruiBadge() {
  const isi = ambil("keranjang", []).filter(i => PRODUK.some(p => p.id === i.id));
  document.querySelector("#badgeKeranjang").textContent = isi.reduce((total, i) => total + i.jumlah, 0);
}

// ===== Navbar & footer dibuat sekali di sini, lalu dipasang ke semua halaman =====
const halamanIni = document.body.dataset.halaman;
const MENU = [["index.html","Beranda"],["produk.html","Produk"],["kategori.html","Kategori"],["tentang.html","Tentang Kami"],["kontak.html","Kontak Kami"]];
const LOGO = `<a class="logo" href="index.html"><span><img src="assets/logo.png" alt="" onerror="this.replaceWith('E')"></span>ELVORA</a>`;
const svg = d => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

document.body.insertAdjacentHTML("afterbegin", `<header class="nav"><div class="dalam">
  <button class="burger" aria-label="Menu">☰</button>${LOGO}
  <nav class="menu">${MENU.map(([u,n]) => `<a href="${u}" class="${n === halamanIni ? "aktif" : ""}">${n}</a>`).join("")}</nav>
  <div class="ikon">
    <button id="tombolCari" aria-label="Cari">${svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>')}</button>
    <button id="tombolNotif" aria-label="Notifikasi">${svg('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10 21h4"/>')}<span class="badge" id="badgeNotif"></span></button>
    <button id="tombolAkun" aria-label="Akun">${svg('<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>')}</button>
    <button id="tombolKeranjang" aria-label="Keranjang">${svg('<path d="M3 4h2l2.5 11h10l2.5-8H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>')}<span class="badge" id="badgeKeranjang">0</span></button>
  </div>
  <div class="notif"></div>
  <form class="cari" action="produk.html"><input name="q" type="search" placeholder="Cari produk..."></form>
</div></header>`);

document.body.insertAdjacentHTML("beforeend", `
<div class="wadah"><div class="news"><span style="display:flex;color:var(--hijau)"><svg class="ik" style="width:30px;height:30px" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7"/></svg></span>
  <div><h3>Dapatkan Info Terbaru</h3><p>Langganan newsletter ELVORA dan jangan lewatkan berbagai penawaran menarik.</p></div>
  <form id="formNews" novalidate><input type="text" placeholder="Masukkan email Anda"><button class="btn isi">Berlangganan</button></form>
</div></div>
<footer class="footer"><div class="wadah">
  <div class="kolom">
    <div>${LOGO}<p>Temukan berbagai kebutuhan Anda dalam satu tempat.</p></div>
    <div><h4>Jelajahi</h4><a href="index.html">Beranda</a><a href="produk.html">Produk</a><a href="kategori.html">Kategori</a></div>
    <div><h4>Layanan</h4><a href="#">Bantuan</a><a href="#">Cara Belanja</a><a href="#">Pengembalian Barang</a><a href="#">Syarat &amp; Ketentuan</a></div>
    <div><h4>Tentang ELVORA</h4><a href="tentang.html">Tentang Kami</a><a href="#">Karier</a><a href="kontak.html">Kontak Kami</a><a href="admin.html">Admin</a></div>
  </div>
  <div class="bawah"><span>© 2026 ELVORA. Seluruh hak cipta dilindungi.</span>
    <div class="bayar">Metode Pembayaran: <b>BCA</b><b>BNI</b><b>BRI</b><b>mandiri</b><b>gopay</b><b>COD</b></div></div>
</div></footer>
<div class="toast" role="status"></div>`);

document.querySelector(".burger").onclick = () => document.querySelector(".menu").classList.toggle("buka");
document.querySelector("#tombolCari").onclick = () => {
  const c = document.querySelector(".cari");
  c.classList.toggle("buka");
  c.querySelector("input").focus();
};
document.querySelector("#tombolAkun").onclick = () => location.href = penggunaAktif() ? "profil.html" : "masuk.html";
document.querySelector("#tombolKeranjang").onclick = () => location.href = "keranjang.html";

// ===== Akun & notifikasi =====
function penggunaAktif() {
  const email = ambil("sesi", null);
  return ambil("akun", []).find(a => a.email === email) || null;
}
function notifSaya() {
  const u = penggunaAktif();
  return u ? ambil("notifikasi", []).filter(n => n.email === u.email) : [];
}
function tambahNotif(judul, isi) {
  simpan("notifikasi", [{ email: penggunaAktif().email, judul, isi, waktu: new Date().toLocaleString("id-ID"), dibaca: false }, ...ambil("notifikasi", [])]);
  tampilkanNotif();
}
function tampilkanNotif() {
  const daftar = notifSaya();
  document.querySelector("#badgeNotif").textContent = daftar.filter(n => !n.dibaca).length || "";
  document.querySelector(".notif").innerHTML = `<div class="atas"><b>Notifikasi</b><button type="button" id="bacaSemua">Tandai semua dibaca</button></div>` +
    (daftar.length ? daftar.map(n => `<div class="item ${n.dibaca ? "" : "baru"}"><b>${aman(n.judul)}</b><br>${aman(n.isi)}<small>${aman(n.waktu)}</small></div>`).join("")
                   : `<div class="item">Belum ada notifikasi.</div>`);
  document.querySelector("#bacaSemua").onclick = () => {
    const email = ambil("sesi", null);
    simpan("notifikasi", ambil("notifikasi", []).map(n => n.email === email ? { ...n, dibaca: true } : n));
    tampilkanNotif();
  };
}
document.querySelector("#tombolNotif").onclick = () => document.querySelector(".notif").classList.toggle("buka");
tampilkanNotif();

// Validasi form newsletter
document.querySelector("#formNews").addEventListener("submit", e => {
  e.preventDefault();
  const input = e.target.querySelector("input");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  input.classList.toggle("salah", !valid);
  if (!valid) return pesan("Masukkan alamat email yang valid");
  input.value = "";
  pesan("Terima kasih sudah berlangganan!");
});

// Satu pendengar klik untuk semua tombol keranjang & wishlist (event delegation)
document.addEventListener("click", e => {
  const beli = e.target.closest("[data-beli]");
  if (beli) {
    const id = Number(beli.dataset.beli);
    const isi = ambil("keranjang", []);
    const ada = isi.find(i => i.id === id);
    if (ada) ada.jumlah++; else isi.push({ id, jumlah: 1 });
    simpan("keranjang", isi);
    perbaruiBadge();
    pesan("Ditambahkan ke keranjang");
  }
  const suka = e.target.closest("[data-suka]");
  if (suka) {
    const id = Number(suka.dataset.suka);
    let daftar = ambil("wishlist", []);
    const sudah = daftar.includes(id);
    daftar = sudah ? daftar.filter(x => x !== id) : [...daftar, id];
    simpan("wishlist", daftar);
    suka.classList.toggle("suka", !sudah);
    suka.textContent = sudah ? "♡" : "♥";
  }
});
perbaruiBadge();
const modul = document.body.dataset.js;
if (modul === "masuk" || modul === "daftar") {
  document.querySelectorAll(".mata").forEach(b => b.onclick = () => {
    const i = b.previousElementSibling;
    i.type = i.type === "password" ? "text" : "password";
  });
}

// ===== Halaman beranda =====
if (modul === "beranda") {
// Tampilkan kategori
document.querySelector("#kategori").innerHTML = KATEGORI.map(([nama, emoji]) =>
  `<a href="produk.html?kategori=${encodeURIComponent(nama)}"><span>${emoji}</span>${nama}</a>`).join("");

// Tab Produk Unggulan
function tampilkan(tab) {
  let data = [...PRODUK];
  if (tab === "terbaru") data.sort((a, b) => b.id - a.id);
  if (tab === "terlaris") data.sort((a, b) => b.ulasan - a.ulasan);
  document.querySelector("#unggulan").innerHTML = data.length ? data.slice(0, 4).map(kartuProduk).join("") : `<p class="kosong">Belum ada produk.</p>`;
}
document.querySelectorAll(".tab button").forEach(tombol => {
  tombol.onclick = () => {
    document.querySelector(".tab .aktif").classList.remove("aktif");
    tombol.classList.add("aktif");
    tampilkan(tombol.dataset.tab);
  };
});
tampilkan("semua");


// Slider banner hero
(function () {
  const banner = document.querySelector(".banner");
  if (!banner) return;

  // Isi gambar kategori di sini (opsional). Kalau kosong, dipakai emoji.
  const GAMBAR_KATEGORI = {
    // "Fashion & Aksesori": "gambar/fashion.jpg",
  };

  const kartu = ([nama, emoji]) => {
    const jumlah = PRODUK.filter(p => p.kategori === nama).length;
    const img = GAMBAR_KATEGORI[nama];
    return `<a href="produk.html?kategori=${encodeURIComponent(nama)}">
      <div class="foto">${img ? `<img src="${img}" alt="${nama}">` : `<span class="emoji">${emoji}</span>`}</div>
      <h3>${nama}</h3><small>${jumlah.toLocaleString("id-ID")} Produk</small></a>`;
  };

  const slide = [banner.innerHTML];
  const lain = KATEGORI.filter(k => !/Elektronik|Rumah/.test(k[0]));
  for (let i = 0; i < 3; i++) {
    const pasang = lain.slice(i * 2, i * 2 + 2);
    if (pasang.length === 2) slide.push(pasang.map(kartu).join(""));
  }
  if (slide.length < 2) return;

  const titik = document.createElement("div");
  titik.className = "titik";
  titik.innerHTML = slide.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join("");
  banner.after(titik);
  const tombol = [...titik.children];

  let sekarang = 0, timer;
  function pindah(i) {
    banner.classList.add("pudar");
    setTimeout(() => {
      sekarang = i;
      banner.innerHTML = slide[i];
      tombol.forEach((t, n) => t.classList.toggle("aktif", n === i));
      banner.classList.remove("pudar");
    }, 350);
  }
  function mulai() {
    clearInterval(timer);
    timer = setInterval(() => pindah((sekarang + 1) % slide.length), 4000);
  }
  tombol.forEach((t, i) => t.onclick = () => { if (i !== sekarang) pindah(i); mulai(); });
  banner.onmouseenter = () => clearInterval(timer);
  banner.onmouseleave = mulai;

  tombol[0].classList.add("aktif");
  mulai();
})();


// Avatar pengulas di rating hero
(function () {
  const rating = document.querySelector(".hero .rating");
  if (!rating) return;

  // Isi path foto (maksimal 4). Path dihitung dari lokasi file HTML, bukan file JS.
  const FOTO = [
    "gambar/gambar1.png",
    "gambar/gambar2.png",
    "gambar/gambar3.png",
    "gambar/gambar4.png",
  ];

  const IKON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>`;

  const grup = document.createElement("div");
  grup.className = "ava-grup";

  for (let i = 0; i < 4; i++) {
    if (FOTO[i]) {
      const img = document.createElement("img");
      img.alt = "";
      img.src = encodeURI(FOTO[i]);
      img.onerror = () => {
        console.warn("Foto tidak ditemukan:", img.src);
        const span = document.createElement("span");
        span.innerHTML = IKON;
        img.replaceWith(span);
      };
      grup.appendChild(img);
    } else {
      const span = document.createElement("span");
      span.innerHTML = IKON;
      grup.appendChild(span);
    }
  }

  const plus = document.createElement("span");
  plus.className = "plus";
  plus.textContent = "+";
  grup.appendChild(plus);

  const teks = document.createElement("div");
  while (rating.firstChild) teks.appendChild(rating.firstChild);

  const baris = document.createElement("div");
  baris.className = "rating-baris";
  baris.append(grup, teks);
  rating.appendChild(baris);
})();
}

// ===== Halaman produk =====
if (modul === "produk") {
// Pencarian real-time, filter, dan pengurutan produk
const form = document.querySelector("#filter");
const cari = document.querySelector("#kata");
const urut = document.querySelector("#urut");
const harga = document.querySelector("#harga");
const url = new URLSearchParams(location.search);

document.querySelector("#pilihanKategori").insertAdjacentHTML("beforeend", KATEGORI.map(([nama]) =>
  `<label><input type="checkbox" value="${nama}" ${url.get("kategori") === nama ? "checked" : ""}>${nama}</label>`).join(""));
cari.value = url.get("q") || "";

function tampilkan() {
  const dipilih = [...form.querySelectorAll("#pilihanKategori input:checked")].map(c => c.value);
  const rating = Number(form.querySelector("input[name=rating]:checked").value);
  const kata = cari.value.trim().toLowerCase();
  document.querySelector("#nilaiHarga").textContent = "Rp0 – " + rupiah(Number(harga.value));

  const hasil = PRODUK.filter(p =>
    (!dipilih.length || dipilih.includes(p.kategori)) &&
    p.harga <= Number(harga.value) && p.rating >= rating &&
    p.nama.toLowerCase().includes(kata));

  const cara = { terbaru:(a,b) => b.id-a.id, murah:(a,b) => a.harga-b.harga, mahal:(a,b) => b.harga-a.harga, rating:(a,b) => b.rating-a.rating };
  hasil.sort(cara[urut.value]);

  document.querySelector("#jumlah").textContent = `Menampilkan ${hasil.length} dari ${PRODUK.length} produk`;
  document.querySelector("#daftar").innerHTML = hasil.length
    ? hasil.map(kartuProduk).join("") : `<p class="kosong">${PRODUK.length ? "Produk tidak ditemukan." : "Belum ada produk."}</p>`;
}
form.addEventListener("input", tampilkan);
cari.addEventListener("input", tampilkan);
urut.addEventListener("change", tampilkan);
tampilkan();
}

// ===== Halaman kategori =====
if (modul === "kategori") {
// Tampilkan semua kategori beserta jumlah produknya
document.querySelector("#semuaKategori").innerHTML = KATEGORI.map(([nama, emoji]) => {
  const jumlah = PRODUK.filter(p => p.kategori === nama).length;
  return `<a href="produk.html?kategori=${encodeURIComponent(nama)}"><span>${emoji}</span>${nama}<small>${jumlah} produk</small></a>`;
}).join("");
}

// ===== Halaman detail =====
if (modul === "detail") {
// Halaman detail: produk dipilih berdasarkan ?id= di alamat halaman
const id = Number(new URLSearchParams(location.search).get("id"));
const p = PRODUK.find(x => x.id === id);
const wadah = document.querySelector("#detail");

if (!p) {
  wadah.innerHTML = `<div class="segera"><h1>Produk tidak ditemukan</h1><a class="btn isi" href="produk.html">Lihat semua produk</a></div>`;
} else {
  const serupa = PRODUK.filter(x => x.kategori === p.kategori && x.id !== p.id).slice(0, 4);
  wadah.innerHTML = `
  <div class="dua detail">
    <div class="foto"><img src="${aman(p.gambar)}" alt="${aman(p.nama)}"></div>
    <div>
      <small>Beranda › Produk › ${aman(p.kategori)}</small>
      <h2>${aman(p.nama)}</h2>
      <small>Belum ada ulasan</small>
      <div class="harga">${rupiah(p.harga)}</div>
      <p>${aman(p.deskripsi || "Belum ada deskripsi produk.")}</p>
      <div class="aksi"><b style="align-self:center">Jumlah:</b>
        <div class="jumlah"><button id="kurang">−</button><b id="qty">1</b><button id="tambah">+</button></div></div>
      <div class="aksi"><button class="btn" id="keKeranjang">+ Keranjang</button><button class="btn isi" id="beli">Beli Sekarang</button></div>
    </div>
  </div>
  <div class="unggul" style="padding:10px 0">
    <div><i>🚚</i><span><b>Gratis Ongkir</b><small>Min. belanja Rp200.000</small></span></div>
    <div><i>🛡️</i><span><b>Jaminan Produk</b><small>100% Original</small></span></div>
    <div><i>🔄</i><span><b>Pengembalian Barang</b><small>Maks. 7 hari</small></span></div>
    <div><i>🎧</i><span><b>Layanan Pelanggan</b><small>Siap membantu Anda</small></span></div>
  </div>
  ${serupa.length ? `<div class="seksi"><h2>Produk Serupa</h2><div class="grid">${serupa.map(kartuProduk).join("")}</div></div>` : ""}`;

  let qty = 1;
  const ubah = n => { qty = Math.max(1, qty + n); document.querySelector("#qty").textContent = qty; };
  const masukkan = () => {
    const isi = ambil("keranjang", []);
    const ada = isi.find(i => i.id === id);
    if (ada) ada.jumlah += qty; else isi.push({ id, jumlah: qty });
    simpan("keranjang", isi);
    perbaruiBadge();
  };
  document.querySelector("#kurang").onclick = () => ubah(-1);
  document.querySelector("#tambah").onclick = () => ubah(1);
  document.querySelector("#keKeranjang").onclick = () => { masukkan(); pesan("Ditambahkan ke keranjang"); };
  document.querySelector("#beli").onclick = () => { masukkan(); location.href = "keranjang.html"; };
}
}

// ===== Halaman keranjang =====
if (modul === "keranjang") {
// Halaman keranjang: ubah jumlah, hapus barang, hitung total
function keranjangValid() {
  return ambil("keranjang", []).filter(i => PRODUK.some(p => p.id === i.id));
}
function tampilkan() {
  const isi = keranjangValid();
  let subtotal = 0;
  document.querySelector("#isiKeranjang").innerHTML = isi.length ? isi.map(i => {
    const p = PRODUK.find(x => x.id === i.id);
    subtotal += p.harga * i.jumlah;
    return `<div class="baris"><img src="${aman(p.gambar)}" alt="">
      <div><b>${aman(p.nama)}</b><small>${rupiah(p.harga)}</small>
        <span class="jumlah"><button data-id="${p.id}" data-aksi="-1">−</button><b>${i.jumlah}</b><button data-id="${p.id}" data-aksi="1">+</button></span></div>
      <button class="btn" data-id="${p.id}" data-aksi="hapus">Hapus</button></div>`;
  }).join("") : `<p class="kosong">Keranjang masih kosong.</p>`;
  const ongkir = !isi.length || subtotal >= 200000 ? 0 : 15000;
  document.querySelector("#ringkasan").innerHTML = `<h3>Ringkasan Belanja</h3>
    <div class="total"><span>Subtotal</span><b>${rupiah(subtotal)}</b></div>
    <div class="total"><span>Ongkos kirim</span><b>${rupiah(ongkir)}</b></div>
    <div class="total"><span>Total</span><b>${rupiah(subtotal + ongkir)}</b></div>
    ${isi.length ? `<a class="btn isi" href="checkout.html">Lanjut ke Checkout</a>` : `<a class="btn isi" href="produk.html">Mulai belanja</a>`}`;
  perbaruiBadge();
}
document.querySelector("#isiKeranjang").addEventListener("click", e => {
  const b = e.target.closest("[data-aksi]");
  if (!b) return;
  let isi = keranjangValid();
  const id = Number(b.dataset.id);
  if (b.dataset.aksi === "hapus") isi = isi.filter(i => i.id !== id);
  else { const i = isi.find(x => x.id === id); i.jumlah = Math.max(1, i.jumlah + Number(b.dataset.aksi)); }
  simpan("keranjang", isi);
  tampilkan();
});
tampilkan();
}

// ===== Halaman checkout =====
if (modul === "checkout") {
// Checkout: harus login, validasi form, lalu simpan pesanan
const user = penggunaAktif();
const isi = ambil("keranjang", []).filter(i => PRODUK.some(p => p.id === i.id));
if (!user) location.replace("masuk.html?lanjut=checkout.html");
else if (!isi.length) location.replace("keranjang.html");
else {
  const barang = isi.map(i => { const p = PRODUK.find(x => x.id === i.id); return { nama: p.nama, harga: p.harga, jumlah: i.jumlah }; });
  const subtotal = barang.reduce((t, b) => t + b.harga * b.jumlah, 0);
  const ongkir = subtotal >= 200000 ? 0 : 15000;
  document.querySelector("#ringkasan").innerHTML = `<h3>Pesanan Anda</h3>
    ${barang.map(b => `<div class="total"><span>${aman(b.nama)} × ${b.jumlah}</span><b>${rupiah(b.harga * b.jumlah)}</b></div>`).join("")}
    <div class="total"><span>Ongkos kirim</span><b>${rupiah(ongkir)}</b></div>
    <div class="total"><span>Total</span><b>${rupiah(subtotal + ongkir)}</b></div>`;

  const form = document.querySelector("#formCheckout");
  form.elements.nama.value = user.nama;
  form.elements.hp.value = user.hp || "";
  form.elements.alamat.value = user.alamat || "";
  const aturan = {
    nama: v => v.length >= 2 ? "" : "Nama penerima wajib diisi",
    hp: v => /^08\d{8,12}$/.test(v) ? "" : "Nomor HP harus diawali 08 dan berupa angka (10-14 digit)",
    alamat: v => v.length >= 10 ? "" : "Alamat minimal 10 karakter",
    bayar: v => v ? "" : "Pilih metode pembayaran"
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = {}; let valid = true;
    for (const k in aturan) {
      const input = form.elements[k];
      data[k] = input.value.trim();
      const salah = aturan[k](data[k]);
      input.nextElementSibling.textContent = salah;
      if (salah) valid = false;
    }
    if (!valid) return;
    const id = "ELV-" + Date.now();
    simpan("pesanan", [{ id, email: user.email, ...data, barang, total: subtotal + ongkir, status: "Diproses", tanggal: new Date().toLocaleDateString("id-ID") }, ...ambil("pesanan", [])]);
    simpan("keranjang", []);
    tambahNotif("Pesanan Berhasil Dibuat", `Pesanan ${id} telah dibuat.`);
    location.href = "sukses.html?id=" + id;
  });
}
}

// ===== Halaman sukses =====
if (modul === "sukses") {
document.querySelector("#nomor").textContent = new URLSearchParams(location.search).get("id") || "-";
}

// ===== Halaman pesanan =====
if (modul === "pesanan") {
// Riwayat pesanan milik pengguna yang sedang login
const user = penggunaAktif();
if (!user) location.replace("masuk.html?lanjut=pesanan.html");
const wadah = document.querySelector("#daftarPesanan");
function tampilkan() {
  const daftar = ambil("pesanan", []).filter(o => o.email === user.email);
  wadah.innerHTML = daftar.length ? daftar.map(o => `<div class="pesanan">
    <div class="total"><b>${aman(o.id)}</b><span class="label">${aman(o.status)}</span></div>
    <small>${aman(o.tanggal)} · ${aman(o.bayar)} · ${aman(o.alamat)}</small>
    ${o.barang.map(b => `<div>${aman(b.nama)} × ${b.jumlah}</div>`).join("")}
    <div class="total"><span>Total</span><b>${rupiah(o.total)}</b></div>
    ${o.status === "Diproses" ? `<div><button class="btn" data-batal="${aman(o.id)}">Batalkan pesanan</button></div>` : ""}
  </div>`).join("") : `<p class="kosong">Belum ada pesanan.</p>`;
}
wadah.addEventListener("click", e => {
  const b = e.target.closest("[data-batal]");
  if (!b || !confirm("Batalkan pesanan ini?")) return;
  simpan("pesanan", ambil("pesanan", []).map(o => o.id === b.dataset.batal ? { ...o, status: "Dibatalkan" } : o));
  tambahNotif("Pesanan Dibatalkan", `Pesanan ${b.dataset.batal} telah dibatalkan.`);
  tampilkan();
});
if (user) tampilkan();
}

// ===== Halaman profil =====
if (modul === "profil") {
// Halaman profil: ubah data diri dan logout
const user = penggunaAktif();
if (!user) location.replace("masuk.html");
else {
  const form = document.querySelector("#formProfil");
  for (const k of ["nama", "email", "hp", "alamat"]) form.elements[k].value = user[k] || "";
  form.addEventListener("submit", e => {
    e.preventDefault();
    const error = form.querySelector(".error");
    const nama = form.elements.nama.value.trim(), hp = form.elements.hp.value.trim();
    if (nama.length < 2) return error.textContent = "Nama minimal 2 huruf";
    if (hp && !/^08\d{8,12}$/.test(hp)) return error.textContent = "Nomor HP harus diawali 08 dan berupa angka";
    error.textContent = "";
    simpan("akun", ambil("akun", []).map(a => a.email === user.email ? { ...a, nama, hp, alamat: form.elements.alamat.value.trim() } : a));
    pesan("Profil disimpan");
  });
  document.querySelector("#keluar").onclick = () => { localStorage.removeItem("sesi"); location.href = "index.html"; };
}
}

// ===== Halaman wishlist =====
if (modul === "wishlist") {
// Tampilkan produk yang ditandai hati
function tampilkan() {
  const daftar = PRODUK.filter(p => ambil("wishlist", []).includes(p.id));
  document.querySelector("#daftarSuka").innerHTML = daftar.length ? daftar.map(kartuProduk).join("") : `<p class="kosong">Wishlist masih kosong.</p>`;
}
document.addEventListener("click", e => { if (e.target.closest("[data-suka]")) setTimeout(tampilkan); });
tampilkan();
}

// ===== Halaman kontak =====
if (modul === "kontak") {
// Validasi form kontak, lalu simpan pesan ke localStorage
const formKontak = document.querySelector("#formKontak");
const aturan = {
  nama: v => v.length >= 2 ? "" : "Nama minimal 2 huruf",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Format email belum benar",
  pesan: v => v.length >= 10 ? "" : "Pesan minimal 10 karakter"
};
formKontak.addEventListener("submit", e => {
  e.preventDefault();
  const data = {};
  let valid = true;
  for (const nama in aturan) {
    const input = formKontak.elements[nama];
    data[nama] = input.value.trim();
    const salah = aturan[nama](data[nama]);
    input.nextElementSibling.textContent = salah;
    if (salah) valid = false;
  }
  if (!valid) return;
  simpan("pesanKontak", [...ambil("pesanKontak", []), data]);
  formKontak.reset();
  pesan("Pesan berhasil dikirim");
});
}

// ===== Halaman masuk =====
if (modul === "masuk") {
// Login simulasi untuk admin dan pembeli
const ADMIN = { email: "admin@elvora.com", sandi: "admin123" };

// Kalau admin sudah login, langsung ke halaman admin
if (ambil("admin", false)) location.replace("admin.html");

const form = document.querySelector("#formMasuk");
form.addEventListener("submit", e => {
  e.preventDefault();
  const email = form.elements.email.value.trim().toLowerCase();
  const sandi = form.elements.sandi.value;
  const error = form.querySelector(".error");
  if (!email || !sandi) return error.textContent = "Email dan kata sandi wajib diisi";

  // 1. Cek dulu apakah ini admin
  if (email === ADMIN.email && sandi === ADMIN.sandi) {
    localStorage.removeItem("sesi");
    simpan("admin", true);
    location.href = "admin.html";
    return;
  }

  // 2. Kalau bukan admin, cocokkan dengan akun pembeli
  if (!ambil("akun", []).some(a => a.email === email && a.sandi === sandi)) return error.textContent = "Email atau kata sandi salah";
  simpan("sesi", email);
  const lanjut = new URLSearchParams(location.search).get("lanjut");
  location.href = ["checkout.html", "pesanan.html"].includes(lanjut) ? lanjut : "index.html";
});

// Pesan untuk pengguna yang baru selesai mendaftar
if (new URLSearchParams(location.search).get("terdaftar")) pesan("Pendaftaran berhasil, silakan masuk");
form.querySelector(".lupa")?.addEventListener("click", () => pesan("Reset kata sandi belum tersedia di versi simulasi"));
}

// ===== Halaman daftar =====
if (modul === "daftar") {
// Pendaftaran simulasi. Catatan: di web asli, kata sandi harus diproses di server, bukan localStorage.
const form = document.querySelector("#formDaftar");
form.addEventListener("submit", e => {
  e.preventDefault();
  const f = form.elements;
  const email = f.email.value.trim().toLowerCase();
  const akun = ambil("akun", []);
  const cek = {
    nama: f.nama.value.trim().length >= 2 ? "" : "Nama minimal 2 huruf",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Format email belum benar" : akun.some(a => a.email === email) ? "Email sudah terdaftar" : "",
    sandi: f.sandi.value.length >= 8 ? "" : "Kata sandi minimal 8 karakter",
    ulang: f.ulang.value === f.sandi.value ? "" : "Kata sandi tidak sama"
  };
  for (const k in cek) f[k].closest(".isian").querySelector(".error").textContent = cek[k];
  cek.setuju = f.setuju.checked ? "" : "Centang persetujuan terlebih dahulu";
  document.querySelector("#errSetuju").textContent = cek.setuju;
  if (Object.values(cek).some(Boolean)) return;
  simpan("akun", [...akun, { nama: f.nama.value.trim(), email, sandi: f.sandi.value }]);
  simpan("sesi", email);
  location.href = "index.html";
});
}

// ===== Halaman admin =====
if (modul === "admin") {
// Halaman ini khusus admin: kalau belum login sebagai admin, lempar ke halaman Masuk
if (!ambil("admin", false)) location.replace("masuk.html");

// Halaman admin: tambah & hapus produk (disimpan di localStorage)
const formProduk = document.querySelector("#formProduk");
const daftarAdmin = document.querySelector("#daftarAdmin");
const error = formProduk.querySelector(".error");
formProduk.elements.kategori.innerHTML = `<option value="">Pilih kategori</option>` +
  KATEGORI.map(([nama]) => `<option>${nama}</option>`).join("");

// Perkecil foto dulu, karena localStorage hanya muat sekitar 5 MB
async function kecilkan(file) {
  const bmp = await createImageBitmap(file);
  const skala = Math.min(1, 500 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = bmp.width * skala; c.height = bmp.height * skala;
  const k = c.getContext("2d");
  k.fillStyle = "#f4f5f4"; k.fillRect(0, 0, c.width, c.height);
  k.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.8);
}

function tampilkan() {
  daftarAdmin.innerHTML = PRODUK.length ? PRODUK.map(p => `<div class="baris">
    <img src="${aman(p.gambar)}" alt="">
    <div><b>${aman(p.nama)}</b><small>${aman(p.kategori)} · ${rupiah(p.harga)}</small></div>
    <button class="btn" data-hapus="${p.id}">Hapus</button></div>`).join("")
    : `<p class="kosong">Belum ada produk.</p>`;
}

formProduk.addEventListener("submit", async e => {
  e.preventDefault();
  error.textContent = "";
  const f = formProduk.elements;
  if (!f.nama.value.trim()) return error.textContent = "Nama produk wajib diisi";
  let gambar;
  try { gambar = await kecilkan(f.foto.files[0]); }
  catch (x) { return error.textContent = "File itu bukan gambar yang bisa dibaca"; }
  const baru = { id: Date.now(), nama: f.nama.value.trim(), kategori: f.kategori.value,
                 harga: Number(f.harga.value), rating: 0, ulasan: 0, gambar,
                 deskripsi: f.deskripsi.value.trim() };
  try { simpan("produk", [...PRODUK, baru]); }
  catch (x) { return error.textContent = "Penyimpanan browser penuh, hapus beberapa produk dulu"; }
  PRODUK.push(baru);
  formProduk.reset();
  tampilkan();
  dasbor();
  pesan("Produk ditambahkan");
});

daftarAdmin.addEventListener("click", e => {
  const b = e.target.closest("[data-hapus]");
  if (!b || !confirm("Hapus produk ini?")) return;
  const id = Number(b.dataset.hapus);
  PRODUK = PRODUK.filter(p => p.id !== id);
  simpan("produk", PRODUK);
  // produk yang dihapus ikut hilang dari keranjang dan wishlist
  simpan("keranjang", ambil("keranjang", []).filter(i => i.id !== id));
  simpan("wishlist", ambil("wishlist", []).filter(x => x !== id));
  perbaruiBadge();
  tampilkan();
  dasbor();
});
tampilkan();
// ----- Dashboard -----
const $ = s => document.querySelector(s);
const WARNA = { Diproses: "#f5c542", Dikirim: "#6fb1e0", Selesai: "#2e9e44", Dibatalkan: "#c9cdc9" };
const kosong = `<p class="kosong">Belum ada data.</p>`;
const tabel = (kepala, baris) => baris.length ? `<div class="gulir"><table><tr>${kepala.map(k => `<th>${k}</th>`).join("")}</tr>${baris.map(b => `<tr>${b.map(s => `<td>${s}</td>`).join("")}</tr>`).join("")}</table></div>` : kosong;

function dasbor() {
  const pesanan = ambil("pesanan", []), akun = ambil("akun", []);
  const sah = pesanan.filter(o => o.status !== "Dibatalkan");
  const hari = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  const jumlah = hari.map(d => pesanan.filter(o => o.tanggal === d.toLocaleDateString("id-ID")).length);
  $("#statistik").innerHTML = [['<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/></svg>', "Total Produk", PRODUK.length], ['<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/><path d="M3 4h2l2.5 11h10l2.5-8H6"/></svg>', "Pesanan Hari Ini", jumlah[6]], ['<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 010 8M18 15c3 .5 4 3 4 6"/></svg>', "Total Pengguna", akun.length], ['<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z"/><circle cx="12" cy="12" r="3"/></svg>', "Total Pendapatan", rupiah(sah.reduce((t, o) => t + o.total, 0))]]
    .map(([i, n, v]) => `<article class="panel"><span>${i}</span><p>${n}<b>${v.toLocaleString("id-ID")}</b></p></article>`).join("");

  const maks = Math.max(5, ...jumlah);
  const titik = jumlah.map((n, i) => [35 + i * 60, 150 - n / maks * 130]);
  $("#grafik").innerHTML = `<svg viewBox="0 0 420 180" role="img" aria-label="Jumlah pesanan 7 hari terakhir">
    <text x="0" y="24">${maks}</text><text x="0" y="154">0</text>
    <polygon points="35,150 ${titik.join(" ")} 395,150" fill="#2e9e4422"/>
    <polyline points="${titik.join(" ")}" fill="none" stroke="#2e9e44" stroke-width="3"/>
    ${titik.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="#2e9e44"><title>${jumlah[i]} pesanan</title></circle><text x="${x}" y="172" text-anchor="middle">${hari[i].toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</text>`).join("")}</svg>`;

  $("#terbaru").innerHTML = pesanan.slice(0, 3).map(o => `<div class="brs"><p><b>#${aman(o.id)}</b><small>${aman(o.barang[0].nama)}</small></p><span class="status ${aman(o.status)}">${aman(o.status)}</span></div>`).join("") || kosong;

  const jual = {};
  sah.forEach(o => o.barang.forEach(b => { jual[b.nama] ??= [0, 0]; jual[b.nama][0] += b.jumlah; jual[b.nama][1] += b.jumlah * b.harga; }));
  const laris = Object.entries(jual).sort((a, b) => b[1][0] - a[1][0]);
  $("#laris").innerHTML = laris.slice(0, 3).map(([n, [q]], i) => `<div class="brs"><i>${i + 1}</i><p><b>${aman(n)}</b><small>Terjual ${q} unit</small></p></div>`).join("") || kosong;

  let awal = 0;
  const hitung = Object.keys(WARNA).map(s => [s, pesanan.filter(o => o.status === s).length]);
  const potong = hitung.map(([s, n]) => `${WARNA[s]} ${awal}% ${awal += n / (pesanan.length || 1) * 100}%`);
  $("#ringkas").innerHTML = `<div class="donat-wadah"><div class="donat" style="background:conic-gradient(${potong},#eee 0)"><p><b>${pesanan.length}</b>Pesanan</p></div>
    <ul>${hitung.map(([s, n]) => `<li><i style="background:${WARNA[s]}"></i>${s}<b>${n} (${Math.round(n / (pesanan.length || 1) * 100)}%)</b></li>`).join("")}</ul></div>`;

  $("#v-kategori .isi-panel").innerHTML = tabel(["Kategori", "Jumlah produk"], KATEGORI.map(([n, e]) => [`${e} ${n}`, PRODUK.filter(p => p.kategori === n).length]));
  $("#v-pesanan .isi-panel").innerHTML = tabel(["ID", "Pembeli", "Total", "Status"], pesanan.map(o => [aman(o.id), aman(o.email), rupiah(o.total),
    `<select data-id="${aman(o.id)}" aria-label="Status pesanan">${Object.keys(WARNA).map(s => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}</select>`]));
  $("#v-pengguna .isi-panel").innerHTML = tabel(["Nama", "Email"], akun.map(a => [aman(a.nama), aman(a.email)]));
  $("#v-laporan .isi-panel").innerHTML = tabel(["Produk", "Terjual", "Pendapatan"], laris.map(([n, [q, r]]) => [aman(n), q, rupiah(r)]));
  $("#contoh").hidden = pesanan.length > 0;
}

$("#v-pesanan").addEventListener("change", e => {
  simpan("pesanan", ambil("pesanan", []).map(o => o.id === e.target.dataset.id ? { ...o, status: e.target.value } : o));
  dasbor();
  pesan("Status diperbarui");
});

// ----- Menu samping -----
function buka() {
  const id = document.getElementById("v-" + location.hash.slice(1)) ? location.hash.slice(1) : "dashboard";
  document.querySelectorAll(".isi-adm > section").forEach(s => s.hidden = s.id !== "v-" + id);
  document.querySelectorAll(".sisi nav a").forEach(a => a.classList.toggle("aktif", a.hash === "#" + id));
  $("#judulAdmin").textContent = id === "dashboard" ? "Dashboard Admin" : $(`#v-${id} h2`).textContent;
  $(".adm").classList.remove("terbuka");
}
window.addEventListener("hashchange", buka);
$("#tombolSisi").onclick = () => $(".adm").classList.toggle(matchMedia("(max-width:1000px)").matches ? "terbuka" : "tutup");
$("#tombolProfil").onclick = e => {
  e.stopPropagation();
  $("#menuProfil").hidden = !$("#menuProfil").hidden;
  $("#tombolProfil").setAttribute("aria-expanded", !$("#menuProfil").hidden);
};
document.addEventListener("click", () => $("#menuProfil").hidden = true);
$("#keluarAdmin").onclick = $("#keluarProfil").onclick = () => { localStorage.removeItem("admin"); location.href = "masuk.html"; };

// ----- Promosi -----
function tampilPromo() {
  $("#daftarPromo").innerHTML = ambil("promo", []).map((p, i) => `<div class="brs"><p><b>${aman(p.judul)}</b><small>Diskon ${p.diskon}%</small></p><button class="btn" data-i="${i}">Hapus</button></div>`).join("") || kosong;
}
$("#formPromo").addEventListener("submit", e => {
  e.preventDefault();
  const judul = e.target.elements.judul.value.trim(), diskon = Number(e.target.elements.diskon.value);
  const salah = !judul || diskon < 1 || diskon > 90;
  $("#errPromo").textContent = salah ? "Isi nama promo dan diskon 1–90%" : "";
  if (salah) return;
  simpan("promo", [...ambil("promo", []), { judul, diskon }]);
  e.target.reset();
  tampilPromo();
});
$("#daftarPromo").onclick = e => {
  if (!e.target.dataset.i) return;
  simpan("promo", ambil("promo", []).filter((_, i) => i !== Number(e.target.dataset.i)));
  tampilPromo();
};

// ----- Data contoh untuk demo -----
$("#contoh").onclick = () => {
  const barang = [["Kursi Modern Minimalis", 450000, "🪑"], ["Headphone Nirkabel", 350000, "🎧"], ["Meja Samping Minimalis", 275000, "🗄️"]];
  barang.forEach(([nama, harga, e], i) => PRODUK.push({ id: i + 1, contoh: true, nama, harga, kategori: i === 1 ? "Elektronik" : "Rumah & Dekorasi", rating: 0, ulasan: 0, deskripsi: "Produk contoh",
    gambar: "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><text x="100" y="135" font-size="100" text-anchor="middle">${e}</text></svg>`) }));
  const pesanan = [...Array(24)].map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - Math.floor(i * i / 90));
    const [nama, harga] = barang[i % 5 % 3];
    return { id: "ELV-" + (202601234 - i), contoh: true, email: "pembeli@contoh.com", barang: [{ nama, harga, jumlah: 1 }], total: harga, tanggal: d.toLocaleDateString("id-ID"), bayar: "Transfer", alamat: "Alamat contoh", status: Object.keys(WARNA)[i % 7 % 4] };
  });
  simpan("produk", PRODUK);
  simpan("pesanan", [...pesanan, ...ambil("pesanan", [])]);
  simpan("akun", [...ambil("akun", []), { nama: "Pembeli Contoh", email: "pembeli@contoh.com", sandi: "contoh123", contoh: true }]);
  tampilkan(); dasbor();
};
$("#hapusContoh").onclick = () => {
  PRODUK = PRODUK.filter(p => !p.contoh);
  simpan("produk", PRODUK);
  ["pesanan", "akun"].forEach(k => simpan(k, ambil(k, []).filter(x => !x.contoh)));
  tampilkan(); dasbor();
  pesan("Data contoh dihapus");
};

// ----- Pengaturan -----
const fToko = $("#formToko");
const toko = ambil("toko", {});
["nama", "email", "wa", "alamat"].forEach(k => fToko.elements[k].value = toko[k] || "");
fToko.addEventListener("submit", e => {
  e.preventDefault();
  const f = fToko.elements, v = k => f[k].value.trim();
  const cek = {
    nama: v("nama").length >= 3 ? "" : "Nama toko minimal 3 huruf",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? "" : "Format email belum benar",
    wa: /^(0|62)\d{8,13}$/.test(v("wa")) ? "" : "Nomor harus diawali 0 atau 62 (9-15 angka)"
  };
  for (const k in cek) f[k].parentElement.nextElementSibling.textContent = cek[k];
  if (Object.values(cek).some(Boolean)) return;
  simpan("toko", { nama: v("nama"), email: v("email"), wa: v("wa"), alamat: v("alamat") });
  pesan("Informasi toko disimpan");
});
$("#isiContoh").onclick = () => { $("#contoh").click(); pesan("Data contoh ditambahkan"); };
$("#keluarPengaturan").onclick = () => $("#keluarAdmin").click();
dasbor(); tampilPromo(); buka();
}
