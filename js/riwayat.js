// ================================================================
// riwayat.js: riwayat pesanan di halaman Pesan unit
//
// Website ini tidak memakai database. Pesanan yang dikirim disimpan di
// localStorage, yaitu tempat penyimpanan kecil milik browser. Isinya
// tetap ada walau halaman ditutup, tetapi hanya di browser ini dan
// tidak dikirim ke server mana pun.
//
// Data disimpan sebagai teks JSON berisi daftar (array) pesanan,
// yang terbaru di depan. Contoh satu pesanan:
//   { id: '1765600000000-0', waktu: '2026-12-13T08:00:00.000Z',
//     unit: 'Unit lengkap', jumlah: 1, total: 7500000,
//     nama: 'Ani', instansi: '', lewat: 'whatsapp' }
// Email dan catatan tidak disimpan karena tidak ditampilkan.
// ================================================================

const KUNCI_RIWAYAT = 'trackiq-riwayat-pesanan';


// ---------- Menyimpan dan membaca data ----------

// Membaca daftar pesanan dari localStorage.
// Bila belum ada, isinya rusak, atau localStorage tidak bisa dipakai,
// hasilnya daftar kosong agar halaman tetap berjalan.
function bacaRiwayat() {
  try {
    const teks = localStorage.getItem(KUNCI_RIWAYAT);
    const daftar = JSON.parse(teks);
    if (Array.isArray(daftar)) {
      // Hanya ambil pesanan yang utuh: berupa objek dan punya id teks.
      // Isi lain (misalnya null atau angka) dilewati agar tidak error.
      return daftar.filter((pesanan) => pesanan !== null && typeof pesanan === 'object' && typeof pesanan.id === 'string');
    }
  } catch (error) {
    // teks bukan JSON atau localStorage diblokir: anggap kosong
  }
  return [];
}

// Menulis daftar pesanan ke localStorage dalam bentuk teks JSON.
// Hasilnya false bila gagal, misalnya penyimpanan browser penuh.
function simpanRiwayat(daftar) {
  try {
    localStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(daftar));
    return true;
  } catch (error) {
    return false;
  }
}

// Menambah satu pesanan di depan daftar, lengkap dengan id dan waktu.
// id = waktu dalam milidetik + panjang daftar, agar dua pesanan yang
// disimpan di milidetik yang sama tetap punya id berbeda.
function tambahPesanan(pesanan) {
  const daftar = bacaRiwayat();
  pesanan.id = Date.now() + '-' + daftar.length;
  pesanan.waktu = new Date().toISOString();
  daftar.unshift(pesanan); // unshift: taruh di depan
  return simpanRiwayat(daftar);
}

// Menghapus satu pesanan berdasarkan id-nya
function hapusPesanan(id) {
  const daftar = bacaRiwayat().filter((pesanan) => pesanan.id !== id);
  simpanRiwayat(daftar);
}

// Menghapus seluruh riwayat pesanan dari browser ini
function hapusSemuaRiwayat() {
  try {
    localStorage.removeItem(KUNCI_RIWAYAT);
  } catch (error) {
    // localStorage tidak bisa dipakai: tidak ada yang perlu dihapus
  }
}


// ---------- Menampilkan riwayat ----------

const elDaftarRiwayat = document.querySelector('#daftar-riwayat');
const elRiwayatKosong = document.querySelector('#riwayat-kosong');
const tombolHapusSemua = document.querySelector('#hapus-semua-riwayat');
const elJudulRiwayat = document.querySelector('#judul-riwayat');

// Membuat elemen baru berisi teks. Teks diisi dengan textContent, jadi
// isian pengunjung seperti "<b>" tampil apa adanya, tidak jadi HTML.
function buatElemen(tag, kelas, teks) {
  const elemen = document.createElement(tag);
  if (kelas !== '') {
    elemen.className = kelas;
  }
  elemen.textContent = teks;
  return elemen;
}

// Menyusun satu kartu (li) untuk satu pesanan
function buatKartu(pesanan) {
  const kartu = buatElemen('li', 'kartu-riwayat', '');

  // Baris atas: tanggal kirim dan aplikasi yang dipakai
  const kepala = buatElemen('div', 'kartu-riwayat-kepala', '');
  const tanggal = new Date(pesanan.waktu).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
  const waktu = buatElemen('time', '', tanggal);
  waktu.dateTime = pesanan.waktu;
  const lewat = pesanan.lewat === 'whatsapp' ? 'WhatsApp' : 'Email';
  kepala.append(waktu, buatElemen('span', 'saluran', 'Lewat ' + lewat));

  // Unit, jumlah, dan perkiraan total
  const unit = buatElemen('p', 'kartu-riwayat-unit', '');
  unit.append(buatElemen('b', '', pesanan.unit), ' × ' + pesanan.jumlah);
  const harga = buatElemen('p', 'harga', '');
  const total = Number(pesanan.total).toLocaleString('id-ID');
  harga.append(buatElemen('span', 'harga-rp', 'Rp'), ' ', buatElemen('b', 'angka-s', total));

  // Pemesan, ditambah instansi bila diisi
  let pemesan = 'Atas nama ' + pesanan.nama;
  if (pesanan.instansi) {
    pemesan += ', ' + pesanan.instansi;
  }

  const tombolHapus = buatElemen('button', 'tombol tombol-garis tombol-kecil hapus-riwayat', 'Hapus');
  tombolHapus.type = 'button';
  tombolHapus.dataset.id = pesanan.id;
  tombolHapus.setAttribute('aria-label', 'Hapus pesanan ' + pesanan.unit + ', ' + tanggal);

  kartu.append(kepala, unit, harga, buatElemen('p', 'catatan', pemesan), tombolHapus);
  return kartu;
}

// Menggambar ulang daftar riwayat dari data di localStorage
function tampilkanRiwayat() {
  const daftar = bacaRiwayat();
  elDaftarRiwayat.textContent = ''; // kosongkan daftar lama
  for (const pesanan of daftar) {
    elDaftarRiwayat.appendChild(buatKartu(pesanan));
  }
  // Keterangan kosong hanya tampil bila belum ada pesanan,
  // tombol hapus semua hanya tampil bila ada pesanan
  elRiwayatKosong.hidden = daftar.length > 0;
  tombolHapusSemua.hidden = daftar.length === 0;
}

// Tombol Hapus di setiap kartu. Satu pendengar di daftar cukup untuk
// semua kartu: closest() mencari tombol hapus yang diklik.
elDaftarRiwayat.addEventListener('click', (event) => {
  const tombol = event.target.closest('.hapus-riwayat');
  if (tombol === null) {
    return;
  }
  hapusPesanan(tombol.dataset.id);
  tampilkanRiwayat();
  elJudulRiwayat.focus(); // tombolnya sudah hilang, pindahkan fokus ke judul
});

// Tombol Hapus semua riwayat, dengan pertanyaan konfirmasi dulu
tombolHapusSemua.addEventListener('click', () => {
  if (window.confirm('Hapus semua riwayat pesanan di browser ini?')) {
    hapusSemuaRiwayat();
    tampilkanRiwayat();
    elJudulRiwayat.focus();
  }
});

// Saat halaman dibuka, tampilkan riwayat yang sudah tersimpan
tampilkanRiwayat();
