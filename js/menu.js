// ================================================================
// menu.js: tombol menu (ikon garis tiga) di layar HP, dipakai semua halaman
//
// Saat tombol ditekan, kelas "terbuka" ditambah atau dihapus dari
// menu. dasar.css (bagian 6) menampilkan menu bila kelas itu ada, dan
// mengganti ikon garis tiga menjadi tanda silang lewat aria-expanded.
// ================================================================

const tombolMenu = document.querySelector('.tombol-menu');
const menuUtama = document.querySelector('#menu-utama');

// Buka atau tutup menu setiap kali tombol menu ditekan
tombolMenu.addEventListener('click', () => {
  // toggle() mengembalikan true bila kelas baru saja ditambahkan
  const terbuka = menuUtama.classList.toggle('terbuka');

  // aria-expanded memberi tahu pembaca layar apakah menu terbuka
  tombolMenu.setAttribute('aria-expanded', terbuka);
});
